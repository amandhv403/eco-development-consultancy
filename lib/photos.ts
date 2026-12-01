import type { SceneVariant } from "@/components/Landscape";

/**
 * Royalty-free stock photography (Pexels licence — free for commercial use,
 * attribution not required but given on /photo-credits).
 *
 * These are STOCK images used to illustrate ideas. They are NOT photographs of
 * our projects, clients or locations, and must always carry a
 * "Concept" / "Inspiration" / "Illustrative" label where shown as examples.
 *
 * To swap in your own photography later: add files to /public and point a
 * scene to them, or replace entries below.
 */
export type Photo = {
  id: number;
  alt: string;
  by: string;
};

export const photos: Partial<Record<SceneVariant, Photo[]>> = {
  forest: [
    { id: 4827, alt: "Tall pine forest wrapped in morning mist", by: "Jaymantri" },
    { id: 105813, alt: "Dense green pine trees shrouded in fog", by: "Vladimir Kudinov" },
    { id: 3312677, alt: "Aerial view of a misty pine forest", by: "Rok Romih" },
  ],
  lake: [
    { id: 35371178, alt: "Calm lake ringed by green trees in Sylhet, Bangladesh", by: "Tanha Tamanna Syed" },
    { id: 29184687, alt: "Sunrise over a calm lake with soft reflections", by: "Tom Fisk" },
    { id: 32063201, alt: "Still lake at sunrise with mountains in the distance", by: "笑 邵" },
  ],
  farm: [
    { id: 32766721, alt: "Lush village landscape with a large tree and open sky in Netrokona, Bangladesh", by: "Shamim Hossain" },
    { id: 2131651, alt: "Terraced green rice fields under a dramatic sky", by: "Quang Nguyen Vinh" },
    { id: 20035918, alt: "Dirt road leading to a rice field in Chandpur, Bangladesh", by: "Adil Ahnaf" },
    { id: 7206099, alt: "Wide green paddy fields seen from above", by: "thanhhoa tran" },
  ],
  aerial: [
    { id: 3030296, alt: "Aerial view of a patchwork of farmland plots", by: "K" },
    { id: 11769072, alt: "Aerial drone view of green farmland and countryside", by: "Syed Qaarif Andrabi" },
    { id: 7349657, alt: "Aerial drone view of rural fields and roads", by: "Altaf Shah" },
  ],
  mountain: [
    { id: 14010987, alt: "Misty green mountain valley with low clouds", by: "Quang Nguyen Vinh" },
    { id: 31196710, alt: "Lush forested mountains with fog drifting over the peaks", by: "余鑫磊" },
  ],
  river: [
    { id: 37541316, alt: "Wooden boats grouped together on a Bangladeshi river", by: "Shaqeeb Al Hasan" },
    { id: 37561510, alt: "Aerial view of wooden boats lined along a calm riverbank", by: "Galib Rahman Nadim" },
  ],
  resort: [
    { id: 5318066, alt: "Tropical resort exterior with palm trees and water features", by: "jovan curayag" },
    { id: 1488327, alt: "Tropical villa with a private pool and palm trees", by: "thanhhoa tran" },
  ],
  treehouse: [
    { id: 10511470, alt: "Elevated treehouse-style cabin among forest foliage", by: "Andrea Davis" },
    { id: 3700226, alt: "Wooden treehouse in lush jungle", by: "Tiff Ng" },
  ],
  dusk: [
    { id: 7166, alt: "Sunset over a calm lake with silhouetted trees", by: "Free Nature Stock" },
    { id: 8655214, alt: "Golden sunset over wetlands with silhouetted trees", by: "Tom Fisk" },
    { id: 14549478, alt: "Sunset over a calm mountain lake", by: "Johannes Plenio" },
  ],
  blueprint: [
    { id: 13041118, alt: "Modern concrete house with large windows and a green lawn", by: "Bilal Mansuri" },
    { id: 30484316, alt: "Contemporary home facade with timber cladding and plants", by: "Rodrigo Neto" },
  ],
};

export function photoUrl(id: number, width = 2000): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

export function pageUrl(id: number): string {
  return `https://www.pexels.com/photo/${id}/`;
}

export function hasPhoto(variant: SceneVariant): boolean {
  return Boolean(photos[variant]?.length);
}

function hash(s: string | number): number {
  const str = String(s);
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

/** Deterministically choose a photo for a scene; `seed` varies the choice between callers. */
export function pickPhoto(variant: SceneVariant, seed?: string | number): Photo | undefined {
  const list = photos[variant];
  if (!list || list.length === 0) return undefined;
  const idx = seed === undefined ? 0 : hash(seed) % list.length;
  return list[idx];
}

export function allPhotos(): Photo[] {
  const seen = new Set<number>();
  const out: Photo[] = [];
  for (const list of Object.values(photos)) {
    for (const p of list ?? []) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        out.push(p);
      }
    }
  }
  return out;
}
