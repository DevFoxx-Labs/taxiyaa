import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import { cn } from "cn";

/**
 * The one icon component the admin panel uses.
 *
 * Hugeicons (free, stroke-rounded) per the project icon rule — no second icon
 * library is introduced. Decorative icons are hidden from assistive tech;
 * passing `label` turns the icon into a labelled image instead, which is what
 * an icon-only control needs.
 */
export function Icon({
  icon,
  className,
  size = 18,
  strokeWidth = 1.8,
  label,
}: {
  icon: IconSvgElement;
  className?: string;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      strokeWidth={strokeWidth}
      className={cn("shrink-0", className)}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    />
  );
}
