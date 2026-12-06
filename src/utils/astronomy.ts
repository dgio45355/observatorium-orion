export interface MoonPhaseInfo {
  illuminationPct: number;
  phaseNameSk: string;
  phaseNameEn: string;
  shortPhaseSk: string;
  ageDays: number;
  ageDaysFormatted: string;
  moonInterferenceSk: string;
  observingDetailSk: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
  elevationM?: number;
  timeZone?: string;
}

export const ARNUTOVCE_COORDS: Required<Coordinates> = {
  latitude: 48.99,
  longitude: 20.53,
  elevationM: 515,
  timeZone: 'Europe/Bratislava',
};

export interface HorizontalPosition {
  altitudeDeg: number;
  azimuthDeg: number;
  compassSk: string;
  raDeg: number;
  decDeg: number;
  isAboveHorizon: boolean;
}

export interface MoonPosition extends HorizontalPosition {
  distanceKm: number;
  illuminationPct: number;
}

export interface SunEvents {
  sunrise: Date | null;
  sunset: Date | null;
  sunriseFormatted: string;
  sunsetFormatted: string;
  astronomicalDusk: Date | null;
  astronomicalDawn: Date | null;
  astronomicalDuskFormatted: string;
  astronomicalDawnFormatted: string;
  astronomicalNightMinutes: number;
  astronomicalNightFormatted: string;
  hasAstronomicalNight: boolean;
  minSunAltitudeDeg: number;
}

export interface MoonEvents {
  moonrise: Date | null;
  moonset: Date | null;
  moonriseFormatted: string;
  moonsetFormatted: string;
  isUpNow: boolean;
}

export interface NightCurvePoint {
  timeIso: string;
  hourLabel: string;
  sunAltitudeDeg: number;
  moonAltitudeDeg: number;
}

export interface AstronomicalSnapshot {
  timestampIso: string;
  coordinates: Required<Coordinates>;
  sunPosition: HorizontalPosition;
  moonPosition: MoonPosition;
  moonPhase: MoonPhaseInfo;
  sunEvents: SunEvents;
  moonEvents: MoonEvents;
  nightCurve: NightCurvePoint[];
}

const SYNODIC_MONTH_DAYS = 29.53058867;
// Reference astronomical new moon (2000-01-06 18:14 UTC)
const KNOWN_NEW_MOON_UTC = Date.UTC(2000, 0, 6, 18, 14, 0);

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

