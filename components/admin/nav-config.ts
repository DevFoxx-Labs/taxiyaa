import {
  Building03Icon,
  Call02Icon,
  DashboardSquare01Icon,
  Mail01Icon,
  PaintBoardIcon,
  Settings02Icon,
  ShieldKeyIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

/**
 * Admin navigation.
 *
 * Mirrors the AstroGaon panel's structure: `section` entries render a label
 * divider, `children` entries become a collapsible group, and a leaf points at
 * one route. Routes that do not exist yet are simply absent — nothing renders a
 * dead link, because an admin clicking a placeholder is worse than not seeing
 * it (project rule: no placeholder actions in a shipped screen).
 *
 * `role` limits an item to super admins. The sidebar hiding an item is a
 * convenience only: the page itself re-checks with `requireAdmin({ role })`.
 */

export type NavRole = "super_admin" | "admin";

export type NavLeaf = {
  type?: "leaf";
  label: string;
  icon: IconSvgElement;
  href: string;
  role?: NavRole;
  /** Marks the item active for `/settings` and every `/settings/...` child. */
  matchPrefix?: boolean;
};

export type NavGroup = {
  type: "group";
  label: string;
  icon: IconSvgElement;
  children: NavLeaf[];
  role?: NavRole;
};

export type NavSection = {
  type: "section";
  label: string;
  role?: NavRole;
};

export type NavItem = NavLeaf | NavGroup | NavSection;

export const ADMIN_NAV: NavItem[] = [
  { label: "Dashboard", icon: DashboardSquare01Icon, href: "/admin" },

  { type: "section", label: "Platform" },
  {
    type: "group",
    label: "Platform Settings",
    icon: Settings02Icon,
    children: [
      { label: "Contact details", icon: Call02Icon, href: "/admin/settings/contact" },
      { label: "Branding", icon: PaintBoardIcon, href: "/admin/settings/branding" },
    ],
  },

  { type: "section", label: "Security", role: "super_admin" },
  {
    label: "Activity log",
    icon: ShieldKeyIcon,
    href: "/admin/activity",
    role: "super_admin",
    matchPrefix: true,
  },
];

/** Mobile bottom-bar groups are derived from the same config, never duplicated. */
export const MOBILE_SECTION_ICONS: Record<string, IconSvgElement> = {
  Dashboard: DashboardSquare01Icon,
  Platform: Building03Icon,
  Security: ShieldKeyIcon,
  Account: Mail01Icon,
};

export function visibleNav(role: NavRole): NavItem[] {
  return ADMIN_NAV.filter((item) => !item.role || item.role === role).map((item) =>
    item.type === "group"
      ? { ...item, children: item.children.filter((c) => !c.role || c.role === role) }
      : item,
  );
}
