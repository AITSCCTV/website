# AITS redesigned website

Current bilingual static frontend. GitHub Pages deploys this directory at https://aitscctv.github.io/website/. Run npm ci and npm run build. The image exports are regenerated and upscaled to 4K. Existing root source is preserved.

## Reference v2

The homepage follows the supplied v2 composition with Thai as the default language and English available in the header. The existing footer and three project images are preserved. Watch Video opens AITS YouTube; Service opens the consultation dialog.

The two architectural scenes were recreated from the visual reference at 1672 × 941 and exported at 3840 × 2160 using Lanczos upscaling with mild sharpening. These are upscaled 4K exports, not native 4K generation. Originals and generation prompts are in artwork/.

Scroll-linked reveal, native continuous scrolling, frosted navigation, scroll progress, magnetic contact buttons, cursor spotlight, solution tilt, animated underlines, and back-to-top remain enabled. Reduced-motion preferences are respected.

Validation: production static build and TypeScript passed; desktop English and mobile Thai layouts, consultation navigation, project carousel, mobile menu, image dimensions, and horizontal overflow were checked in the in-app preview.