function normalizeDeg(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

function sinD(deg: number): number {
  return Math.sin(deg * DEG_TO_RAD);
}

function cosD(deg: number): number {
  return Math.cos(deg * DEG_TO_RAD);
}

export function formatCompassDirectionSk(azimuthDeg: number): string {
  const dirs = ['S', 'SV', 'V', 'JV', 'J', 'JZ', 'Z', 'SZ'];
  const idx = Math.round(normalizeDeg(azimuthDeg) / 45) % 8;
  return dirs[idx];
}

export function getJulianDate(date: Date): number {
  return date.getTime() / 86_400_000 + 2440587.5;
}

/**
 * Greenwich Mean Sidereal Time in degrees [0, 360) per Meeus Ch. 12.
 */
export function getGMSTDeg(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const gmst =
    280.46061837 +
    360.98564736629 * (jd - 2451545.0) +
    0.000387933 * T * T -
    (T * T * T) / 38710000.0;
  return normalizeDeg(gmst);
}

function equatorialToHorizontal(
  raDeg: number,
  decDeg: number,
  jd: number,
  latitudeDeg: number,
  longitudeDeg: number
): { altitudeDeg: number; azimuthDeg: number } {
  const lstDeg = normalizeDeg(getGMSTDeg(jd) + longitudeDeg);
  const haRad = normalizeDeg(lstDeg - raDeg) * DEG_TO_RAD;
  const latRad = latitudeDeg * DEG_TO_RAD;
  const decRad = decDeg * DEG_TO_RAD;

  const sinAlt =
    Math.sin(latRad) * Math.sin(decRad) +
    Math.cos(latRad) * Math.cos(decRad) * Math.cos(haRad);
  const altRad = Math.asin(Math.max(-1, Math.min(1, sinAlt)));

  // Azimuth measured North -> East -> South -> West [0, 360)
  const y = -Math.sin(haRad) * Math.cos(decRad);
  const x =
    Math.cos(latRad) * Math.sin(decRad) -
    Math.sin(latRad) * Math.cos(decRad) * Math.cos(haRad);
  const azimuthDeg = normalizeDeg(Math.atan2(y, x) * RAD_TO_DEG);

  return {
    altitudeDeg: altRad * RAD_TO_DEG,
    azimuthDeg,
  };
}

export function computeEquatorialToHorizontal(
  raHours: number,
  decDeg: number,
  date: Date = new Date(),
  latitudeDeg: number = ARNUTOVCE_COORDS.latitude,
  longitudeDeg: number = ARNUTOVCE_COORDS.longitude
): { altitudeDeg: number; azimuthDeg: number; compassSk: string; isAboveHorizon: boolean } {
  const jd = getJulianDate(date);
  const raDeg = normalizeDeg(raHours * 15);
  const { altitudeDeg, azimuthDeg } = equatorialToHorizontal(
    raDeg,
    decDeg,
    jd,
    latitudeDeg,
    longitudeDeg
  );
  return {
    altitudeDeg: Number(altitudeDeg.toFixed(1)),
    azimuthDeg: Number(azimuthDeg.toFixed(1)),
    compassSk: formatCompassDirectionSk(azimuthDeg),
    isAboveHorizon: altitudeDeg > 0,
  };
}

function eclipticToEquatorial(lambdaDeg: number, betaDeg: number, epsilonDeg: number): {
  raDeg: number;
  decDeg: number;
} {
  const lam = lambdaDeg * DEG_TO_RAD;
  const bet = betaDeg * DEG_TO_RAD;
  const eps = epsilonDeg * DEG_TO_RAD;

  const sinDec = Math.sin(bet) * Math.cos(eps) + Math.cos(bet) * Math.sin(eps) * Math.sin(lam);
  const decRad = Math.asin(Math.max(-1, Math.min(1, sinDec)));

  const y = Math.sin(lam) * Math.cos(eps) - Math.tan(bet) * Math.sin(eps);
  const x = Math.cos(lam);
  const raDeg = normalizeDeg(Math.atan2(y, x) * RAD_TO_DEG);

  return {
    raDeg,
    decDeg: decRad * RAD_TO_DEG,
  };
}

function meanObliquityDeg(T: number): number {
  const seconds = 21.448 - T * (46.815 + T * (0.00059 - T * 0.001813));
  return 23 + 26 / 60 + seconds / 3600;
}

/**
 * Low-precision solar position accurate to ~0.01° (Meeus Ch. 25 / NOAA).
 */
export function computeSunPosition(
  date: Date = new Date(),
  latitudeDeg: number = ARNUTOVCE_COORDS.latitude,
  longitudeDeg: number = ARNUTOVCE_COORDS.longitude
): HorizontalPosition {
  const jd = getJulianDate(date);
  const T = (jd - 2451545.0) / 36525.0;

  const L0 = normalizeDeg(280.46646 + T * (36000.76983 + 0.0003032 * T));
  const M = normalizeDeg(357.52911 + T * (35999.05029 - 0.0001537 * T));
  const C =
    (1.914602 - T * (0.004817 + 0.000014 * T)) * sinD(M) +
    (0.019993 - 0.000101 * T) * sinD(2 * M) +
    0.000289 * sinD(3 * M);

  const trueLong = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const apparentLong = trueLong - 0.00569 - 0.00478 * sinD(omega);
  const epsilon = meanObliquityDeg(T) + 0.00256 * cosD(omega);

  const { raDeg, decDeg } = eclipticToEquatorial(apparentLong, 0, epsilon);
  const { altitudeDeg, azimuthDeg } = equatorialToHorizontal(
    raDeg,
    decDeg,
    jd,
    latitudeDeg,
    longitudeDeg
  );

  return {
    altitudeDeg,
    azimuthDeg,
    compassSk: formatCompassDirectionSk(azimuthDeg),
    raDeg,
    decDeg,
    isAboveHorizon: altitudeDeg > -0.833,
  };
}

/**
 * Lunar position using Meeus Ch. 47 main periodic terms + topocentric diurnal parallax.
 */
export function computeMoonPosition(
  date: Date = new Date(),
  latitudeDeg: number = ARNUTOVCE_COORDS.latitude,
  longitudeDeg: number = ARNUTOVCE_COORDS.longitude
): MoonPosition {
  const jd = getJulianDate(date);
  const T = (jd - 2451545.0) / 36525.0;

  const Lp = normalizeDeg(
    218.3164477 +
      481267.88123421 * T -
      0.0015786 * T * T +
      (T * T * T) / 538841 -
      (T * T * T * T) / 65194000
  );
  const D = normalizeDeg(
    297.8501921 +
      445267.1114034 * T -
      0.0018819 * T * T +
      (T * T * T) / 545868 -
      (T * T * T * T) / 113065000
  );
  const M = normalizeDeg(
    357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + (T * T * T) / 24490000
  );
  const Mp = normalizeDeg(
    134.9633964 +
      477198.8675055 * T +
      0.0087414 * T * T +
      (T * T * T) / 69699 -
      (T * T * T * T) / 14712000
  );
  const F = normalizeDeg(
    93.272095 +
      483202.0175233 * T -
      0.0036539 * T * T -
      (T * T * T) / 3526000 +
      (T * T * T * T) / 863310000
  );

  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const E2 = E * E;

  const A1 = normalizeDeg(119.75 + 131.849 * T);
  const A2 = normalizeDeg(53.09 + 479264.29 * T);
  const A3 = normalizeDeg(313.45 + 481266.484 * T);

  // Main ecliptic longitude & distance terms (0.000001 deg / km units from Meeus Table 47.A)
  const sumL =
    6288774 * sinD(Mp) +
    1274027 * sinD(2 * D - Mp) +
    658314 * sinD(2 * D) +
    213618 * sinD(2 * Mp) -
    185116 * E * sinD(M) -
    114332 * sinD(2 * F) +
    58793 * sinD(2 * D - 2 * Mp) +
    57066 * E * sinD(2 * D - M - Mp) +
    53322 * sinD(2 * D + Mp) +
    45758 * E * sinD(2 * D - M) -
    40923 * E * sinD(M - Mp) -
    34720 * sinD(D) -
    30383 * E * sinD(M + Mp) +
    15327 * sinD(2 * D - 2 * F) -
    12528 * sinD(Mp + 2 * F) +
    10980 * sinD(Mp - 2 * F) +
    10675 * sinD(4 * D - Mp) +
    10034 * sinD(3 * Mp) +
    8548 * sinD(4 * D - 2 * Mp) -
    7888 * E * sinD(2 * D + M - Mp) -
    6766 * E * sinD(2 * D + M) -
    5163 * sinD(D - Mp) +
    4987 * E * sinD(D + M) +
    4036 * E * sinD(2 * D - M + Mp) +
    3994 * sinD(2 * D + 2 * Mp) +
    3861 * sinD(4 * D) +
    3665 * sinD(2 * D - 3 * Mp) -
    2689 * E * sinD(M - 2 * Mp) -
    2602 * sinD(2 * D - Mp + 2 * F) +
    2390 * E * sinD(2 * D - M - 2 * Mp) -
    2348 * sinD(D + Mp) +
    2236 * E2 * sinD(2 * D - 2 * M) -
    2120 * E * sinD(M + 2 * Mp) -
    2069 * E2 * sinD(2 * M) +
    2048 * E2 * sinD(2 * D - 2 * M - Mp) +
    3958 * sinD(A1) +
    1962 * sinD(Lp - F) +
    318 * sinD(A2);

  const sumR =
    -20905355 * cosD(Mp) -
    3699111 * cosD(2 * D - Mp) -
    2955968 * cosD(2 * D) -
    569925 * cosD(2 * Mp) +
    48888 * E * cosD(M) -
    3149 * cosD(2 * F) +
    246158 * cosD(2 * D - 2 * Mp) -
    152138 * E * cosD(2 * D - M - Mp) -
    170733 * cosD(2 * D + Mp) -
    204586 * E * cosD(2 * D - M) -
    129620 * E * cosD(M - Mp) +
    108743 * cosD(D) +
    104755 * E * cosD(M + Mp) +
    79661 * cosD(Mp - 2 * F) +
    48828 * cosD(2 * D + 2 * F);

  // Main ecliptic latitude terms (Meeus Table 47.B)
  const sumB =
    5128122 * sinD(F) +
    280602 * sinD(Mp + F) +
    277693 * sinD(Mp - F) +
    173237 * sinD(2 * D - F) +
    55413 * sinD(2 * D - Mp + F) +
    46271 * sinD(2 * D - Mp - F) +
    32573 * sinD(2 * D + F) +
    17198 * sinD(2 * Mp + F) +
    9266 * sinD(2 * D + Mp - F) +
    8822 * sinD(2 * Mp - F) +
    8216 * E * sinD(2 * D - M - F) +
    4324 * sinD(2 * D - 2 * Mp - F) +
    4200 * sinD(2 * D + Mp + F) -
    2235 * sinD(Lp) +
    382 * sinD(A3) +
    175 * sinD(A1 - F) +
    175 * sinD(A1 + F);

  const lambda = normalizeDeg(Lp + sumL / 1_000_000);
  const beta = sumB / 1_000_000;
  const distanceKm = 385000.56 + sumR / 1000;
  const omega = 125.04452 - 1934.136261 * T;
  const epsilon = meanObliquityDeg(T) + 0.00256 * cosD(omega);

  const { raDeg, decDeg } = eclipticToEquatorial(lambda, beta, epsilon);

  // Topocentric conversion (parallax matters significantly ~1° for Moon)
  const earthRadiusKm = 6378.14;
  const sinPi = earthRadiusKm / distanceKm;
  const lstDeg = normalizeDeg(getGMSTDeg(jd) + longitudeDeg);
  const haRad = normalizeDeg(lstDeg - raDeg) * DEG_TO_RAD;
  const latRad = latitudeDeg * DEG_TO_RAD;
  const decRad = decDeg * DEG_TO_RAD;

  // Oblate Earth geocentric coordinates (u, rhoSinPhi, rhoCosPhi)
  const u = Math.atan(0.99664719 * Math.tan(latRad));
  const rhoSinPhi = 0.99664719 * Math.sin(u);
  const rhoCosPhi = Math.cos(u);

  const cosDec = Math.cos(decRad);
  const deltaRaRad = Math.atan2(
    -rhoCosPhi * sinPi * Math.sin(haRad),
    cosDec - rhoCosPhi * sinPi * Math.cos(haRad)
  );
  const topoRaDeg = normalizeDeg(raDeg + deltaRaRad * RAD_TO_DEG);
  const topoDecDeg =
    Math.atan2(
      (Math.sin(decRad) - rhoSinPhi * sinPi) * Math.cos(deltaRaRad),
      cosDec - rhoCosPhi * sinPi * Math.cos(haRad)
    ) * RAD_TO_DEG;

  const { altitudeDeg, azimuthDeg } = equatorialToHorizontal(
    topoRaDeg,
    topoDecDeg,
    jd,
    latitudeDeg,
    longitudeDeg
  );

  // Illumination from Moon-Sun elongation
  const phaseAngleDeg = 180 - D - 6.289 * sinD(Mp) + 2.1 * sinD(M) - 1.274 * sinD(2 * D - Mp) - 0.658 * sinD(2 * D);
  const illuminationPct = Math.round(((1 + cosD(phaseAngleDeg)) / 2) * 100);

  return {
    altitudeDeg,
    azimuthDeg,
    compassSk: formatCompassDirectionSk(azimuthDeg),
    raDeg: topoRaDeg,
    decDeg: topoDecDeg,
    distanceKm: Math.round(distanceKm),
    illuminationPct: Math.max(0, Math.min(100, illuminationPct)),
    isAboveHorizon: altitudeDeg > -0.57,
  };
}

/**
 * Formats Date to HH:MM in target IANA time zone (Europe/Bratislava).
 */
export function formatTimeInZone(
  date: Date | null,
  timeZone: string = ARNUTOVCE_COORDS.timeZone
): string {
  if (!date || Number.isNaN(date.getTime())) return '—';
  try {
    return new Intl.DateTimeFormat('sk-SK', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone,
    }).format(date);
  } catch {
    const h = date.getHours().toString().padStart(2, '0');
    const m = date.getMinutes().toString().padStart(2, '0');
    return `${h}:${m}`;
  }
}

