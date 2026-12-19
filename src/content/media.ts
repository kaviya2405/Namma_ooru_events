/**
 * MEDIA MAP — the single place to plug in real client photography.
 *
 * Put files in /public/media/<folder>/ and reference them here as '/media/<folder>/<file>'.
 * Leave a value as undefined to keep the illustrated placeholder artwork.
 *
 * Recommended sizes (export as .webp or .avif, ~80% quality):
 *  - scenes:   2400×1500 (16:10), plus a 1200px-wide mobile version is fine to reuse
 *  - services: 1200×900  (4:3)
 */
export const media: {
  scenes: Record<'wedding' | 'birthday' | 'corporate' | 'cultural' | 'family', string | undefined>
} = {
  scenes: {
    // e.g. wedding: '/media/scenes/wedding-mandapam.webp',
    wedding: undefined,
    birthday: undefined,
    corporate: undefined,
    cultural: undefined,
    family: undefined,
  },
}
