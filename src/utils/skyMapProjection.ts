import { EncyclopediaArticle } from '../types/encyclopedia';
import { ENCYCLOPEDIA_ARTICLES } from '../data/encyclopediaDatabase';
import { ARNUTOVCE_COORDS, computeEquatorialToHorizontal } from '../utils/astronomy';

export interface SkyMapProjectionPoint {
  article: EncyclopediaArticle;
  x: number;
  y: number;
  altitudeDeg: number;
  azimuthDeg: number;
  compassSk: string;
  isVisible: boolean;
}

export function computeSkyMapProjections(
  targetDate: Date,
  width: number,
  height: number,
  selectedCategory: string = 'all'
): SkyMapProjectionPoint[] {
  const cx = width / 2;
  const cy = height / 2;
  const maxRadius = Math.min(cx, cy) - 40;

  return ENCYCLOPEDIA_ARTICLES.filter((art) => {
    if (selectedCategory !== 'all' && art.category !== selectedCategory) return false;
    return art.raHours != null && art.decDeg != null;
  }).map((art) => {
    const horiz = computeEquatorialToHorizontal(
      art.raHours,
      art.decDeg,
      targetDate,
      ARNUTOVCE_COORDS.latitude,
      ARNUTOVCE_COORDS.longitude
    );

    // Stereographic / polar projection for sky map (altitude 90 = center, altitude 0 = edge)
    const alt = horiz.altitudeDeg;
    const azRad = (horiz.azimuthDeg * Math.PI) / 180;

    // Radius from center: alt 90 -> r = 0, alt 0 -> r = maxRadius
    const r = Math.max(0, Math.min(maxRadius, ((90 - Math.max(0, alt)) / 90) * maxRadius));
    
    // Azimuth 0 (North) -> up (0, -r), 90 (East) -> right (r, 0)
    const x = cx + r * Math.sin(azRad);
    const y = cy - r * Math.cos(azRad);

    return {
      article: art,
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      altitudeDeg: Number(alt.toFixed(1)),
      azimuthDeg: Number(horiz.azimuthDeg.toFixed(1)),
      compassSk: horiz.compassSk,
      isVisible: alt >= 0,
    };
  });
}