/**
 * Finds UTC timestamp corresponding to YYYY-MM-DD HH:00:00 in the given IANA timezone.
 */
function getLocalMidnightUtcMs(date: Date, timeZone: string): number {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(date);
    const y = Number(parts.find((p) => p.type === 'year')?.value);
    const m = Number(parts.find((p) => p.type === 'month')?.value);
    const d = Number(parts.find((p) => p.type === 'day')?.value);
    const guessUtc = Date.UTC(y, m - 1, d, 0, 0, 0);

    // Determine timezone offset at guessUtc (CET=+1h, CEST=+2h for Europe/Bratislava)
    const tzStr = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(guessUtc));
    const [datePart, timePart] = tzStr.split(', ');
    const [mm, dd, yyyy] = datePart.split('/').map(Number);
    const [hh, min] = timePart.split(':').map(Number);
    const actualShownUtc = Date.UTC(yyyy, mm - 1, dd, hh === 24 ? 0 : hh, min, 0);
    const offsetMs = actualShownUtc - guessUtc;
    return guessUtc - offsetMs;
  } catch {
    const local = new Date(date);
    local.setHours(0, 0, 0, 0);
    return local.getTime();
  }
}

function findHorizonCrossings(
  startMs: number,
  endMs: number,
  targetAltDeg: number,
  evalAltitude: (ms: number) => number,
  stepMinutes = 10
): { rising: Date | null; setting: Date | null; minAltDeg: number } {
  const stepMs = stepMinutes * 60_000;
  let rising: Date | null = null;
  let setting: Date | null = null;

  let prevMs = startMs;
  let prevVal = evalAltitude(prevMs) - targetAltDeg;
  let minAltDeg = prevVal + targetAltDeg;

  for (let t = startMs + stepMs; t <= endMs; t += stepMs) {
    const alt = evalAltitude(t);
    if (alt < minAltDeg) minAltDeg = alt;
    const curVal = alt - targetAltDeg;

    if (prevVal < 0 && curVal >= 0 && rising === null) {
      let lo = prevMs;
      let hi = t;
      for (let i = 0; i < 16; i += 1) {
        const mid = (lo + hi) / 2;
        if (evalAltitude(mid) - targetAltDeg < 0) lo = mid;
        else hi = mid;
      }
      rising = new Date(Math.round((lo + hi) / 2));
    } else if (prevVal >= 0 && curVal < 0 && setting === null) {
      let lo = prevMs;
      let hi = t;
      for (let i = 0; i < 16; i += 1) {
        const mid = (lo + hi) / 2;
        if (evalAltitude(mid) - targetAltDeg >= 0) lo = mid;
        else hi = mid;
      }
      setting = new Date(Math.round((lo + hi) / 2));
    }

    prevMs = t;
    prevVal = curVal;
  }

  return { rising, setting, minAltDeg };
}

