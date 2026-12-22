/** Widths the site asks for. Keep equal to `VARIANT_WIDTHS` in energo-sys-admin/worker/images.ts. */
const VARIANT_WIDTHS = [480, 850, 1400, 2000];

/** Never enlarges: a photo smaller than a step is stored once, at its own width. */
export function variantWidths(width) {
  const smaller = VARIANT_WIDTHS.filter((step) => step < width);
  return smaller.length < VARIANT_WIDTHS.length ? [...smaller, width].slice(0, VARIANT_WIDTHS.length) : smaller;
}
