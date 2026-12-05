import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { ENCYCLOPEDIA_ARTICLES } from '../../data/encyclopediaDatabase';
import { NavigateFn } from '../../types/navigation';
import { preparePrivacySafeImageForUpload } from '../../utils/imagePrivacy';
import {
  addJournalEntry,
  JournalEntry,
  loadCatalogStatus,
  loadJournalEntries,
} from '../../utils/journalCatalog';
import {
  applyModerationDecision,
  applySyncConflictDecision,
  canModerateContent,
  checkClientRateLimit,
  CloudSyncResult,
  CommunityEventItem,
  CommunityGalleryPost,
  createContentReport,
  createPreSyncLocalBackup,
  deriveMessierProgressFromRecords,
  formatBratislavaDateTime,
  loadNetworkSandboxState,
  loadPreSyncBackup,
  MESSIER_CHALLENGE_CATALOG,
  NetworkSandboxState,
  ObserverProfile,
  ObservingSite,
  paginateItems,
  ReportReason,
  ReportTargetType,
  restorePreSyncBackup,
  roundCoordinateForPublicMap,
  sanitizeTextInput,
  saveNetworkSandboxState,
  SyncConflictItem,
  SyncResolutionDecision,
  syncJournalAndCatalogWithCloud,
  validateHandle,
  validateSiteCoordinates,
} from '../../utils/networkCommunity';
import { getSupabaseClient, getSupabaseConfigStatus } from '../../utils/supabaseClient';
import { SmartImage } from '../SmartImage';

type NetworkTabId =
  | 'profil-sync'
  | 'mapa-lokalit'
  | 'galeria-komunity'
  | 'messier-vyzva'
  | 'kalendar-udalosti'
  | 'moderovanie';

interface OrionNetworkHubProps {
  onNavigate: NavigateFn;
}

const SLOVAKIA_MAP_BOUNDS = {
  minLat: 47.7,
  maxLat: 49.65,
  minLon: 16.8,
  maxLon: 22.6,
};

function projectToMapPercent(lat: number, lon: number): { x: number; y: number } {
  const clampedLat = Math.max(SLOVAKIA_MAP_BOUNDS.minLat, Math.min(SLOVAKIA_MAP_BOUNDS.maxLat, lat));
  const clampedLon = Math.max(SLOVAKIA_MAP_BOUNDS.minLon, Math.min(SLOVAKIA_MAP_BOUNDS.maxLon, lon));
  const x =
    ((clampedLon - SLOVAKIA_MAP_BOUNDS.minLon) /
      (SLOVAKIA_MAP_BOUNDS.maxLon - SLOVAKIA_MAP_BOUNDS.minLon)) *
    100;
  const y =
    (1 -
      (clampedLat - SLOVAKIA_MAP_BOUNDS.minLat) /
        (SLOVAKIA_MAP_BOUNDS.maxLat - SLOVAKIA_MAP_BOUNDS.minLat)) *
    100;
  return { x, y };
}