function formatDurationSk(minutes: number): string {
  if (minutes <= 0) return '0 min';
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (h === 0) return `${m} min`;
  return `${h} h ${m.toString().padStart(2, '0')} min`;
}

/**
 * Computes local sunrise/sunset (-0.833°), tonight's astronomical twilight (-18°),
 * and astronomical night duration for Arnutovce (48.99° N, 20.53° E).
 */
export function computeSunEvents(
  date: Date = new Date(),
  latitudeDeg: number = ARNUTOVCE_COORDS.latitude,
  longitudeDeg: number = ARNUTOVCE_COORDS.longitude,
  timeZone: string = ARNUTOVCE_COORDS.timeZone
): SunEvents {
  const dayStartMs = getLocalMidnightUtcMs(date, timeZone);
  const dayEndMs = dayStartMs + 24 * 3600_000;
  const evalSun = (ms: number) =>
    computeSunPosition(new Date(ms), latitudeDeg, longitudeDeg).altitudeDeg;

  // Sunrise & sunset within current calendar day [00:00, 24:00]
  const dayHorizon = findHorizonCrossings(dayStartMs, dayEndMs, -0.833, evalSun);

  // Tonight's astronomical twilight window [local 12:00 today, local 12:00 tomorrow]
  const noonStartMs = dayStartMs + 12 * 3600_000;
  const noonEndMs = noonStartMs + 24 * 3600_000;
  const astroNightCrossings = findHorizonCrossings(noonStartMs, noonEndMs, -18.0, evalSun);

  const astronomicalDusk = astroNightCrossings.setting;
  const astronomicalDawn = astroNightCrossings.rising;
  const hasAstronomicalNight = Boolean(astronomicalDusk && astronomicalDawn);
  const astronomicalNightMinutes =
    astronomicalDusk && astronomicalDawn
      ? Math.max(0, Math.round((astronomicalDawn.getTime() - astronomicalDusk.getTime()) / 60_000))
      : 0;

  return {
    sunrise: dayHorizon.rising,
    sunset: dayHorizon.setting,
    sunriseFormatted: formatTimeInZone(dayHorizon.rising, timeZone),
    sunsetFormatted: formatTimeInZone(dayHorizon.setting, timeZone),
    astronomicalDusk,
    astronomicalDawn,
    astronomicalDuskFormatted: formatTimeInZone(astronomicalDusk, timeZone),
    astronomicalDawnFormatted: formatTimeInZone(astronomicalDawn, timeZone),
    astronomicalNightMinutes,
    astronomicalNightFormatted: hasAstronomicalNight
      ? formatDurationSk(astronomicalNightMinutes)
      : `Bez plnej tmy (min. ${astroNightCrossings.minAltDeg.toFixed(1)}°)`,
    hasAstronomicalNight,
    minSunAltitudeDeg: Number(astroNightCrossings.minAltDeg.toFixed(1)),
  };
}

