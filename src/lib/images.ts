/** Audit B-03 — the only place Cloudinary URLs are built.
 *
 *  Hand-written Cloudinary URLs in components are banned: they are how the
 *  site ended up serving a 1032 px square stretched to 1614 px and photography
 *  through `q_auto:eco`. Everything goes through `cld()` or the helpers below.
 *
 *  Rules enforced here:
 *   - `q_auto` for photographs; `q_auto:eco` only under 400 px (thumbnails).
 *   - one width ladder, below. No other widths.
 *   - `c_fill,g_auto` with an explicit aspect ratio for art-directed crops,
 *     `c_limit` when the source ratio should be kept.
 *
 *  That last rule is the one the site kept breaking, and `uses-responsive-images`
 *  is how it showed. Five of the heaviest images on the baseline URLs were
 *  `c_limit` — keep the source ratio — dropped into a box with a fixed ratio and
 *  `object-cover`, so the browser downloaded pixels that CSS then threw away.
 *  Two of the sources are 1024x1024 squares and were being served into 16:9
 *  card slots: 44 per cent of every byte cropped off at the edges. A box with a
 *  ratio of its own takes `ar`. */

/** The width ladder.
 *
 *  768 is here because of the gap it closes. A full-bleed slot on the 412 px
 *  viewport Lighthouse emulates needs 412 x 1.75 = 721 device pixels, and with
 *  640 and 960 as the only neighbours every phone at that density climbed to
 *  960 and over-fetched by half. `ServicesShowcase` was already asking `cld()`
 *  for `w_768` directly, off the ladder, which is the same observation made
 *  less safely. */
export const WIDTHS = [320, 480, 640, 768, 960, 1280, 1920] as const;

/** 3:2 is the ratio of most of the photography here (the sources are
 *  1536x1024) and of the wide card slots, so it crops nothing when it is the
 *  right answer and says so explicitly when it is. */
export type AspectRatio = '16:9' | '3:2' | '4:3' | '4:5' | '1:1';

/** The widest rung a cropped image may ask for, and the reason is D-01.
 *
 *  `c_fill` upscales without complaint: `ar_16:9,w_1920` off a 1536x1024
 *  source returns a real 1920x1080 at 238 KB, a third of it invented — the
 *  exact fault the note at the top of this file was written about. So a crop
 *  has to stop at what its source can actually give, and these sources are
 *  small: the heroes and covers are AI-generated at 1024x1024 or 1536x1024,
 *  and two project covers are 960x1280 phone photographs. Cropped to 4:3 the
 *  smallest of them yields 960 pixels of width, and one shared ladder has to
 *  be safe for the smallest.
 *
 *  `c_lfill` is not the way out. It declines to upscale by abandoning the
 *  ratio instead — `ar_4:3,w_1280` off a 1024x1024 source comes back
 *  1024x960 — so the rendered shape would change with the candidate the
 *  browser happened to pick.
 *
 *  Real photography raises this. Until it exists, a desktop window wider than
 *  about 1000 px gets a cover scaled up slightly by the browser, which is the
 *  honest consequence of a 1024 px source and not something a transformation
 *  can fix. */
export const AR_MAX_WIDTH = 960;

type Options = {
  /** Crop to this ratio with smart gravity. Omit to keep the source ratio. */
  ar?: AspectRatio;
  /** Force a quality level. Defaults to the width rule above. */
  quality?: 'auto' | 'auto:eco';
};

const UPLOAD = '/image/upload/';

/** True for any Cloudinary delivery URL we are allowed to transform. */
function isCloudinary(src: string) {
  return src.includes(UPLOAD);
}

/** Strips any transformation segment already in the URL so callers cannot
 *  accidentally stack `q_auto:eco` on top of `q_auto`. */
function stripTransforms(src: string) {
  return src.replace(/\/image\/upload\/(?:[^/]*[,_][^/]*\/)*/, UPLOAD);
}

export function cld(src: string, width: number, options: Options = {}) {
  if (!isCloudinary(src)) return src;
  const quality = options.quality ?? (width < 400 ? 'q_auto:eco' : 'q_auto');
  const crop = options.ar ? `c_fill,g_auto,ar_${options.ar.replace(':', ':')}` : 'c_limit';
  return stripTransforms(src).replace(UPLOAD, `${UPLOAD}f_auto,${quality},${crop},w_${width}/`);
}

/** A `srcSet` across the width ladder, capped at `max`. */
export function srcSet(src: string, max = 1920, options: Options = {}) {
  if (!isCloudinary(src)) return undefined;
  return WIDTHS.filter(width => width <= max)
    .map(width => `${cld(src, width, options)} ${width}w`)
    .join(', ');
}

/* ---- backwards-compatible helpers used across existing pages ------------ */

/** @deprecated Use `cld`. Kept so existing call sites keep working. */
export function responsiveImage(src: string, width: number) {
  return cld(src, width);
}

/** @deprecated Use `srcSet`. */
export function imageCandidates(src: string, widths: readonly number[] = [480, 960, 1280]) {
  if (!isCloudinary(src)) return undefined;
  return widths.map(width => `${cld(src, width)} ${width}w`).join(', ');
}

/* ---- the project cover, in one place ------------------------------------- */

/** Everything the case-study cover needs, for the `<img>` and for its preload.
 *
 *  This exists because those two have to agree character for character. The
 *  cover is the LCP element of a project page, `pages/ProjectDetail` renders it
 *  and `lib/lcp-preload` preloads it from `<head>`; if the two disagree the
 *  browser downloads one image and displays another, and the preload becomes
 *  pure overhead. They used to agree by both reading `project.cover` raw —
 *  which is also why the cover was never sized: the URL in `projects.json`
 *  carries `c_limit,w_1200` baked in, so a 1536x1024 photograph arrived at
 *  1200x800 for a 380x288 box, 89 KB of it wasted.
 *
 *  Now they agree by both calling this. The box is `w-full h-72 md:h-96` under
 *  `object-cover` — 380x288 on the viewport Lighthouse emulates, which is 4:3
 *  to within two per cent. */
/** The slot, breakpoint by breakpoint: the cover is `w-full` inside
 *  `article.page-shell`, so it is the shell's content width — 100vw less the
 *  gutters until the shell hits its 80rem cap at 1280px, and its 90rem cap at
 *  1536px. Said as one flat number it would be a lie at both ends: 896px, the
 *  first guess here, under-declared a 1232px slot by a third and would have
 *  fetched a 960w image for it. The ladder stops at 1280 because the sources
 *  are 1536px wide and `c_fill` above that upscales — see `AR_MAX_WIDTH`,
 *  which is what the candidate list actually stops at. */
export const PROJECT_COVER_SIZES =
  '(min-width: 1536px) 1392px, (min-width: 1280px) 1232px, (min-width: 768px) calc(100vw - 48px), calc(100vw - 32px)';

export function projectCover(cover: string) {
  return {
    src: cld(cover, 768, { ar: '4:3' }),
    srcSet: srcSet(cover, AR_MAX_WIDTH, { ar: '4:3' }),
    sizes: PROJECT_COVER_SIZES,
  };
}
