/* ==========================================================================
   Karan & Meera — Wedding identity
   --------------------------------------------------------------------------
   The primary monogram is a vector redraw of the family's chosen KM logo:
   a tall K with the M set lower and to its right. The K's leg starts in a
   small loop around the stem and sweeps down as the M's diagonal, ending
   in a fine tail beneath the M.

   This file is the single source of truth for the mark. It is used inline
   on the page (so it can be recoloured with CSS `color` and animated) and
   by tools/export-brand.js to write the standalone files in assets/brand/.
   ========================================================================== */
(function (root) {
  var KM = (root.KM = root.KM || {});

  var VIEWBOX = '160 153 253 280';

  var SHAPES =
    // K stem
    '<path class="km-s" d="M171.5,156.7 H206.5 V157.9 C200.5,159.5 197,166 197,175 V328 C197,339 200,345.5 206.5,347.6 V349 H171.5 V347.6 C178,345.5 181.4,339 181.4,328 V175 C181.4,166 178,159.5 171.5,157.9Z"/>' +
    // K arm
    '<path class="km-s" d="M272.5,156.8 H304.5 V157.8 C296,159.5 290.5,164.3 284.4,170.8 L197,264.3 V258.3 L278.2,171.2 C282,166 279,159.8 272.5,157.8Z"/>' +
    // swash
    '<path class="km-s" d="M197,236.9 C199.4,237.4 206.9,238.4 211.5,240 C216.1,241.6 220.1,243.3 224.6,246.7 C229.1,250.1 233.7,254.2 238.5,260.4 C243.3,266.6 248.3,275.4 253.6,284 C258.9,292.6 265.1,303.5 270,312 C274.9,320.5 278.7,327.3 283,335 C287.3,342.8 291.6,351.2 295.7,358.5 C299.8,365.8 303.7,372.6 307.7,379 C311.7,385.4 315,390.9 319.6,396.6 C324.2,402.4 329.9,409 335.5,413.5 C341.1,418 346.6,421.4 353.3,423.6 C360.1,425.8 369.2,427 376,426.9 C382.8,426.8 388.4,425.2 394,423.2 C399.6,421.2 406.8,416.4 409.3,415 L409.3,415.6 C407.1,416.9 400.7,421.6 396,423.6 C391.3,425.6 386,426.7 381,427.6 C376,428.5 370.9,429.1 366,429.2 C361.1,429.3 356.1,429 351.5,428.2 C346.9,427.4 343,426.1 338.6,424.3 C334.2,422.5 329.1,419.9 325,417.3 C320.9,414.7 317.6,412.2 313.7,408.6 C309.8,405 305.2,400 301.6,395.6 C298.1,391.2 296.5,388.8 292.4,382.1 C288.3,375.5 282.2,364.6 277,355.7 C271.8,346.8 266.2,337.9 261,329 C255.8,320.1 251.1,311.5 246,302.6 C240.9,293.8 234.8,283.2 230.5,275.9 C226.2,268.6 223.3,263.3 220.2,258.8 C217.1,254.3 214.8,251.7 212.2,249.1 C209.6,246.5 207,244.7 204.5,243.4 C202,242.2 198.3,241.9 197,241.6Z"/>' +
    // loop
    '<path class="km-s" d="M197,236.9 C194.4,237.5 185.4,238.7 181.2,240.3 C177,241.9 174.6,244.2 172,246.6 C169.4,249 166.8,252 165.5,254.6 C164.2,257.2 163.9,259.7 163.9,262 C163.9,264.3 164.3,266.8 165.6,268.6 C166.9,270.4 169.3,272.1 171.5,272.9 C173.7,273.7 175.9,273.9 178.8,273.3 C181.7,272.7 186,271 189,269.5 C192,268 195.7,265.2 197,264.3 V259 C195.7,260 191.6,263.4 189,265 C186.4,266.6 183.9,267.8 181.3,268.7 C178.7,269.6 175.4,270.6 173.2,270.3 C170.9,270 168.9,268.3 167.8,266.8 C166.7,265.3 166.1,263.7 166.5,261.5 C166.9,259.3 167.7,256.6 170.2,253.8 C172.7,251.1 176.8,247 181.3,245 C185.8,243 194.4,242.2 197,241.6Z"/>' +
    // M left stem
    '<path class="km-s" d="M219.3,281.4 C221.4,283.5 223,288.5 225.8,293.5 V380 C225.8,391 231,399 239,401.5 V402.9 H205.8 V401.5 C214,398.5 219.3,391 219.3,380Z"/>' +
    // M hairline
    '<path class="km-s" d="M352.7,211 V223 L298.5,355.2 L296.1,351.3 L350.9,215 C351.4,213 351.6,211.6 352.7,211Z"/>' +
    // M right stem
    '<path class="km-s" d="M352.7,211 H377.8 V212.1 C371,213.8 367.6,218.5 367.6,226 V380 C367.6,392 371.5,399.3 378,401.5 V402.9 H340.5 V401.5 C348.5,398.5 352.7,391 352.7,380Z"/>';

  function monogram(opts) {
    opts = opts || {};
    var title = opts.title || 'Karan & Meera monogram';
    var cls = 'km-monogram' + (opts.className ? ' ' + opts.className : '');
    return (
      '<svg class="' + cls + '" viewBox="' + VIEWBOX + '" xmlns="http://www.w3.org/2000/svg" fill="currentColor"' +
      (opts.decorative ? ' aria-hidden="true" focusable="false"' : ' role="img" aria-label="' + title + '"') + '>' +
      SHAPES + '</svg>'
    );
  }

  /* Compact mark for favicons / app icons (square, optional background). */
  function mark(opts) {
    opts = opts || {};
    var bg = opts.background, fg = opts.color || 'currentColor';
    return (
      '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" fill="' + fg + '" stroke="' + fg + '" stroke-width="' + (opts.weight || 0) + '" stroke-linejoin="round">' +
      (bg ? '<rect width="320" height="320" fill="' + bg + '" stroke="none"/>' : '') +
      '<g transform="translate(160 160) scale(0.82) translate(-286.5 -293)">' + SHAPES.replace(/currentColor/g, fg) + '</g></svg>'
    );
  }

  /* Secondary wordmark (live type, so it stays crisp and editable). */
  function wordmark(opts) {
    opts = opts || {};
    var g = opts.groom || 'Karan';
    var b = opts.bride || 'Meera';
    return (
      '<span class="km-wordmark' + (opts.className ? ' ' + opts.className : '') + '">' +
      '<span class="km-wordmark__name">' + g + '</span>' +
      '<span class="km-wordmark__amp" aria-label="and">&amp;</span>' +
      '<span class="km-wordmark__name">' + b + '</span>' +
      '</span>'
    );
  }

  KM.Logo = { monogram: monogram, mark: mark, wordmark: wordmark };
  if (typeof module !== 'undefined' && module.exports) module.exports = KM.Logo;
})(typeof window !== 'undefined' ? window : globalThis);