/**
 * Computes today's moonrise & moonset times (-0.825° topocentric center = upper limb on horizon).
 */
export function computeMoonEvents(
  date: Date = new Date(),
  latitudeDeg: number = ARNUTOVCE_COORDS.latitude,
  longitudeDeg: number = ARNUTOVCE_COORDS.longitude,
  timeZone: string = ARNUTOVCE_COORDS.timeZone
): MoonEvents {
  const dayStartMs = getLocalMidnightUtcMs(date, timeZone);
  const dayEndMs = dayStartMs + 24 * 3600_000;
  const evalMoon = (ms: number) =>
    computeMoonPosition(new Date(ms), latitudeDeg, longitudeDeg).altitudeDeg;

  const crossings = findHorizonCrossings(dayStartMs, dayEndMs, -0.825, evalMoon, 10);
  const currentPos = computeMoonPosition(date, latitudeDeg, longitudeDeg);

  return {
    moonrise: crossings.rising,
    moonset: crossings.setting,
    moonriseFormatted: crossings.rising
      ? formatTimeInZone(crossings.rising, timeZone)
      : 'Nevychádza dnes',
    moonsetFormatted: crossings.setting
      ? formatTimeInZone(crossings.setting, timeZone)
      : 'Nezapadá dnes',
    isUpNow: currentPos.altitudeDeg > -0.825,
  };
}

