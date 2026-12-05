import { createClient, SupabaseClient } from '@supabase/supabase-js';

export interface SupabaseConfigStatus {
  configured: boolean;
  url: string | null;
  reasonSk: string;
}

function readEnvVar(key: string): string {
  try {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> })?.env;
    if (metaEnv && typeof metaEnv[key] === 'string') {
      return metaEnv[key]!.trim();
    }
  } catch {
    // Fallback for Node test runner
  }
  if (typeof process !== 'undefined' && process.env && typeof process.env[key] === 'string') {
    return process.env[key]!.trim();
  }
  return '';
}

function looksLikePlaceholder(val: string): boolean {
  const lower = val.toLowerCase();
  return (
    !val ||
    lower.includes('your-project-ref') ||
    lower.includes('your_supabase') ||
    lower.includes('my_app_url') ||
    lower === 'undefined' ||
    lower === 'null'
  );
}

function decodeJwtRoleUnsafe(token: string): string | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const json =
      typeof atob === 'function'
        ? atob(base64)
        : Buffer.from(base64, 'base64').toString('utf8');
    const payload = JSON.parse(json) as { role?: string };
    return payload.role ?? null;
  } catch {
    return null;
  }
}

export function evaluateSupabaseConfig(
  rawUrl = readEnvVar('VITE_SUPABASE_URL'),
  rawAnonKey = readEnvVar('VITE_SUPABASE_ANON_KEY')
): SupabaseConfigStatus {
  if (looksLikePlaceholder(rawUrl) || looksLikePlaceholder(rawAnonKey)) {
    return {
      configured: false,
      url: null,
      reasonSk:
        'Supabase projekt zatiaľ nie je nakonfigurovaný (chýba VITE_SUPABASE_URL alebo VITE_SUPABASE_ANON_KEY). Komunitná vrstva beží v lokálnom sandboxe prehliadača.',
    };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    return {
      configured: false,
      url: null,
      reasonSk: 'Hodnota VITE_SUPABASE_URL nie je platná URL adresa projektu Supabase.',
    };
  }

  const isLocalHttp =
    parsedUrl.protocol === 'http:' &&
    (parsedUrl.hostname === 'localhost' || parsedUrl.hostname === '127.0.0.1');
  if (parsedUrl.protocol !== 'https:' && !isLocalHttp) {
    return {
      configured: false,
      url: null,
      reasonSk: 'VITE_SUPABASE_URL musí používať zabezpečený protokol HTTPS.',
    };
  }

  const jwtRole = decodeJwtRoleUnsafe(rawAnonKey);
  if (jwtRole === 'service_role') {
    return {
      configured: false,
      url: null,
      reasonSk:
        'Bezpečnostné zablokovanie: do klientskeho kľúča bol zadaný service_role token. Použite výhradne verejný anon/publishable kľúč.',
    };
  }

  return {
    configured: true,
    url: parsedUrl.origin,
    reasonSk: 'Supabase klient je nakonfigurovaný a pripravený na pripojenie cez RLS.',
  };
}

let cachedClient: SupabaseClient | null = null;
let cachedKeySignature = '';

export function isSupabaseConfigured(): boolean {
  return evaluateSupabaseConfig().configured;
}

export function getSupabaseConfigStatus(): SupabaseConfigStatus {
  return evaluateSupabaseConfig();
}

export function getSupabaseClient(): SupabaseClient | null {
  const url = readEnvVar('VITE_SUPABASE_URL');
  const anonKey = readEnvVar('VITE_SUPABASE_ANON_KEY');
  const status = evaluateSupabaseConfig(url, anonKey);
  if (!status.configured) {
    return null;
  }

  const sig = `${url}|${anonKey}`;
  if (!cachedClient || cachedKeySignature !== sig) {
    cachedClient = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
    cachedKeySignature = sig;
  }
  return cachedClient;
}
