import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";

type BlendedSceneProps = {
  image: StaticImageData;
  mobileImage?: StaticImageData;
  /** Which side the artwork occupies on desktop. The copy goes on the other side. */
  imageSide?: "left" | "right";
  /** `wide`: art fills ~68 % on its side. `full`: art covers the section and a gradient darkens the text side. */
  layout?: "wide" | "full";
  /** CSS object-position for the desktop image. */
  focus?: string;
  id?: string;
  /** Leave empty when the image is decorative. */
  alt?: string;
  minHeight?: string;
  mobileOverlap?: "default" | "small";
  labelledBy?: string;
  children: ReactNode;
};

/**
 * A section whose artwork dissolves into the page on every edge (GymYard
 * BlendedScene). Desktop: art on one side, copy on the other. Phones: art on
 * top, fading into the copy below it.
 */
export function BlendedScene({
  image,
  mobileImage,
  imageSide = "right",
  layout = "wide",
  focus = "50% 50%",
  id,
  alt = "",
  minHeight = "clamp(560px, 50vw, 820px)",
  mobileOverlap = "default",
  labelledBy,
  children,
}: BlendedSceneProps) {
  const mobile = mobileImage ?? image;
  const right = imageSide === "right";
  const desktopMask = layout === "full" ? "scene-fade-y" : right ? "scene-fade-l" : "scene-fade-r";
  const desktopBox = layout === "full" ? "inset-0" : `inset-y-0 w-[68%] ${right ? "right-0" : "left-0"}`;

  return (
    <section id={id} aria-labelledby={labelledBy} className={`cv-auto relative isolate overflow-hidden bg-ink ${id ? "scroll-mt-20" : ""}`}>
      <div className="scene-fade-b relative w-full md:hidden" style={{ aspectRatio: `${mobile.width} / ${mobile.height}` }}>
        <Image src={mobile} alt={alt} fill sizes="100vw" className="object-cover" />
      </div>

      <div className={`absolute hidden overflow-hidden md:block ${desktopBox} ${desktopMask}`}>
        <div className="parallax absolute inset-0">
          <Image
            src={image}
            alt={alt}
            fill
            sizes={layout === "full" ? "100vw" : "70vw"}
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </div>
      </div>
      {layout === "full" && (
        <div
          aria-hidden
          className={`absolute inset-y-0 hidden w-[64%] md:block ${right ? "left-0" : "right-0"}`}
          style={{
            backgroundImage: `linear-gradient(to ${right ? "right" : "left"}, var(--color-ink) 0%, var(--color-ink) 28%, color-mix(in oklab, var(--color-ink) 65%, transparent) 62%, transparent 100%)`,
          }}
        />
      )}

      <div
        className={`relative mx-auto max-w-6xl px-5 pb-16 md:mt-0 ${mobileOverlap === "small" ? "-mt-6 sm:-mt-10" : "-mt-24 sm:-mt-32"} md:flex md:min-h-(--scene-h) md:items-center md:py-20`}
        style={{ "--scene-h": minHeight } as CSSProperties}
      >
        <div className={`rise-in md:w-[46%] lg:w-[42%] ${right ? "" : "md:ml-auto"}`}>{children}</div>
      </div>
    </section>
  );
}

type SceneTileProps = {
  image: StaticImageData;
  alt?: string;
  sizes?: string;
  ratio?: "square" | "landscape";
  children: ReactNode;
};

/** Artwork that dissolves on every side, with the copy in its faded lower part. */
export function SceneTile({ image, alt = "", sizes = "(min-width: 768px) 50vw, 100vw", ratio = "landscape", children }: SceneTileProps) {
  return (
    <div className="rise-in relative">
      <div className={`scene-vignette relative w-full ${ratio === "square" ? "aspect-square" : "aspect-[4/3]"}`}>
        <Image src={image} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
      <div className="relative -mt-[14%] px-6 [text-shadow:0_2px_12px_rgb(11_12_16/0.9)] sm:px-8">{children}</div>
    </div>
  );
}

/** Yellow commercial number-plate badge (THEME §4), e.g. "SEDAN · 4 SEATS". */
export function PlateBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`font-wide inline-flex items-center rounded-[4px] bg-plate px-2 py-1 text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-plate-ink shadow-[inset_0_0_0_2px_var(--color-plate-ink),inset_0_0_0_3px_var(--color-plate)] ${className}`}
    >
      {children}
    </span>
  );
}

export function Eyebrow({ children, className = "text-accent" }: { children: ReactNode; className?: string }) {
  return <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${className}`}>{children}</p>;
}
