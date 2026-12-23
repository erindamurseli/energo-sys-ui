/**
 * Photos that belong to the design, not to the media library. Pages are rendered on request,
 * where nothing should resize images, so `npm run images` prepares every size in
 * `src/assets/generated/`. Run it after changing this list.
 */
export const staticImages = {
  'logo-header': { file: 'brand/logo-dark.png', widths: [92, 184] },
  'logo-footer': { file: 'brand/logo-light.png', widths: [120, 240] },
  'hero-worker': { file: 'cutouts/elektricist-plan.webp', widths: [420, 720, 'original'] },
  'hero-engineer': { file: 'cutouts/inxhinier-tablet.webp', widths: [420, 720, 'original'] },
  'hero-camera': { file: 'cutouts/kamera.webp', widths: [420, 720, 'original'] },
  'hero-panel': { file: 'photos/kuadro-industriale.webp', widths: [640, 1000] },
  'hero-wiring': { file: 'photos/kabllim-paneli.webp', widths: [640, 1000] },
  'hero-house': { file: 'photos/smart-home-shtepi.webp', widths: [640, 1000] },
  'about-measuring': { file: 'photos/matje-multimeter.webp', widths: [400, 700, 1000] },
  'about-planning': { file: 'photos/projektim-vizatime.webp', widths: [300, 520, 800, 1600] },
  'cta-electrician': { file: 'photos/instalim-kuadro.webp', widths: [480, 800, 1200] },
  'why-plan': { file: 'photos/inxhinier-plane.webp', widths: [640, 1000, 1400] },
  'page-worker': { file: 'cutouts/elektricist-plan-ngjyra.webp', widths: [300, 480, 800] },
  'contact-site': { file: 'photos/instalime-ndertim.webp', widths: [480, 800, 1200, 1600] },
} as const satisfies Record<string, { file: string; widths: readonly (number | 'original')[] }>;

export type StaticImageName = keyof typeof staticImages;

/** 1200 × 630 link preview of the home page. */
export const shareImage = 'photos/hero-inxhinier-kuadro.webp';
