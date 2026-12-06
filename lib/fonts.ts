import localFont from "next/font/local";

/*
 * Landing-page fonts ("Night Route", docs/design/THEME.md §3).
 *
 * These are the same trimmed files as GymYardHQ (gymyard-landing-kit
 * assets/fonts), self-hosted WOFF2 files:
 *   - Inter (body) and Archivo pinned at wdth 125 (headings);
 *   - each family's latin range in one file, and the rupee sign in a 1 KB
 *     file that loads only when a page renders ₹.
 * Fonts are imported only by the landing page, so other routes never preload
 * them. The "… Fallback" faces with size-matched metrics are in
 * app/night-route.css.
 *
 * Font loader options must be literals, so the latin range is repeated.
 */

export const inter = localFont({
  src: "../assets/fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Inter Fallback"],
  declarations: [
    { prop: "font-family", value: "Inter" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const interRupee = localFont({
  src: "../assets/fonts/inter-rupee.woff2",
  variable: "--font-inter-rupee",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Inter" },
    { prop: "unicode-range", value: "U+20B9" },
  ],
});

export const archivo = localFont({
  src: "../assets/fonts/archivo-latin.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Archivo Fallback"],
  declarations: [
    { prop: "font-family", value: "Archivo" },
    { prop: "font-stretch", value: "125%" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const archivoRupee = localFont({
  src: "../assets/fonts/archivo-rupee.woff2",
  variable: "--font-archivo-rupee",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Archivo" },
    { prop: "font-stretch", value: "125%" },
    { prop: "unicode-range", value: "U+20B9" },
  ],
});

/** Class list that puts every landing font variable on a wrapper element. */
export const landingFontVariables = [inter.variable, interRupee.variable, archivo.variable, archivoRupee.variable].join(" ");
