import React, { useState } from 'react';
import { Lang } from '../types/encyclopedia';
import { NavigateFn } from '../types/navigation';
import { UserProfile } from '../types/academy';

interface CommunityProfilesPageProps {
  onNavigate: NavigateFn;
}

const CURATED_COMMUNITY_PROFILES: UserProfile[] = [
  {
    id: 'admin-orion-arnutovce',
    username: 'orion_arnutovce',
    displayName: 'Observatórium Orion Arnutovce',
    role: 'admin',
    bio: 'Oficiálne sídlo a administrátorské centrum Observatória Orion v Arnutovciach.',
    location: 'Arnutovce, Slovensko',
    astronomyInterests: ['Verejné pozorovania', 'Orion Academy', 'Astrofotografia'],
    isPublic: true,
    createdAt: '2025-01-01T10:00:00Z',
  },
  {
    id: 'user-1',
    username: 'orion_master',
    displayName: 'Ing. Pavol Hviezdoslav',
    role: 'admin',
    bio: 'Hlavný pozorovateľ a odborný garant Observatória Orion. Špecializujem sa na premenné hviezdy a astrofotografiu hlbokého vesmíru.',
    location: 'Arnutovce, Slovensko',
    astronomyInterests: ['Astrofotografia', 'Premenné hviezdy', 'Spektroskopia'],
    isPublic: true,
    createdAt: '2025-01-10T10:00:00Z',
  },
  {
    id: 'user-2',
    username: 'starlight_zk',
    displayName: 'Zuzana Kollárová',
    role: 'member',
    bio: 'Nadšená študentka astronómie a lektorka mládežníckych krúžkov pri observatóriu.',
    location: 'Spišská Nová Ves',
    astronomyInterests: ['Mesiac', 'Jupiter', 'Meteorické roje'],
    isPublic: true,
    createdAt: '2025-02-15T14:30:00Z',
  },
  {
    id: 'user-3',
    username: 'cosmo_seeker',
    displayName: 'Martin Kováč',
    role: 'member',
    bio: 'Pozorujem oblohu nad Slovenským rajom pomocou 200mm zrkadlového ďalekohľadu.',
    location: 'Poprad',
    astronomyInterests: ['Galaxie', 'Messierov katalóg', 'Planéty'],
    isPublic: true,
    createdAt: '2025-03-01T09:15:00Z',
  },
];

export function CommunityProfilesPage({ onNavigate }: CommunityProfilesPageProps) {
  const [lang] = useState<Lang>('sk');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProfiles = CURATED_COMMUNITY_PROFILES.filter(p =>
    p.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.astronomyInterests?.some(i => i.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-surface text-on-surface pt-24 pb-16">
      {/* Header section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="flex flex-col gap-3 relative z-10">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-mono text-xs uppercase tracking-wider border border-primary/20">
                Spravovaná komunita
              </span>
            </div>
            <h1 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl text-on-surface">
              {lang === 'sk' ? 'Astronomická komunita Observatória Orion' : 'Orion Observatory Community'}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-3xl">
              {lang === 'sk'
                ? 'Prehľad overených pozorovateľov, odborných garantov a aktívnych členov zapojených v programe Observatória Orion v Arnutovciach. Obsah komunity spravuje výhradne administrátor.'
                : 'Overview of verified observers and active members of the Orion Observatory network in Arnutovce.'}
            </p>
          </div>
        </div>
      </section>

      {/* Profiles list */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-8 w-full">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <span className="absolute left-3.5 top-3 material-symbols-outlined text-on-surface-variant text-sm">
              search
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang === 'sk' ? 'Hľadať pozorovateľa, lokalitu, záľubu...' : 'Search observer, location, interest...'}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-high border border-outline-variant/30 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="text-sm text-on-surface-variant font-mono">
            {filteredProfiles.length} {lang === 'sk' ? 'profilov v katalógu' : 'profiles in catalog'}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProfiles.map((user) => (
            <div
              key={user.id}
              className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-6 shadow-sm hover:border-primary/40 transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary text-xl font-bold shrink-0 overflow-hidden">
                  {user.displayName.charAt(0).toUpperCase()}
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-title-lg text-lg text-on-surface truncate">{user.displayName}</h2>
                    {user.role === 'admin' && (
                      <span className="px-2 py-0.5 rounded bg-primary/20 text-primary font-mono text-[10px] uppercase tracking-wider font-semibold border border-primary/30">
                        Admin
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-on-surface-variant">@{user.username}</span>
                  {user.location && (
                    <div className="flex items-center gap-1 text-xs text-on-surface-variant mt-0.5">
                      <span className="material-symbols-outlined text-xs text-primary">location_on</span>
                      <span>{user.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {user.bio && (
                <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                  {user.bio}
                </p>
              )}

              {user.astronomyInterests && user.astronomyInterests.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-outline-variant/20">
                  {user.astronomyInterests.map((interest, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-surface-container-high text-on-surface-variant font-mono text-xs border border-outline-variant/30"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
