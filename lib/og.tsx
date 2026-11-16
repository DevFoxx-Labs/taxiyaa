import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/siteConfig";

/**
 * Shared Open Graph image template (SEO-03).
 *
 * Previously the OG image was the 1702x436 logo declared as 1200x630, so every
 * WhatsApp / Facebook / X preview was cropped or rejected. These are generated
 * at build time at the real 1200x630, and Next.js writes the matching
 * og:image:width / height / type / alt tags automatically.
 *
 * Constraints of the renderer (satori): flexbox only, no grid, and the bundled
 * font. Stick to plain ASCII text here — currency symbols and emoji are not
 * guaranteed to be in the default font.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

type OgCardProps = {
  /** Small label above the headline, e.g. "OUTSTATION ROUTE". */
  eyebrow: string;
  /** Main headline — keep under ~60 characters so it stays on two lines. */
  title: string;
  /** Supporting line under the headline. */
  subtitle?: string;
  /** Short facts rendered as chips, e.g. ["150 km", "about 3.0 Hours"]. */
  facts?: string[];
};

export function ogImageResponse({ eyebrow, title, subtitle, facts = [] }: OgCardProps) {
  const { background, surface, border, brand } = siteConfig.theme;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background,
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {/* Brand accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 10,
            background: brand,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                fontSize: 40,
                fontWeight: 800,
                color: brand,
                letterSpacing: -1,
              }}
            >
              TAXIYAA
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 20,
                color: "#94a3b8",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {eyebrow}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: title.length > 44 ? 62 : 74,
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.1,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>

          {subtitle ? (
            <div style={{ display: "flex", fontSize: 30, color: "#cbd5e1", lineHeight: 1.3 }}>
              {subtitle}
            </div>
          ) : null}

          {facts.length > 0 ? (
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              {facts.map((fact) => (
                <div
                  key={fact}
                  style={{
                    display: "flex",
                    fontSize: 24,
                    color: "#e2e8f0",
                    background: surface,
                    border: `2px solid ${border}`,
                    borderRadius: 999,
                    padding: "10px 24px",
                  }}
                >
                  {fact}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `2px solid ${border}`,
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", fontSize: 26, color: "#94a3b8" }}>
            Fixed fares / Zero surge / 24x7 Mumbai
          </div>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, color: brand }}>
            {siteConfig.phones.primary.display}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