/**
 * Computes full solar/lunar ephemeris snapshot + night altitude curve for Sky Monitor.
 */
export function computeAstronomicalSnapshot(
  date: Date = new Date(),
  latitudeDeg: number = ARNUTOVCE_COORDS.latitude,
  longitudeDeg: number = ARNUTOVCE_COORDS.longitude,
  timeZone: string = ARNUTOVCE_COORDS.timeZone
): AstronomicalSnapshot {
  const sunPosition = computeSunPosition(date, latitudeDeg, longitudeDeg);
  const moonPosition = computeMoonPosition(date, latitudeDeg, longitudeDeg);
  const moonPhase = computeMoonPhaseInfo(date);
  const sunEvents = computeSunEvents(date, latitudeDeg, longitudeDeg, timeZone);
  const moonEvents = computeMoonEvents(date, latitudeDeg, longitudeDeg, timeZone);

  // Build 16-hour night curve starting from local 15:00 today to 07:00 tomorrow
  const dayStartMs = getLocalMidnightUtcMs(date, timeZone);
  const curveStartMs = dayStartMs + 15 * 3600_000;
  const nightCurve: NightCurvePoint[] = [];
  for (let h = 0; h <= 16; h += 1) {
    const pointDate = new Date(curveStartMs + h * 3600_000);
    const sPos = computeSunPosition(pointDate, latitudeDeg, longitudeDeg);
    const mPos = computeMoonPosition(pointDate, latitudeDeg, longitudeDeg);
    nightCurve.push({
      timeIso: pointDate.toISOString(),
      hourLabel: formatTimeInZone(pointDate, timeZone),
      sunAltitudeDeg: Number(sPos.altitudeDeg.toFixed(1)),
      moonAltitudeDeg: Number(mPos.altitudeDeg.toFixed(1)),
    });
  }

  return {
    timestampIso: date.toISOString(),
    coordinates: {
      latitude: latitudeDeg,
      longitude: longitudeDeg,
      elevationM: ARNUTOVCE_COORDS.elevationM,
      timeZone,
    },
    sunPosition,
    moonPosition,
    moonPhase,
    sunEvents,
    moonEvents,
    nightCurve,
  };
}