export function OrionNetworkHub({ onNavigate }: OrionNetworkHubProps) {
  const supaConfig = useMemo(() => getSupabaseConfigStatus(), []);
  const supabase = useMemo(() => getSupabaseClient(), []);

  const [activeTab, setActiveTab] = useState<NetworkTabId>('profil-sync');
  const [sandbox, setSandbox] = useState<NetworkSandboxState>(() => loadNetworkSandboxState());
  const [statusBanner, setStatusBanner] = useState<{ tone: 'info' | 'ok' | 'err'; text: string } | null>(null);
  const [loadingCloud, setLoadingCloud] = useState(false);

  // Supabase Auth state
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authHandle, setAuthHandle] = useState('');
  const [authDisplayName, setAuthDisplayName] = useState('');
  const [authUserId, setAuthUserId] = useState<string | null>(null);

  // Profile editor state
  const currentProfile = sandbox.profile;
  const [editHandle, setEditHandle] = useState(currentProfile?.handle ?? '');
  const [editDisplayName, setEditDisplayName] = useState(currentProfile?.displayName ?? '');
  const [editBio, setEditBio] = useState(currentProfile?.bio ?? '');
  const [editEquipment, setEditEquipment] = useState(
    currentProfile?.equipmentSummary ?? 'Bresser Spica 130/650 EQ3'
  );
  const [editUnits, setEditUnits] = useState<'metric' | 'imperial'>(
    currentProfile?.preferredUnits ?? 'metric'
  );
  const [editIsPublic, setEditIsPublic] = useState(currentProfile?.isPublic ?? false);
  const [confirmPublicConsent, setConfirmPublicConsent] = useState(false);

  // Cloud sync & conflicts
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() => loadJournalEntries());
  const [catalogMap, setCatalogMap] = useState(() => loadCatalogStatus());
  const [syncResult, setSyncResult] = useState<CloudSyncResult | null>(null);
  const [pendingConflicts, setPendingConflicts] = useState<SyncConflictItem[]>([]);
  const [conflictDecisions, setConflictDecisions] = useState<Record<string, SyncResolutionDecision>>({});
  const [lastBackup, setLastBackup] = useState(() => loadPreSyncBackup());

  // Map sites form
  const [siteName, setSiteName] = useState('');
  const [siteRegion, setSiteRegion] = useState('Spiš');
  const [siteLat, setSiteLat] = useState('48.9912');
  const [siteLon, setSiteLon] = useState('20.5318');
  const [siteBortle, setSiteBortle] = useState(4);
  const [siteHorizon, setSiteHorizon] = useState('');
  const [siteVisibleOptIn, setSiteVisibleOptIn] = useState(false);
  const [siteConsentConfirmed, setSiteConsentConfirmed] = useState(false);
  const [selectedMapSite, setSelectedMapSite] = useState<ObservingSite | null>(null);

  // Gallery upload & pagination
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryDesc, setGalleryDesc] = useState('');
  const [galleryArticleId, setGalleryArticleId] = useState('m42-orion');
  const [galleryDate, setGalleryDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [galleryEquipment, setGalleryEquipment] = useState('Bresser Spica 130/650 EQ3');
  const [galleryVisibility, setGalleryVisibility] = useState<'private' | 'public'>('private');
  const [galleryPublicConsent, setGalleryPublicConsent] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [galleryPage, setGalleryPage] = useState(1);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Messier challenge filter
  const [messierFilter, setMessierFilter] = useState<'all' | 'done' | 'todo'>('all');
  const [messierSearch, setMessierSearch] = useState('');

  // Community events form
  const [eventTitle, setEventTitle] = useState('');
  const [eventDesc, setEventDesc] = useState('');
  const [eventType, setEventType] =
    useState<CommunityEventItem['eventType']>('spolocne-pozorovanie');
  const [eventDateTime, setEventDateTime] = useState('2026-12-19T20:00');
  const [eventLocation, setEventLocation] = useState('Arnutovce (približná oblasť)');
  const [eventVisibility, setEventVisibility] = useState<'public' | 'private'>('public');

  // Report modal state
  const [reportTarget, setReportTarget] = useState<{
    type: ReportTargetType;
    id: string;
    label: string;
  } | null>(null);
  const [reportReason, setReportReason] = useState<ReportReason>('nevhodny-obsah');
  const [reportDetails, setReportDetails] = useState('');

  const persistSandbox = useCallback((next: NetworkSandboxState) => {
    setSandbox(next);
    saveNetworkSandboxState(next);
  }, []);

  useEffect(() => {
    if (!currentProfile) return;
    setEditHandle(currentProfile.handle);
    setEditDisplayName(currentProfile.displayName);
    setEditBio(currentProfile.bio);
    setEditEquipment(currentProfile.equipmentSummary);
    setEditUnits(currentProfile.preferredUnits);
    setEditIsPublic(currentProfile.isPublic);
  }, [currentProfile]);

  const loadSupabaseData = useCallback(
    async (uid: string | null) => {
      if (!supabase) return;
      setLoadingCloud(true);
      try {
        let loadedProfile: ObserverProfile | null = null;
        if (uid) {
          const { data: profData } = await supabase
            .from('profiles')
            .select(
              'id, handle, display_name, bio, avatar_url, role, is_public, equipment_summary, preferred_units, cloud_sync_enabled, cloud_sync_consent_at, updated_at'
            )
            .eq('id', uid)
            .maybeSingle();

          if (profData) {
            loadedProfile = {
              id: profData.id,
              handle: profData.handle,
              displayName: profData.display_name,
              bio: profData.bio ?? '',
              avatarUrl: profData.avatar_url ?? undefined,
              role: profData.role,
              isPublic: profData.is_public,
              equipmentSummary: profData.equipment_summary ?? '',
              preferredUnits: profData.preferred_units ?? 'metric',
              cloudSyncEnabled: profData.cloud_sync_enabled,
              cloudSyncConsentAt: profData.cloud_sync_consent_at ?? undefined,
              updatedAt: profData.updated_at,
            };
          }
        }

        const [{ data: pubSites }, { data: pubGallery }, { data: pubEvents }] = await Promise.all([
          supabase
            .from('observing_sites_public')
            .select(
              'id, owner_id, name, region_label, approx_lat, approx_lon, bortle_class, horizon_notes, is_visible, moderation_status, created_at'
            )
            .order('created_at', { ascending: false })
            .limit(40),
          supabase
            .from('gallery_posts')
            .select(
              'id, author_id, title, description, linked_article_id, observed_at, equipment, storage_bucket, storage_path, exif_stripped, visibility, moderation_status, created_at'
            )
            .order('created_at', { ascending: false })
            .limit(60),
          supabase
            .from('community_events')
            .select(
              'id, creator_id, title, description, event_type, starts_at, ends_at, timezone, approx_location, visibility, moderation_status'
            )
            .order('starts_at', { ascending: true })
            .limit(40),
        ]);

        const mappedSites: ObservingSite[] = (pubSites ?? []).map((s) => ({
          id: s.id,
          ownerId: s.owner_id,
          name: s.name,
          regionLabel: s.region_label,
          approxLat: Number(s.approx_lat),
          approxLon: Number(s.approx_lon),
          bortleClass: s.bortle_class ?? 4,
          horizonNotes: s.horizon_notes ?? '',
          isVisible: s.is_visible,
          moderationStatus: s.moderation_status,
          createdAt: s.created_at,
        }));

        const mappedGallery: CommunityGalleryPost[] = await Promise.all(
          (pubGallery ?? []).map(async (g) => {
            let url = '';
            if (g.storage_bucket === 'community-public') {
              url = supabase.storage.from('community-public').getPublicUrl(g.storage_path).data.publicUrl;
            } else {
              const signed = await supabase.storage
                .from('community-private')
                .createSignedUrl(g.storage_path, 3600);
              url = signed.data?.signedUrl ?? '';
            }
            return {
              id: g.id,
              authorId: g.author_id,
              authorHandle: loadedProfile && g.author_id === loadedProfile.id ? loadedProfile.handle : 'pozorovatel',
              title: g.title,
              description: g.description ?? '',
              linkedArticleId: g.linked_article_id ?? undefined,
              observedAt: g.observed_at,
              equipment: g.equipment ?? '',
              storageBucket: g.storage_bucket,
              storagePath: g.storage_path,
              imageUrl: url,
              exifStripped: true,
              visibility: g.visibility,
              moderationStatus: g.moderation_status,
              createdAt: g.created_at,
            };
          })
        );

        const mappedEvents: CommunityEventItem[] = (pubEvents ?? []).map((e) => ({
          id: e.id,
          creatorId: e.creator_id,
          creatorHandle: loadedProfile && e.creator_id === loadedProfile.id ? loadedProfile.handle : 'komunita',
          title: e.title,
          description: e.description ?? '',
          eventType: e.event_type,
          startsAtIso: e.starts_at,
          endsAtIso: e.ends_at ?? undefined,
          timezone: 'Europe/Bratislava',
          approxLocation: e.approx_location,
          visibility: e.visibility,
          moderationStatus: e.moderation_status,
        }));

        setSandbox((prev) => ({
          ...prev,
          profile: loadedProfile ?? prev.profile,
          sites: mappedSites.length > 0 ? mappedSites : prev.sites,
          gallery: mappedGallery.length > 0 ? mappedGallery : prev.gallery,
          events: mappedEvents.length > 0 ? mappedEvents : prev.events,
        }));
      } catch (err) {
        setStatusBanner({
          tone: 'err',
          text: `Nepodarilo sa načítať dáta zo Supabase: ${err instanceof Error ? err.message : 'Chyba siete'}`,
        });
      } finally {
        setLoadingCloud(false);
      }
    },
    [supabase]
  );

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const uid = data.session?.user?.id ?? null;
      setAuthUserId(uid);
      void loadSupabaseData(uid);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_ev, session) => {
      const uid = session?.user?.id ?? null;
      setAuthUserId(uid);
      void loadSupabaseData(uid);
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [supabase, loadSupabaseData]);

  // Messier progress computed from real journal + catalog
  const messierState = useMemo(
    () => deriveMessierProgressFromRecords(journalEntries, catalogMap),
    [journalEntries, catalogMap]
  );

  const visibleMessierTargets = useMemo(() => {
    const q = messierSearch.trim().toLowerCase();
    return MESSIER_CHALLENGE_CATALOG.filter((target) => {
      const done = Boolean(messierState.verifiedClaimsByKey[target.challengeKey]);
      if (messierFilter === 'done' && !done) return false;
      if (messierFilter === 'todo' && done) return false;
      if (!q) return true;
      return (
        target.code.toLowerCase().includes(q) ||
        target.titleSk.toLowerCase().includes(q) ||
        target.constellationSk.toLowerCase().includes(q)
      );
    });
  }, [messierFilter, messierSearch, messierState.verifiedClaimsByKey]);

  const encyclopediaOptions = useMemo(() => ENCYCLOPEDIA_ARTICLES.slice(0, 140), []);

  // Auth / Profile handlers
  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const rate = checkClientRateLimit('auth_submit', 60_000, 6);
    if (!rate.allowed) {
      setStatusBanner({ tone: 'err', text: `Počkajte ${rate.retryAfterSec} s pred ďalším pokusom.` });
      return;
    }

    if (!supabase) {
      // Offline sandbox profil (jasne oddeleny od cloud Auth)
      const cleanHandle = sanitizeTextInput(authHandle || 'spis.pozorovatel', 32);
      const handleCheck = validateHandle(cleanHandle);
      if (!handleCheck.valid) {
        setStatusBanner({ tone: 'err', text: handleCheck.errorSk! });
        return;
      }
      const cleanName = sanitizeTextInput(authDisplayName || 'Pozorovateľ zo Spiša', 60);
      const newProfile: ObserverProfile = {
        id: 'local-sandbox-user',
        handle: cleanHandle,
        displayName: cleanName.length >= 2 ? cleanName : 'Pozorovateľ zo Spiša',
        bio: '',
        role: 'member',
        isPublic: false,
        equipmentSummary: 'Bresser Spica 130/650 EQ3',
        preferredUnits: 'metric',
        cloudSyncEnabled: false,
        updatedAt: new Date().toISOString(),
      };
      persistSandbox({ ...sandbox, profile: newProfile });
      setStatusBanner({
        tone: 'info',
        text: 'Vytvorený lokálny sandbox profil (predvolene súkromný). Na skutočné účty je potrebné pripojiť Supabase.',
      });
      return;
    }

    if (authMode === 'signup') {
      const hCheck = validateHandle(authHandle);
      if (!hCheck.valid) {
        setStatusBanner({ tone: 'err', text: hCheck.errorSk! });
        return;
      }
      const { error } = await supabase.auth.signUp({
        email: authEmail.trim(),
        password: authPassword,
        options: {
          data: {
            handle: authHandle.trim(),
            display_name: sanitizeTextInput(authDisplayName, 60) || 'Nový pozorovateľ',
          },
        },
      });
      if (error) {
        setStatusBanner({ tone: 'err', text: `Registrácia zlyhala: ${error.message}` });
      } else {
        setStatusBanner({
          tone: 'ok',
          text: 'Registrácia odoslaná. Skontrolujte e-mail na potvrdenie účtu.',
        });
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: authEmail.trim(),
        password: authPassword,
      });
      if (error) {
        setStatusBanner({ tone: 'err', text: `Prihlásenie zlyhalo: ${error.message}` });
      } else {
        setStatusBanner({ tone: 'ok', text: 'Úspešne prihlásené do Orion Observatory Network.' });
      }
    }
  };

  const handleSignOut = async () => {
    if (supabase && authUserId) {
      await supabase.auth.signOut();
    }
    setAuthUserId(null);
    persistSandbox({ ...sandbox, profile: null });
    setStatusBanner({ tone: 'info', text: 'Boli ste odhlásený.' });
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentProfile) return;

    const hCheck = validateHandle(editHandle);
    if (!hCheck.valid) {
      setStatusBanner({ tone: 'err', text: hCheck.errorSk! });
      return;
    }
    if (editIsPublic && !currentProfile.isPublic && !confirmPublicConsent) {
      setStatusBanner({
        tone: 'err',
        text: 'Pred zverejnením profilu zaškrtnite výslovný súhlas so zverejnením prezývky.',
      });
      return;
    }

    const updated: ObserverProfile = {
      ...currentProfile,
      handle: editHandle.trim(),
      displayName: sanitizeTextInput(editDisplayName, 60) || currentProfile.displayName,
      bio: sanitizeTextInput(editBio, 500),
      equipmentSummary: sanitizeTextInput(editEquipment, 200),
      preferredUnits: editUnits,
      isPublic: editIsPublic,
      updatedAt: new Date().toISOString(),
    };

    if (supabase && authUserId) {
      const { error } = await supabase
        .from('profiles')
        .update({
          handle: updated.handle,
          display_name: updated.displayName,
          bio: updated.bio,
          equipment_summary: updated.equipmentSummary,
          preferred_units: updated.preferredUnits,
          is_public: updated.isPublic,
        })
        .eq('id', authUserId);
      if (error) {
        setStatusBanner({ tone: 'err', text: `Uloženie profilu zlyhalo: ${error.message}` });
        return;
      }
    }

    persistSandbox({ ...sandbox, profile: updated });
    setConfirmPublicConsent(false);
    setStatusBanner({ tone: 'ok', text: 'Profil a nastavenia súkromia boli uložené.' });
  };

  const handleToggleCloudConsent = async (enable: boolean) => {
    if (!currentProfile) return;
    if (enable) {
      const snap = createPreSyncLocalBackup();
      setLastBackup(snap);
    }
    const consentAt = enable ? new Date().toISOString() : undefined;
    const updated: ObserverProfile = {
      ...currentProfile,
      cloudSyncEnabled: enable,
      cloudSyncConsentAt: consentAt,
      updatedAt: new Date().toISOString(),
    };

    if (supabase && authUserId) {
      await supabase
        .from('profiles')
        .update({
          cloud_sync_enabled: enable,
          cloud_sync_consent_at: consentAt ?? null,
        })
        .eq('id', authUserId);
    }

    persistSandbox({ ...sandbox, profile: updated });
    setStatusBanner({
      tone: 'info',
      text: enable
        ? 'Cloudová synchronizácia povolená a predmigračná záloha denníka bola vytvorená.'
        : 'Cloudová synchronizácia vypnutá. Lokálne záznamy zostávajú v prehliadači.',
    });
  };

  const handleRunCloudSync = async () => {
    if (!currentProfile) return;
    const res = await syncJournalAndCatalogWithCloud({
      userId: authUserId ?? undefined,
      cloudSyncEnabled: currentProfile.cloudSyncEnabled,
      resolvedResolutions: conflictDecisions,
    });
    setSyncResult(res);
    setLastBackup(loadPreSyncBackup());
    if (res.conflicts && res.conflicts.length > 0) {
      setPendingConflicts(res.conflicts);
    } else {
      setPendingConflicts([]);
    }
    if (res.mergedEntries) {
      setJournalEntries(res.mergedEntries);
    }
    if (res.syncedAtIso) {
      persistSandbox({
        ...sandbox,
        cloudSync: {
          lastSyncedAtIso: res.syncedAtIso,
          lastStatusMessageSk: res.messageSk,
        },
      });
    }
  };

  const handleResolveConflictChoice = (entryId: string, decision: SyncResolutionDecision) => {
    const conflict = pendingConflicts.find((c) => c.entryId === entryId);
    if (!conflict) return;
    setConflictDecisions((prev) => ({ ...prev, [entryId]: decision }));
    const updatedEntries = applySyncConflictDecision(journalEntries, conflict, decision);
    setJournalEntries(updatedEntries);
    setPendingConflicts((prev) => prev.filter((c) => c.entryId !== entryId));
    setStatusBanner({
      tone: 'ok',
      text: `Konflikt pri „${conflict.localEntry.objectName}“ vyriešený (${decision === 'keep_local' ? 'ponechaná lokálna' : decision === 'use_cloud' ? 'použitá cloudová' : 'ponechané obe'}).`,
    });
  };

  const handleCreatePreSyncBackupOnly = () => {
    const snap = createPreSyncLocalBackup();
    setLastBackup(snap);
    setStatusBanner({
      tone: 'ok',
      text: `Vytvorená lokálna záloha (${snap.journalCount} záznamov, ${snap.catalogCount} položiek katalógu).`,
    });
  };

  const handleRestoreBackup = () => {
    const res = restorePreSyncBackup();
    if (res.restored) {
      setJournalEntries(loadJournalEntries());
      setCatalogMap(loadCatalogStatus());
    }
    setStatusBanner({ tone: res.restored ? 'ok' : 'err', text: res.messageSk });
  };

  // Site creation with strict rounding & opt-in visibility
  const handleAddObservingSite = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentProfile) {
      setStatusBanner({ tone: 'err', text: 'Pre pridanie lokality si najprv vytvorte/prihláste účet.' });
      return;
    }

    const latNum = Number(siteLat);
    const lonNum = Number(siteLon);
    const coordCheck = validateSiteCoordinates(latNum, lonNum);
    if (!coordCheck.valid) {
      setStatusBanner({ tone: 'err', text: coordCheck.errorSk! });
      return;
    }
    if (siteVisibleOptIn && !siteConsentConfirmed) {
      setStatusBanner({
        tone: 'err',
        text: 'Potvrďte súhlas so zverejnením zaokrúhlených súradníc na mape.',
      });
      return;
    }

    const rate = checkClientRateLimit(`site:${currentProfile.id}`, 60_000, 4);
    if (!rate.allowed) {
      setStatusBanner({ tone: 'err', text: `Obmedzenie frekvencie: skúste znova o ${rate.retryAfterSec} s.` });
      return;
    }

    const { approxLat, approxLon } = roundCoordinateForPublicMap(latNum, lonNum);
    const cleanName = sanitizeTextInput(siteName, 80);
    const cleanRegion = sanitizeTextInput(siteRegion, 80);
    if (cleanName.length < 2 || cleanRegion.length < 2) {
      setStatusBanner({ tone: 'err', text: 'Zadajte názov lokality aj región (min. 2 znaky).' });
      return;
    }

    if (supabase && authUserId) {
      const { data: ins, error: errPub } = await supabase
        .from('observing_sites_public')
        .insert({
          owner_id: authUserId,
          name: cleanName,
          region_label: cleanRegion,
          approx_lat: approxLat,
          approx_lon: approxLon,
          bortle_class: siteBortle,
          horizon_notes: sanitizeTextInput(siteHorizon, 240),
          is_visible: siteVisibleOptIn,
        })
        .select('id')
        .single();

      if (errPub || !ins) {
        setStatusBanner({ tone: 'err', text: `Chyba pri ukladaní lokality: ${errPub?.message ?? ''}` });
        return;
      }

      await supabase.from('observing_sites_private').insert({
        site_id: ins.id,
        owner_id: authUserId,
        exact_lat: latNum,
        exact_lon: lonNum,
      });

      await loadSupabaseData(authUserId);
    } else {
      const newSite: ObservingSite = {
        id: `site-${Date.now()}`,
        ownerId: currentProfile.id,
        ownerHandle: currentProfile.handle,
        name: cleanName,
        regionLabel: cleanRegion,
        approxLat,
        approxLon,
        exactLat: latNum,
        exactLon: lonNum,
        bortleClass: siteBortle,
        horizonNotes: sanitizeTextInput(siteHorizon, 240),
        isVisible: siteVisibleOptIn,
        moderationStatus: 'approved',
        createdAt: new Date().toISOString(),
      };
      persistSandbox({ ...sandbox, sites: [newSite, ...sandbox.sites] });
    }

    setSiteName('');
    setSiteHorizon('');
    setSiteConsentConfirmed(false);
    setStatusBanner({
      tone: 'ok',
      text: siteVisibleOptIn
        ? `Lokalita pridaná na verejnú mapu so zaokrúhlením (${approxLat.toFixed(2)}° N, ${approxLon.toFixed(2)}° E).`
        : 'Súkromná lokalita uložená iba pre váš účet.',
    });
  };

  // Gallery upload with EXIF/GPS strip & bucket separation
  const handleUploadGalleryPhoto = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentProfile) {
      setStatusBanner({ tone: 'err', text: 'Pre nahranie fotografie sa prihláste.' });
      return;
    }
    if (!selectedFile) {
      setStatusBanner({ tone: 'err', text: 'Vyberte obrázok JPEG, PNG alebo WebP (max. 5 MB).' });
      return;
    }
    if (galleryVisibility === 'public' && !galleryPublicConsent) {
      setStatusBanner({
        tone: 'err',
        text: 'Pred zverejnením v komunitnej galérii potvrďte súhlas so zverejnením.',
      });
      return;
    }

    const rate = checkClientRateLimit(`gallery:${currentProfile.id}`, 60_000, 3);
    if (!rate.allowed) {
      setStatusBanner({ tone: 'err', text: `Obmedzenie uploadu: skúste o ${rate.retryAfterSec} s.` });
      return;
    }

    setUploadingPhoto(true);
    try {
      const prepared = await preparePrivacySafeImageForUpload(
        selectedFile,
        authUserId ?? currentProfile.id
      );
      const bucket = galleryVisibility === 'public' ? 'community-public' : 'community-private';
      const cleanTitle = sanitizeTextInput(galleryTitle, 120);
      if (cleanTitle.length < 2) {
        throw new Error('Zadajte názov fotografie (min. 2 znaky).');
      }

      if (supabase && authUserId) {
        const { error: upErr } = await supabase.storage
          .from(bucket)
          .upload(prepared.storagePath, prepared.blob, {
            contentType: prepared.mimeType,
            upsert: false,
          });
        if (upErr) throw new Error(upErr.message);

        const { error: dbErr } = await supabase.from('gallery_posts').insert({
          author_id: authUserId,
          title: cleanTitle,
          description: sanitizeTextInput(galleryDesc, 1500),
          linked_article_id: galleryArticleId || null,
          observed_at: galleryDate,
          equipment: sanitizeTextInput(galleryEquipment, 200),
          storage_bucket: bucket,
          storage_path: prepared.storagePath,
          exif_stripped: true,
          visibility: galleryVisibility,
        });
        if (dbErr) throw new Error(dbErr.message);
        await loadSupabaseData(authUserId);
      } else {
        const newPost: CommunityGalleryPost = {
          id: `gal-${Date.now()}`,
          authorId: currentProfile.id,
          authorHandle: currentProfile.handle,
          title: cleanTitle,
          description: sanitizeTextInput(galleryDesc, 1500),
          linkedArticleId: galleryArticleId || undefined,
          observedAt: galleryDate,
          equipment: sanitizeTextInput(galleryEquipment, 200),
          storageBucket: bucket,
          storagePath: prepared.storagePath,
          imageUrl: prepared.previewDataUrl,
          exifStripped: true,
          visibility: galleryVisibility,
          moderationStatus: 'approved',
          createdAt: new Date().toISOString(),
        };
        persistSandbox({ ...sandbox, gallery: [newPost, ...sandbox.gallery] });
      }

      setGalleryTitle('');
      setGalleryDesc('');
      setSelectedFile(null);
      setGalleryPublicConsent(false);
      setStatusBanner({
        tone: 'ok',
        text: prepared.originalHadExif
          ? 'Fotografia uložená do bezpečného úložiska – pôvodné EXIF/GPS metadáta boli odstránené.'
          : 'Fotografia overená a uložená bez EXIF/GPS metadát.',
      });
    } catch (err) {
      setStatusBanner({
        tone: 'err',
        text: err instanceof Error ? err.message : 'Nepodarilo sa spracovať obrázok.',
      });
    } finally {
      setUploadingPhoto(false);
    }
  };

  // Log real observation for a Messier challenge target
  const handleLogMessierObservation = (target: (typeof MESSIER_CHALLENGE_CATALOG)[number]) => {
    const alreadyDone = Boolean(messierState.verifiedClaimsByKey[target.challengeKey]);
    if (alreadyDone) return;

    const updated = addJournalEntry({
      dateLabel: new Date().toLocaleDateString('sk-SK'),
      timeLabel: new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' }),
      siteName: 'Arnutovce (komunitný denník)',
      objectName: `${target.titleSk} (${target.code})`,
      equipmentUsed: currentProfile?.equipmentSummary || 'Bresser Spica 130/650 EQ3',
      seeingQuality: 'Dobrý (Pickering 6)',
      transparency: 'Dobrá',
      ratingScore: 4,
      notes: `Overené pozorovanie pre Messierovu výzvu (${target.code}).`,
      weatherSummary: 'Europe/Bratislava',
    });
    setJournalEntries(updated);
    setStatusBanner({
      tone: 'ok',
      text: `Objekt ${target.code} zapísaný do denníka a pripočítaný do Messierovej výzvy.`,
    });
  };

  // Community event creation
  const handleAddEvent = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentProfile) {
      setStatusBanner({ tone: 'err', text: 'Pre pridanie udalosti sa najprv prihláste.' });
      return;
    }
    const cleanTitle = sanitizeTextInput(eventTitle, 140);
    if (cleanTitle.length < 3) {
      setStatusBanner({ tone: 'err', text: 'Názov udalosti musí mať aspoň 3 znaky.' });
      return;
    }
    const startsIso = new Date(eventDateTime).toISOString();

    if (supabase && authUserId) {
      const { error } = await supabase.from('community_events').insert({
        creator_id: authUserId,
        title: cleanTitle,
        description: sanitizeTextInput(eventDesc, 1500),
        event_type: eventType,
        starts_at: startsIso,
        timezone: 'Europe/Bratislava',
        approx_location: sanitizeTextInput(eventLocation, 120) || 'Arnutovce',
        visibility: eventVisibility,
      });
      if (error) {
        setStatusBanner({ tone: 'err', text: `Nepodarilo sa vytvoriť udalosť: ${error.message}` });
        return;
      }
      await loadSupabaseData(authUserId);
    } else {
      const newEvent: CommunityEventItem = {
        id: `evt-${Date.now()}`,
        creatorId: currentProfile.id,
        creatorHandle: currentProfile.handle,
        title: cleanTitle,
        description: sanitizeTextInput(eventDesc, 1500),
        eventType,
        startsAtIso: startsIso,
        timezone: 'Europe/Bratislava',
        approxLocation: sanitizeTextInput(eventLocation, 120) || 'Arnutovce',
        visibility: eventVisibility,
        moderationStatus: 'approved',
      };
      persistSandbox({ ...sandbox, events: [...sandbox.events, newEvent] });
    }
    setEventTitle('');
    setEventDesc('');
    setStatusBanner({ tone: 'ok', text: 'Komunitná udalosť pridaná do spoločného kalendára.' });
  };

  const handleSubmitReport = async (e: FormEvent) => {
    e.preventDefault();
    if (!reportTarget) return;
    if (!currentProfile) {
      setStatusBanner({ tone: 'err', text: 'Na nahlásenie obsahu musíte byť prihlásený.' });
      return;
    }

    if (supabase && authUserId) {
      const { error } = await supabase.from('content_reports').insert({
        reporter_id: authUserId,
        target_type: reportTarget.type,
        target_id: reportTarget.id,
        reason: reportReason,
        details: sanitizeTextInput(reportDetails, 800),
      });
      if (error) {
        setStatusBanner({ tone: 'err', text: `Hlásenie nebolo prijaté: ${error.message}` });
        return;
      }
      setStatusBanner({ tone: 'ok', text: 'Hlásenie odoslané moderátorom v Supabase.' });
    } else {
      const res = createContentReport(sandbox, {
        reporter: currentProfile,
        targetType: reportTarget.type,
        targetId: reportTarget.id,
        targetLabel: reportTarget.label,
        reason: reportReason,
        details: reportDetails,
      });
      if (res.ok) setSandbox(res.nextState);
      setStatusBanner({ tone: res.ok ? 'ok' : 'err', text: res.messageSk });
    }
    setReportTarget(null);
    setReportDetails('');
  };

  const handleModerationAction = (reportId: string, decision: 'hide_target' | 'dismiss_report') => {
    const res = applyModerationDecision(sandbox, currentProfile, {
      reportId,
      decision,
      notes: decision === 'hide_target' ? 'Skryté na základe hlásenia komunity' : 'Bez porušenia pravidiel',
    });
    if (res.ok) setSandbox(res.nextState);
    setStatusBanner({ tone: res.ok ? 'ok' : 'err', text: res.messageSk });
  };

  // Filtered visible public data
  const visibleSites = useMemo(
    () =>
      sandbox.sites.filter(
        (s) =>
          (s.isVisible && s.moderationStatus === 'approved') ||
          (currentProfile && s.ownerId === currentProfile.id)
      ),
    [sandbox.sites, currentProfile]
  );

  const visibleGallery = useMemo(
    () =>
      sandbox.gallery.filter(
        (g) =>
          (g.visibility === 'public' && g.moderationStatus === 'approved') ||
          (currentProfile && g.authorId === currentProfile.id)
      ),
    [sandbox.gallery, currentProfile]
  );

  const galleryPaged = useMemo(
    () => paginateItems(visibleGallery, galleryPage, 6),
    [visibleGallery, galleryPage]
  );

  const visibleEvents = useMemo(
    () =>
      sandbox.events.filter(
        (ev) =>
          (ev.visibility === 'public' && ev.moderationStatus === 'approved') ||
          (currentProfile && ev.creatorId === currentProfile.id)
      ),
    [sandbox.events, currentProfile]
  );

  return (
    <section
      id="orion-observatory-network"
      aria-labelledby="heading-orion-network"
      className="flex flex-col gap-8"
    >
      {/* Honest Backend Connection Banner */}
      <div
        className={`rounded-xl p-5 border flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
          supaConfig.configured
            ? 'bg-primary/10 border-primary/40'
            : 'bg-surface-container-low border-electric/35'
        }`}
      >
        <div className="flex items-start gap-3">
          <span
            className={`material-symbols-outlined text-2xl shrink-0 mt-0.5 ${
              supaConfig.configured ? 'text-primary' : 'text-electric'
            }`}
          >
            {supaConfig.configured ? 'cloud_done' : 'cloud_off'}
          </span>
          <div className="flex flex-col gap-1">
            <span className="telemetry-label text-primary">
              Etapa 5 · Orion Observatory Network ·{' '}
              {supaConfig.configured
                ? authUserId
                  ? 'Pripojené k Supabase (RLS aktívne)'
                  : 'Supabase pripravený · neprihlásený používateľ'
                : 'Lokálny sandbox (Supabase nie je pripojený)'}
            </span>
            <p id="heading-orion-network" className="text-sm text-on-surface-variant astro-prose">
              {supaConfig.reasonSk}
            </p>
          </div>
        </div>
        {loadingCloud && (
          <span className="text-xs font-mono text-electric shrink-0">Synchronizujem…</span>
        )}
      </div>

      {/* Feedback Banner */}
      {statusBanner && (
        <div
          role="status"
          className={`rounded-xl px-4 py-3 border text-sm flex items-center justify-between gap-3 ${
            statusBanner.tone === 'err'
              ? 'bg-error-container/25 border-error/50 text-on-surface'
              : statusBanner.tone === 'ok'
              ? 'bg-primary/15 border-primary/45 text-on-surface'
              : 'bg-surface-container border-electric/40 text-on-surface'
          }`}
        >
          <span>{statusBanner.text}</span>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="text-xs text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            Zavrieť
          </button>
        </div>
      )}

      {/* Sub-navigation inside Stage 5 */}
      <div className="flex flex-wrap items-center gap-2 border-b border-outline-variant/20 pb-4">
        {(
          [
            { id: 'profil-sync', label: 'Účet, Profil & Cloud Sync', icon: 'person' },
            { id: 'mapa-lokalit', label: 'Mapa lokalít', icon: 'map' },
            { id: 'galeria-komunity', label: 'Zdieľaná galéria', icon: 'photo_library' },
            { id: 'messier-vyzva', label: 'Messierova výzva', icon: 'emoji_events' },
            { id: 'kalendar-udalosti', label: 'Spoločný kalendár', icon: 'event' },
            { id: 'moderovanie', label: 'Moderovanie & Supabase', icon: 'admin_panel_settings' },
          ] as { id: NetworkTabId; label: string; icon: string }[]
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant hover:text-on-surface border border-outline-variant/20'
              }`}
            >
              <span className="material-symbols-outlined text-base">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. ÚČET, PROFIL & CLOUD SYNC */}
      {activeTab === 'profil-sync' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col gap-5">
            {!currentProfile ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    {supaConfig.configured
                      ? authMode === 'signin'
                        ? 'Prihlásenie pozorovateľa'
                        : 'Registrácia účtu'
                      : 'Vytvoriť lokálny profil pozorovateľa'}
                  </h3>
                  {supaConfig.configured && (
                    <button
                      type="button"
                      onClick={() =>
                        setAuthMode((m) => (m === 'signin' ? 'signup' : 'signin'))
                      }
                      className="text-xs text-electric hover:underline cursor-pointer"
                    >
                      {authMode === 'signin' ? 'Nemám účet → Registrovať' : 'Mám účet → Prihlásiť'}
                    </button>
                  )}
                </div>
                <form onSubmit={handleAuthSubmit} className="flex flex-col gap-3.5">
                  {supaConfig.configured && (
                    <>
                      <input
                        type="email"
                        required
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        placeholder="E-mailová adresa (verejne sa nezobrazuje)"
                        className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3.5 py-2.5 text-sm text-on-surface"
                      />
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        placeholder="Heslo (min. 8 znakov)"
                        className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3.5 py-2.5 text-sm text-on-surface"
                      />
                    </>
                  )}
                  {(!supaConfig.configured || authMode === 'signup') && (
                    <>
                      <input
                        type="text"
                        required
                        value={authHandle}
                        onChange={(e) => setAuthHandle(e.target.value)}
                        placeholder="Prezývka / handle (napr. spis.marek)"
                        className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3.5 py-2.5 text-sm text-on-surface"
                      />
                      <input
                        type="text"
                        value={authDisplayName}
                        onChange={(e) => setAuthDisplayName(e.target.value)}
                        placeholder="Zobrazované meno"
                        className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3.5 py-2.5 text-sm text-on-surface"
                      />
                    </>
                  )}
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-md text-title-md cursor-pointer"
                  >
                    {supaConfig.configured
                      ? authMode === 'signin'
                        ? 'Prihlásiť sa'
                        : 'Registrovať účet'
                      : 'Aktivovať lokálny profil (súkromný)'}
                  </button>
                </form>
              </>
            ) : (
              <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-outline-variant/15">
                  <div>
                    <span className="telemetry-label text-primary block">
                      Prihlásený profil · rola: {currentProfile.role}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      @{currentProfile.handle}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="px-3 py-1.5 rounded-lg bg-surface-container-high text-xs text-on-surface-variant hover:text-error cursor-pointer"
                  >
                    Odhlásiť sa
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1 text-xs text-on-surface-variant">
                    <span>Handle (3–32 znakov)</span>
                    <input
                      type="text"
                      value={editHandle}
                      onChange={(e) => setEditHandle(e.target.value)}
                      className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs text-on-surface-variant">
                    <span>Zobrazované meno</span>
                    <input
                      type="text"
                      value={editDisplayName}
                      onChange={(e) => setEditDisplayName(e.target.value)}
                      className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1 text-xs text-on-surface-variant">
                  <span>Pozorovateľská technika</span>
                  <input
                    type="text"
                    value={editEquipment}
                    onChange={(e) => setEditEquipment(e.target.value)}
                    className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1 text-xs text-on-surface-variant">
                  <span>Bio (max 500 znakov)</span>
                  <textarea
                    rows={2}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                  <label className="flex flex-col gap-1 text-xs text-on-surface-variant">
                    <span>Jednotky</span>
                    <select
                      value={editUnits}
                      onChange={(e) => setEditUnits(e.target.value as 'metric' | 'imperial')}
                      className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
                    >
                      <option value="metric">Metrické (°C, km)</option>
                      <option value="imperial">Imperiálne (°F, mi)</option>
                    </select>
                  </label>

                  <label className="flex items-center gap-2 text-xs text-on-surface cursor-pointer pt-4">
                    <input
                      type="checkbox"
                      checked={editIsPublic}
                      onChange={(e) => setEditIsPublic(e.target.checked)}
                      className="w-4 h-4 accent-primary"
                    />
                    <span>Verejný profil v komunite (predvolene vypnuté)</span>
                  </label>
                </div>

                {editIsPublic && !currentProfile.isPublic && (
                  <label className="flex items-start gap-2 text-xs text-primary bg-primary/10 p-3 rounded-lg border border-primary/30 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={confirmPublicConsent}
                      onChange={(e) => setConfirmPublicConsent(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-primary"
                    />
                    <span>
                      Súhlasím so zverejnením svojej prezývky, biografie a verejných príspevkov.
                      E-mailová adresa a súkromné denníky zostávajú vždy skryté.
                    </span>
                  </label>
                )}

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-sm text-title-sm cursor-pointer self-start"
                >
                  Uložiť profil a súkromie
                </button>
              </form>
            )}
          </div>

          {/* Cloud Backup, Opt-in Sync & Conflict Resolution */}
          <div className="lg:col-span-6 bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col gap-5">
            <div>
              <span className="telemetry-label text-electric">
                Dobrovoľná cloudová synchronizácia & záloha denníka
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                Ochrana lokálnych záznamov a synchronizácia
              </h3>
              <p className="text-xs text-on-surface-variant mt-1 astro-prose">
                Vaše záznamy v <code className="text-primary">localStorage</code> ({journalEntries.length}{' '}
                relácií, {Object.keys(catalogMap).length} záznamov katalógu) sa nikdy neprepíšu
                ticho. Pred každou synchronizáciou vznikne predmigračná záloha.
              </p>
            </div>

            <div className="bg-surface-container-low rounded-lg p-4 border border-outline-variant/20 flex flex-col gap-3">
              <label className="flex items-start gap-2.5 text-xs text-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  disabled={!currentProfile}
                  checked={Boolean(currentProfile?.cloudSyncEnabled)}
                  onChange={(e) => void handleToggleCloudConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-primary"
                />
                <span>
                  Povoľujem dobrovoľnú zálohu a synchronizáciu svojho súkromného denníka do cloudu
                  (opt-in, iba vlastník účtu cez RLS).
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCreatePreSyncBackupOnly}
                  className="px-3.5 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs font-medium cursor-pointer"
                >
                  Vytvoriť predmigračnú zálohu
                </button>
                <button
                  type="button"
                  disabled={!currentProfile?.cloudSyncEnabled}
                  onClick={() => void handleRunCloudSync()}
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container text-xs font-semibold cursor-pointer disabled:opacity-45"
                >
                  Spustiť synchronizáciu
                </button>
                {lastBackup && (
                  <button
                    type="button"
                    onClick={handleRestoreBackup}
                    className="px-3.5 py-2 rounded-lg bg-surface-container border border-electric/35 text-electric text-xs cursor-pointer"
                  >
                    Obnoviť zálohu
                  </button>
                )}
              </div>

              {lastBackup && (
                <span className="text-[11px] font-mono text-on-surface-variant">
                  Posledná lokálna záloha: {formatBratislavaDateTime(lastBackup.backedUpAtIso)} (
                  {lastBackup.journalCount} záznamov)
                </span>
              )}

              {syncResult && (
                <div
                  className={`text-xs p-3 rounded-lg border flex items-center justify-between gap-2 ${
                    syncResult.status === 'synced'
                      ? 'bg-primary/10 border-primary/40 text-on-surface'
                      : 'bg-surface-container-lowest border-outline-variant/25 text-on-surface-variant'
                  }`}
                >
                  <span>{syncResult.messageSk}</span>
                  {syncResult.status === 'error' && (
                    <button
                      type="button"
                      onClick={() => void handleRunCloudSync()}
                      className="text-primary underline shrink-0 cursor-pointer"
                    >
                      Skúsiť znova
                    </button>
                  )}
                </div>
              )}
            </div>

            {pendingConflicts.length > 0 && (
              <div className="bg-error-container/15 border border-error/40 rounded-lg p-4 flex flex-col gap-3">
                <span className="telemetry-label text-error">
                  Riešenie konfliktov synchronizácie ({pendingConflicts.length})
                </span>
                {pendingConflicts.map((c) => (
                  <div
                    key={c.entryId}
                    className="bg-surface-container-lowest rounded-lg p-3 border border-outline-variant/20 flex flex-col gap-2 text-xs"
                  >
                    <strong className="text-on-surface">{c.reasonSk}</strong>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleResolveConflictChoice(c.entryId, 'keep_local')}
                        className="px-2.5 py-1 rounded bg-surface-container-high text-on-surface cursor-pointer"
                      >
                        Ponechať lokálnu
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResolveConflictChoice(c.entryId, 'use_cloud')}
                        className="px-2.5 py-1 rounded bg-electric/20 text-electric cursor-pointer"
                      >
                        Použiť cloudovú
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResolveConflictChoice(c.entryId, 'keep_both')}
                        className="px-2.5 py-1 rounded bg-primary text-on-primary cursor-pointer"
                      >
                        Ponechať obe
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. DOBROVOĽNÁ MAPA POZOROVACÍCH LOKALÍT */}
      {activeTab === 'mapa-lokalit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="telemetry-label text-electric">
                  Mapa približných pozorovacích lokalít (Slovensko & Spiš)
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Verejné lokality sú vždy zaokrúhlené (~1,1 km mriežka)
                </h3>
              </div>
              <span className="text-xs font-mono text-primary">
                {visibleSites.length} lokalít
              </span>
            </div>

            {/* Clean SVG Geographic Grid Map of Slovakia */}
            <div className="relative w-full aspect-[16/9] rounded-xl bg-surface-container-lowest border border-outline-variant/25 overflow-hidden">
              <svg viewBox="0 0 100 56" className="w-full h-full">
                <defs>
                  <pattern id="mapGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(221,226,246,0.06)" strokeWidth="0.3" />
                  </pattern>
                </defs>
                <rect width="100" height="56" fill="url(#mapGrid)" />
                <text x="4" y="8" fill="rgba(221,226,246,0.45)" fontSize="2.5" fontFamily="monospace">
                  49.6° N · 16.8° E — 22.6° E
                </text>
                {visibleSites.map((site) => {
                  const pt = projectToMapPercent(site.approxLat, site.approxLon);
                  const cy = (pt.y / 100) * 56;
                  const isSelected = selectedMapSite?.id === site.id;
                  return (
                    <g
                      key={site.id}
                      onClick={() => setSelectedMapSite(site)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.x}
                        cy={cy}
                        r={isSelected ? 2.6 : 1.9}
                        fill={site.isVisible ? '#ffd165' : '#6ee7b7'}
                        opacity="0.28"
                      />
                      <circle
                        cx={pt.x}
                        cy={cy}
                        r={isSelected ? 1.2 : 0.9}
                        fill={site.isVisible ? '#ffd165' : '#6ee7b7'}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {selectedMapSite && (
              <div className="bg-surface-container-low rounded-lg p-4 border border-primary/35 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <strong className="text-on-surface text-sm block">{selectedMapSite.name}</strong>
                  <span className="text-on-surface-variant">
                    {selectedMapSite.regionLabel} · Bortle {selectedMapSite.bortleClass} ·{' '}
                    {selectedMapSite.approxLat.toFixed(2)}° N, {selectedMapSite.approxLon.toFixed(2)}° E
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setReportTarget({
                      type: 'observing_site',
                      id: selectedMapSite.id,
                      label: selectedMapSite.name,
                    })
                  }
                  className="text-error hover:underline cursor-pointer"
                >
                  Nahlásiť lokalitu
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visibleSites.map((site) => (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => setSelectedMapSite(site)}
                  className="text-left p-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/20 flex flex-col gap-1 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className={site.isVisible ? 'text-primary' : 'text-electric'}>
                      {site.isVisible ? 'Verejná (zaokrúhlená)' : 'Iba súkromná'}
                    </span>
                    <span className="text-on-surface-variant">Bortle {site.bortleClass}</span>
                  </div>
                  <span className="font-title-sm text-sm text-on-surface">{site.name}</span>
                  <span className="text-xs text-on-surface-variant">
                    {site.approxLat.toFixed(2)}° N, {site.approxLon.toFixed(2)}° E · {site.regionLabel}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleAddObservingSite}
            className="lg:col-span-5 bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col gap-3.5 h-fit"
          >
            <span className="telemetry-label text-primary">Pridať vlastnú lokalitu</span>
            <p className="text-xs text-on-surface-variant astro-prose">
              Nová lokalita je v predvolenom nastavení súkromná. Pri zverejnení sa automaticky
              zaokrúhli na 2 desatinné miesta (~1,1 km).
            </p>
            <input
              type="text"
              required
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              placeholder="Názov lokality (napr. Hrebeň nad obcou)"
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
            />
            <input
              type="text"
              required
              value={siteRegion}
              onChange={(e) => setSiteRegion(e.target.value)}
              placeholder="Región / okres"
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                step="0.0001"
                value={siteLat}
                onChange={(e) => setSiteLat(e.target.value)}
                placeholder="Šírka °N"
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
              />
              <input
                type="number"
                step="0.0001"
                value={siteLon}
                onChange={(e) => setSiteLon(e.target.value)}
                placeholder="Dĺžka °E"
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
              />
              <select
                value={siteBortle}
                onChange={(e) => setSiteBortle(Number(e.target.value))}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-2 py-2 text-xs text-on-surface"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((b) => (
                  <option key={b} value={b}>
                    Bortle {b}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={siteHorizon}
              onChange={(e) => setSiteHorizon(e.target.value)}
              placeholder="Poznámka k horizontu a tme"
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
            />

            <label className="flex items-center gap-2 text-xs text-on-surface cursor-pointer">
              <input
                type="checkbox"
                checked={siteVisibleOptIn}
                onChange={(e) => setSiteVisibleOptIn(e.target.checked)}
                className="w-4 h-4 accent-primary"
              />
              <span>Zdieľať približnú polohu na verejnej mape (voliteľné)</span>
            </label>

            {siteVisibleOptIn && (
              <label className="flex items-start gap-2 text-xs text-primary bg-primary/10 p-3 rounded-lg border border-primary/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={siteConsentConfirmed}
                  onChange={(e) => setSiteConsentConfirmed(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-primary"
                />
                <span>
                  Potvrdzujem zverejnenie lokality so zaokrúhlením na ~1,1 km a bez súkromných
                  adresných údajov.
                </span>
              </label>
            )}

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-sm text-title-sm cursor-pointer"
            >
              Uložiť lokalitu
            </button>
          </form>
        </div>
      )}

      {/* 3. ZDIEĽANÁ KOMUNITNÁ GALÉRIA */}
      {activeTab === 'galeria-komunity' && (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleUploadGalleryPhoto}
              className="lg:col-span-4 bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col gap-3.5 h-fit"
            >
              <span className="telemetry-label text-primary">
                Nahrať fotografiu · EXIF/GPS ochrana
              </span>
              <p className="text-xs text-on-surface-variant astro-prose">
                Overujeme magic bytes (JPEG/PNG/WebP), limit 5 MB a pred odoslaním automaticky
                odstránime EXIF aj GPS polohu.
              </p>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
                className="text-xs text-on-surface-variant file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-surface-container-high file:text-on-surface cursor-pointer"
              />
              <input
                type="text"
                required
                value={galleryTitle}
                onChange={(e) => setGalleryTitle(e.target.value)}
                placeholder="Názov snímky (napr. Saturn v Spica 130)"
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
              />
              <select
                value={galleryArticleId}
                onChange={(e) => setGalleryArticleId(e.target.value)}
                aria-label="Objekt v encyklopédii"
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
              >
                {encyclopediaOptions.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name.sk} ({a.scientificDesignation})
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={galleryDate}
                  onChange={(e) => setGalleryDate(e.target.value)}
                  className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-2.5 py-2 text-xs text-on-surface"
                />
                <select
                  value={galleryVisibility}
                  onChange={(e) =>
                    setGalleryVisibility(e.target.value as 'private' | 'public')
                  }
                  className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-2.5 py-2 text-xs text-on-surface"
                >
                  <option value="private">Súkromný bucket</option>
                  <option value="public">Verejná galéria</option>
                </select>
              </div>
              <input
                type="text"
                value={galleryEquipment}
                onChange={(e) => setGalleryEquipment(e.target.value)}
                placeholder="Technika a okulár"
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
              />
              <textarea
                rows={2}
                value={galleryDesc}
                onChange={(e) => setGalleryDesc(e.target.value)}
                placeholder="Pozorovací popis a podmienky…"
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
              />

              {galleryVisibility === 'public' && (
                <label className="flex items-start gap-2 text-xs text-primary bg-primary/10 p-3 rounded-lg border border-primary/30 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={galleryPublicConsent}
                    onChange={(e) => setGalleryPublicConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-primary"
                  />
                  <span>
                    Potvrdzujem zverejnenie snímky bez EXIF/GPS metadát v komunitnej galérii.
                  </span>
                </label>
              )}

              <button
                type="submit"
                disabled={uploadingPhoto}
                className="px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-sm text-title-sm cursor-pointer disabled:opacity-50"
              >
                {uploadingPhoto ? 'Odstraňujem EXIF a ukladám…' : 'Pridať fotografiu'}
              </button>
            </form>

            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {galleryPaged.items.map((post) => (
                  <article
                    key={post.id}
                    className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/20 flex flex-col justify-between"
                  >
                    <div className="relative h-48 bg-surface-container-lowest">
                      <SmartImage
                        src={post.imageUrl}
                        alt={post.title}
                        fallbackTitle={post.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-surface/85 text-[11px] font-mono text-primary">
                        {post.visibility === 'public' ? 'Verejná · bez EXIF' : 'Súkromná'}
                      </span>
                    </div>
                    <div className="p-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between text-[11px] font-mono text-on-surface-variant">
                        <span>@{post.authorHandle}</span>
                        <span>{post.observedAt}</span>
                      </div>
                      <h4 className="font-title-md text-title-md text-on-surface">{post.title}</h4>
                      <p className="text-xs text-on-surface-variant line-clamp-2">{post.description}</p>
                      <span className="text-[11px] text-electric">{post.equipment}</span>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant/15 text-xs">
                        {post.linkedArticleId ? (
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate('encyklopedia', {
                                encyclopediaArticleId: post.linkedArticleId,
                              })
                            }
                            className="text-primary hover:underline cursor-pointer"
                          >
                            Objekt v Encyklopédii →
                          </button>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setReportTarget({
                              type: 'gallery_post',
                              id: post.id,
                              label: post.title,
                            })
                          }
                          className="text-on-surface-variant hover:text-error cursor-pointer"
                        >
                          Nahlásiť
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {galleryPaged.totalPages > 1 && (
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    disabled={galleryPaged.page <= 1}
                    onClick={() => setGalleryPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded-lg bg-surface-container-high text-xs disabled:opacity-45 cursor-pointer"
                  >
                    Predchádzajúca
                  </button>
                  <span className="text-xs font-mono text-on-surface-variant">
                    Strana {galleryPaged.page} / {galleryPaged.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={galleryPaged.page >= galleryPaged.totalPages}
                    onClick={() => setGalleryPage((p) => p + 1)}
                    className="px-3 py-1.5 rounded-lg bg-surface-container-high text-xs disabled:opacity-45 cursor-pointer"
                  >
                    Ďalšia
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. MESSIEROV KATALÓG A VÝZVY */}
      {activeTab === 'messier-vyzva' && (
        <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col gap-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="telemetry-label text-primary">
                Výzva Messierov katalóg · Overený progres z denníka & katalógu
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                Splnené objekty: {messierState.completedCount} / {messierState.totalTargets} (
                {messierState.progressPct} %)
              </h3>
              <p className="text-xs text-on-surface-variant mt-1">
                Progres sa počíta výhradne zo skutočných denníkových záznamov alebo označených
                objektov v encyklopédii s ochranou proti duplicitám.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={messierSearch}
                onChange={(e) => setMessierSearch(e.target.value)}
                placeholder="Hľadať M42, M31, M45…"
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
              />
              {(['all', 'done', 'todo'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setMessierFilter(f)}
                  className={`px-3 py-2 rounded-lg text-xs cursor-pointer ${
                    messierFilter === f
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {f === 'all' ? 'Všetky' : f === 'done' ? 'Overené' : 'Čakajúce'}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full h-2.5 rounded-full bg-surface-container-lowest overflow-hidden border border-outline-variant/20">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${messierState.progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[480px] overflow-y-auto pr-1">
            {visibleMessierTargets.map((target) => {
              const claim = messierState.verifiedClaimsByKey[target.challengeKey];
              return (
                <div
                  key={target.challengeKey}
                  className={`rounded-lg p-4 border flex flex-col justify-between gap-3 ${
                    claim
                      ? 'bg-primary/10 border-primary/45'
                      : 'bg-surface-container-low border-outline-variant/20'
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-primary font-semibold">{target.code}</span>
                      <span className="text-on-surface-variant">{target.constellationSk}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('encyklopedia', { encyclopediaArticleId: target.articleId })
                      }
                      className="text-left font-title-sm text-sm text-on-surface hover:text-primary cursor-pointer"
                    >
                      {target.titleSk}
                    </button>
                    <span className="text-[11px] text-on-surface-variant">{target.objectTypeSk}</span>
                  </div>

                  {claim ? (
                    <span className="text-[11px] font-mono text-primary">
                      ✓ Overené ({claim.observedAt} · {claim.source === 'journal' ? 'denník' : 'katalóg'})
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleLogMessierObservation(target)}
                      className="px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary text-xs font-medium cursor-pointer transition-colors"
                    >
                      + Zapísať do denníka & započítať
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. SPOLOČNÝ VEREJNÝ ASTRONOMICKÝ KALENDÁR */}
      {activeTab === 'kalendar-udalosti' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="bg-surface-container-low rounded-xl p-4 border border-outline-variant/20 flex items-center justify-between gap-2">
              <span className="text-xs text-on-surface-variant">
                Komunitné pozorovania (Europe/Bratislava) sú oddelené od automatických efemeríd v{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('aktualne-na-oblohe', { skySection: 'kalendar' })}
                  className="text-electric hover:underline cursor-pointer"
                >
                  Oblohe dnes
                </button>
                .
              </span>
            </div>

            {visibleEvents.map((ev) => (
              <article
                key={ev.id}
                className="bg-surface-container rounded-xl p-5 border border-outline-variant/25 flex flex-col gap-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-primary">
                    {formatBratislavaDateTime(ev.startsAtIso)} (Europe/Bratislava)
                  </span>
                  <span className="text-electric">{ev.eventType}</span>
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">{ev.title}</h4>
                <p className="text-sm text-on-surface-variant astro-prose">{ev.description}</p>
                <div className="flex items-center justify-between text-xs text-on-surface-variant pt-2 border-t border-outline-variant/15">
                  <span>
                    @{ev.creatorHandle} · {ev.approxLocation} ({ev.visibility === 'public' ? 'verejné' : 'súkromné'})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setReportTarget({
                        type: 'community_event',
                        id: ev.id,
                        label: ev.title,
                      })
                    }
                    className="hover:text-error cursor-pointer"
                  >
                    Nahlásiť
                  </button>
                </div>
              </article>
            ))}
          </div>

          <form
            onSubmit={handleAddEvent}
            className="lg:col-span-5 bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col gap-3.5 h-fit"
          >
            <span className="telemetry-label text-primary">Pridať komunitnú udalosť</span>
            <input
              type="text"
              required
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              placeholder="Názov stretnutia alebo pozorovania"
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
            />
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value as CommunityEventItem['eventType'])}
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
            >
              <option value="spolocne-pozorovanie">Spoločné pozorovanie</option>
              <option value="workshop">Workshop / začiatočníci</option>
              <option value="online-prenos">Online prenos</option>
              <option value="ukaz-komunity">Komunitný úkaz</option>
            </select>
            <input
              type="datetime-local"
              value={eventDateTime}
              onChange={(e) => setEventDateTime(e.target.value)}
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
            />
            <input
              type="text"
              value={eventLocation}
              onChange={(e) => setEventLocation(e.target.value)}
              placeholder="Približná oblasť (napr. Arnutovce)"
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface"
            />
            <select
              value={eventVisibility}
              onChange={(e) => setEventVisibility(e.target.value as 'public' | 'private')}
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
            >
              <option value="public">Verejný komunitný kalendár</option>
              <option value="private">Iba môj súkromný termín</option>
            </select>
            <textarea
              rows={2}
              value={eventDesc}
              onChange={(e) => setEventDesc(e.target.value)}
              placeholder="Program a odporúčania pre účastníkov…"
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-sm text-title-sm cursor-pointer"
            >
              Pridať do kalendára
            </button>
          </form>
        </div>
      )}

      {/* 6. MODEROVANIE, AUDIT & NÁVOD NA SUPABASE */}
      {activeTab === 'moderovanie' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col gap-4">
            <span className="telemetry-label text-primary">
              Moderátorská fronta & Audit log
            </span>
            <p className="text-xs text-on-surface-variant astro-prose">
              Oprávnenia moderátora a administrátora prideľuje výhradne databáza / Supabase SQL
              (<code className="text-primary">profiles.role</code>). Klientske rozhranie nedokáže
              zvýšiť vlastnú rolu.
            </p>

            {sandbox.reports.length === 0 ? (
              <div className="bg-surface-container-low rounded-lg p-4 border border-outline-variant/20 text-xs text-on-surface-variant">
                Momentálne nie sú evidované žiadne nahlásenia obsahu.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {sandbox.reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="bg-surface-container-low rounded-lg p-4 border border-outline-variant/20 flex flex-col gap-2 text-xs"
                  >
                    <div className="flex items-center justify-between font-mono">
                      <span className="text-primary">
                        {rep.targetType} · {rep.reason}
                      </span>
                      <span className="text-on-surface-variant">{rep.status}</span>
                    </div>
                    <strong className="text-on-surface text-sm">{rep.targetLabel}</strong>
                    <p className="text-on-surface-variant">{rep.details || 'Bez detailu'}</p>
                    {rep.status === 'open' && canModerateContent(currentProfile) && (
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleModerationAction(rep.id, 'hide_target')}
                          className="px-3 py-1 rounded bg-error text-on-error cursor-pointer"
                        >
                          Skryť obsah
                        </button>
                        <button
                          type="button"
                          onClick={() => handleModerationAction(rep.id, 'dismiss_report')}
                          className="px-3 py-1 rounded bg-surface-container-high text-on-surface cursor-pointer"
                        >
                          Zamietnuť hlásenie
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {sandbox.auditLog.length > 0 && (
              <div className="pt-3 border-t border-outline-variant/15 flex flex-col gap-2">
                <span className="telemetry-label text-electric">Nemenný audit log</span>
                {sandbox.auditLog.slice(0, 8).map((a) => (
                  <div key={a.id} className="text-[11px] font-mono text-on-surface-variant">
                    [{formatBratislavaDateTime(a.createdAt)}] @{a.actorHandle} → {a.action} ({a.targetType})
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 bg-surface-container-low rounded-xl p-6 border border-outline-variant/25 flex flex-col gap-4">
            <span className="telemetry-label text-electric">
              Nastavenie Supabase pre produkciu & GitHub Pages
            </span>
            <ol className="list-decimal pl-5 flex flex-col gap-2 text-xs text-on-surface-variant astro-prose">
              <li>
                Vytvorte bezplatný projekt na <strong>supabase.com</strong> a v SQL Editore spustite
                migrácie <code className="text-primary">supabase/migrations/001_orion_network_schema.sql</code>{' '}
                a <code className="text-primary">002_orion_network_rls_and_storage.sql</code>.
              </li>
              <li>
                Nastavte environmentálne premenné <code className="text-primary">VITE_SUPABASE_URL</code>{' '}
                a verejný <code className="text-primary">VITE_SUPABASE_ANON_KEY</code> (v lokálnom{' '}
                <code className="text-primary">.env.local</code> alebo v GitHub Actions secrets).
              </li>
              <li>
                Nikdy nepridávajte <code className="text-error">SUPABASE_SERVICE_ROLE_KEY</code> do
                Vite premenných ani do klientskeho kódu.
              </li>
              <li>
                Administrátora pridelíte bezpečne v Supabase SQL Editore príkazom:{' '}
                <code className="text-primary">UPDATE public.profiles SET role = &apos;admin&apos; WHERE handle = &apos;...&apos;;</code>
              </li>
              <li>
                Pre GitHub Pages použite <code className="text-primary">VITE_BASE_PATH=/observatorium-orion/ npm run build</code>{' '}
                a publikujte priečinok <code className="text-primary">dist/</code>.
              </li>
            </ol>
          </div>
        </div>
      )}

      {/* Modal nahlasenia obsahu */}
      {reportTarget && (
        <div className="fixed inset-0 z-50 bg-surface/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitReport}
            className="bg-surface-container rounded-2xl p-6 max-w-md w-full border border-outline-variant/30 flex flex-col gap-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Nahlásiť obsah moderátorom
              </h3>
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                className="text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="text-xs text-primary">{reportTarget.label}</p>
            <select
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value as ReportReason)}
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
            >
              <option value="nevhodny-obsah">Nevhodný obsah</option>
              <option value="spam">Spam / duplicitné príspevky</option>
              <option value="nepresne-suradnice">Súkromná adresa alebo nepresná poloha</option>
              <option value="porusenie-autorskych-prav">Porušenie autorských práv</option>
              <option value="ine">Iný dôvod</option>
            </select>
            <textarea
              rows={3}
              value={reportDetails}
              onChange={(e) => setReportDetails(e.target.value)}
              placeholder="Doplňujúci popis pre moderátora…"
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-surface"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                className="px-4 py-2 rounded-lg bg-surface-container-high text-xs cursor-pointer"
              >
                Zrušiť
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-error text-on-error text-xs font-semibold cursor-pointer"
              >
                Odoslať hlásenie
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
