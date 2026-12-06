import { MainPageId } from '../types/navigation';

export interface ParsedRoute {
  page: MainPageId;
  lessonId?: number;
  username?: string;
  authMode?: 'login' | 'register' | 'forgot' | 'recovery';
  authErrorCode?: string;
  authErrorDescription?: string;
}

const VALID_PAGES: MainPageId[] = [
  'domov',
  'aktualne-na-oblohe',
  'pozorovanie-astrofotografia',
  'komunita',
  'o-nas',
  'program',
  'technika',
  'galeria',
  'encyklopedia',
  'pravidla',
  'kontakt',
  'orion-academy',
  'lesson-detail',
  'profil',
  'komunita-profilov',
];

export function parseAppLocation(
  hash = typeof window !== 'undefined' ? window.location.hash : '',
  pathname = typeof window !== 'undefined' ? window.location.pathname : '',
  search = typeof window !== 'undefined' ? window.location.search : ''
): ParsedRoute {
  const rawHash = hash || '';
  const searchParams = new URLSearchParams(search);

  // Supabase Auth chyba v URL (#error=...&error_code=otp_expired... alebo ?error_code=...)
  if (rawHash.includes('error_code=') || rawHash.includes('error=') || searchParams.has('error_code') || searchParams.has('error')) {
    const hashParams = new URLSearchParams(rawHash.replace(/^#/, ''));
    const errorCode = hashParams.get('error_code') || searchParams.get('error_code') || hashParams.get('error') || searchParams.get('error') || 'otp_expired';
    const errorDesc = hashParams.get('error_description') || searchParams.get('error_description') || '';
    const isRecoveryError = rawHash.includes('recovery') || searchParams.get('mode') === 'recovery';
    return {
      page: 'profil',
    };
  }

  // Supabase implicit / recovery callback v hash fragmentoch (#access_token=...&type=recovery)
  if (rawHash.includes('access_token=') || rawHash.includes('type=recovery') || rawHash.includes('type=signup') || rawHash.includes('type=email_change')) {
    return { page: 'profil' };
  }

  // GitHub Pages 404 SPA redirect encoded path into query: ?p=/profil/john
  const redirectPath = searchParams.get('p');
  const targetPath = redirectPath || (rawHash ? rawHash.replace(/^#\/?/, '') : pathname.replace(/^\//, ''));

  const [pathPart, hashQueryPart] = targetPath.split('?');
  const hashQueryParams = new URLSearchParams(hashQueryPart || '');
  const cleanTarget = (pathPart || '').trim();
  const segments = cleanTarget.split('/').filter(Boolean);

  if (segments.length === 0) {
    if (searchParams.has('code')) {
      return {
        page: 'profil',
      };
    }
    return { page: 'domov' };
  }

  const first = segments[0].toLowerCase();

  if (first === 'rezervacie') {
    return { page: 'kontakt' };
  }
  if (first === 'akademia' || first === 'academy') {
    return { page: 'orion-academy' };
  }
  if (first === 'lekcia' || first === 'lesson' || first === 'lesson-detail') {
    const id = segments[1] ? parseInt(segments[1], 10) : undefined;
    return {
      page: 'lesson-detail',
      lessonId: id && !isNaN(id) && id >= 1 && id <= 100 ? id : 1,
    };
  }
  if (first === 'profil' || first === 'profile') {
    const username = segments[1] ? decodeURIComponent(segments[1].trim()) : undefined;
    return {
      page: 'profil',
      username,
    };
  }
  if (first === 'komunita-profilov' || first === 'astronomicka-komunita') {
    return { page: 'komunita-profilov' };
  }
  if (first === 'orion-id' || first === 'auth' || first === 'login' || first === 'register') {
    return { page: 'komunita-profilov' };
  }

  if (VALID_PAGES.includes(first as MainPageId)) {
    return { page: first as MainPageId };
  }

  return { page: 'domov' };
}