/**
 * Unified synodic lunar phase calculator used across Domov, Obloha dnes, and Pozorovanie.
 */
export function computeMoonPhaseInfo(date: Date = new Date()): MoonPhaseInfo {
  const diffDays = (date.getTime() - KNOWN_NEW_MOON_UTC) / 86_400_000;
  const ageDays = ((diffDays % SYNODIC_MONTH_DAYS) + SYNODIC_MONTH_DAYS) % SYNODIC_MONTH_DAYS;
  const phaseFraction = ageDays / SYNODIC_MONTH_DAYS;
  const illuminationPct = Math.round(((1 - Math.cos(2 * Math.PI * phaseFraction)) / 2) * 100);

  let phaseNameSk = 'Nov';
  let phaseNameEn = 'New Moon';
  let shortPhaseSk = 'Nov';
  let observingDetailSk = 'Ideálna tma pre hlboký vesmír (galaxie a hmloviny).';

  if (phaseFraction > 0.03 && phaseFraction < 0.22) {
    phaseNameSk = 'Dorastajúci kosák';
    phaseNameEn = 'Waxing Crescent';
    shortPhaseSk = 'Dorastajúci';
    observingDetailSk = 'Ostré tiene kráterov pozdĺž večerného terminátora a stále tmavá obloha.';
  } else if (phaseFraction >= 0.22 && phaseFraction <= 0.28) {
    phaseNameSk = 'Prvá štvrť';
    phaseNameEn = 'First Quarter';
    shortPhaseSk = 'Prvá štvrť';
    observingDetailSk = 'Najkontrastnejší pohľad na pohorie Apeniny, krátery a mesačné moria.';
  } else if (phaseFraction > 0.28 && phaseFraction < 0.47) {
    phaseNameSk = 'Dorastajúci Mesiac';
    phaseNameEn = 'Waxing Gibbous';
    shortPhaseSk = 'Dorastajúci';
    observingDetailSk = 'Jasný mesačný kotúč vhodný na pozorovanie lúčovitých kráterov a planét.';
  } else if (phaseFraction >= 0.47 && phaseFraction <= 0.53) {
    phaseNameSk = 'Spln';
    phaseNameEn = 'Full Moon';
    shortPhaseSk = 'Spln';
    observingDetailSk = 'Maximálny jas kotúča — odporúčame mesačný filter a jasné planéty.';
  } else if (phaseFraction > 0.53 && phaseFraction < 0.72) {
    phaseNameSk = 'Ubúdajúci Mesiac';
    phaseNameEn = 'Waning Gibbous';
    shortPhaseSk = 'Ubúdajúci';
    observingDetailSk = 'Vychádza neskôr večer; začiatok noci zostáva vhodný na hlboký vesmír.';
  } else if (phaseFraction >= 0.72 && phaseFraction <= 0.78) {
    phaseNameSk = 'Posledná štvrť';
    phaseNameEn = 'Last Quarter';
    shortPhaseSk = 'Posledná štvrť';
    observingDetailSk = 'Bezmesačný prvý polčas noci ideálny na galaxie a hmloviny.';
  } else if (phaseFraction > 0.78 && phaseFraction <= 0.97) {
    phaseNameSk = 'Ubúdajúci kosák';
    phaseNameEn = 'Waning Crescent';
    shortPhaseSk = 'Ubúdajúci';
    observingDetailSk = 'Minimálne rušenie večerného pozorovania, viditeľný nadránom.';
  }

  const moonInterferenceSk =
    illuminationPct <= 25
      ? 'Nízke rušenie · vhodné pre galaxie a hmloviny'
      : illuminationPct <= 60
      ? 'Stredné rušenie · výborné pre mesačný terminátor a planéty'
      : 'Vysoký mesačný jas · sústreďte sa na planéty, dvojhviezdy a Mesiac';

  return {
    illuminationPct,
    phaseNameSk,
    phaseNameEn,
    shortPhaseSk,
    ageDays,
    ageDaysFormatted: ageDays.toFixed(1),
    moonInterferenceSk,
    observingDetailSk,
  };
}

export function computeDewPointCelsius(tempStr: string, humidityStr: string): string {
  const t = parseFloat(tempStr.replace(',', '.'));
  const rh = parseFloat(humidityStr.replace(',', '.'));
  if (Number.isNaN(t) || Number.isNaN(rh) || rh <= 0) return '—';
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * t) / (b + t) + Math.log(rh / 100);
  const dew = (b * alpha) / (a - alpha);
  return `${dew.toFixed(1)} °C`;
}

export function computeDewPointNumber(tempC: number, humidityPct: number): number {
  if (!Number.isFinite(tempC) || !Number.isFinite(humidityPct) || humidityPct <= 0) {
    return tempC;
  }
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * tempC) / (b + tempC) + Math.log(Math.max(1, Math.min(100, humidityPct)) / 100);
  return Number(((b * alpha) / (a - alpha)).toFixed(1));
}
