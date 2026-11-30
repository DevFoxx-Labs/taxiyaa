"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowDown01Icon,
  Calendar03Icon,
  Logout03Icon,
  Moon02Icon,
  SidebarLeft01Icon,
  Sun03Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "cn";

import { Icon } from "./icon";
import {
  MOBILE_SECTION_ICONS,
  visibleNav,
  type NavGroup,
  type NavItem,
  type NavLeaf,
  type NavRole,
} from "./nav-config";
import { useSidebarCollapsed } from "./use-sidebar-collapsed";

/**
 * Admin panel shell — sidebar, topbar, mobile bottom navigation, footer.
 *
 * This is a port of the AstroGaon `AuthenticatedLayout` structure (collapsible
 * icon rail at 56 px / 224 px, dark sidebar, section dividers, collapsible
 * groups with tooltips when collapsed, topbar with page title + subtitle +
 * date + theme toggle + user menu, and a grouped bottom bar on mobile),
 * rebuilt for the App Router with shadcn/ui primitives and Hugeicons.
 *
 * It holds no data of its own: the signed-in user is passed in from the server
 * layout, which has already authorised the request.
 */

const APP_VERSION = "0.1.0";

export type ShellUser = {
  name: string;
  email: string;
  role: NavRole;
};

const ROLE_META: Record<NavRole, { label: string; className: string; subtitle: string }> = {
  super_admin: {
    label: "Super Admin",
    className: "bg-red-500/10 text-red-600 dark:text-red-400",
    subtitle: "Full platform access — changes here affect the live site.",
  },
  admin: {
    label: "Admin",
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    subtitle: "Manage Taxiyaa's public details and content.",
  },
};

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function isActive(pathname: string, item: NavLeaf): boolean {
  if (item.matchPrefix) return pathname === item.href || pathname.startsWith(`${item.href}/`);
  return pathname === item.href;
}

// ─── Sidebar pieces ───────────────────────────────────────────────────────────

function SectionLabel({ label, collapsed }: { label: string; collapsed: boolean }) {
  if (collapsed) return <div className="my-2 border-t border-sidebar-border" />;
  return (
    <p className="mt-3 mb-1 px-2.5 text-[10px] font-semibold tracking-widest text-sidebar-foreground/40 uppercase first:mt-1">
      {label}
    </p>
  );
}

function NavLeafLink({
  item,
  collapsed,
  nested = false,
  onNavigate,
}: {
  item: NavLeaf;
  collapsed?: boolean;
  nested?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const active = isActive(pathname, item);

  const className = cn(
    "flex w-full items-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
    nested
      ? "gap-2 rounded-md px-2 py-[5px] text-[13px]"
      : collapsed
        ? "mb-0.5 justify-center rounded-md p-2 text-sm"
        : "mb-0.5 gap-2.5 rounded-md px-2.5 py-[7px] text-sm",
    active
      ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
  );

  const link = (
    <Link
      href={item.href}
      className={className}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
    >
      <Icon icon={item.icon} size={nested ? 15 : 17} />
      {!(collapsed && !nested) && <span className="flex-1 truncate text-left">{item.label}</span>}
    </Link>
  );

  if (!collapsed || nested) return link;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={8}>
        {item.label}
      </TooltipContent>
    </Tooltip>
  );
}

function NavGroupBlock({
  item,
  collapsed,
  onExpandSidebar,
}: {
  item: NavGroup;
  collapsed: boolean;
  onExpandSidebar: () => void;
}) {
  const pathname = usePathname();
  const hasActiveChild = item.children.some((child) => isActive(pathname, child));

  /*
   * Open state is *derived*, not synced in an effect: by default a group is
   * open exactly when one of its children is the current page, and an explicit
   * click overrides that until the next click. This keeps the component pure
   * (no setState inside an effect, which the React Compiler rightly rejects)
   * and means navigating into a child reveals its group with no extra render.
   */
  const [override, setOverride] = useState<boolean | null>(null);
  const open = override ?? hasActiveChild;

  function setOpen(next: boolean) {
    setOverride(next);
  }

  const button = (
    <button
      type="button"
      onClick={() => {
        if (collapsed) {
          onExpandSidebar();
          setOpen(true);
        } else {
          setOpen(!open);
        }
      }}
      aria-expanded={collapsed ? undefined : open}
      className={cn(
        "mb-0.5 flex w-full cursor-pointer items-center rounded-md text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        collapsed ? "justify-center p-2" : "gap-2.5 px-2.5 py-[7px]",
        hasActiveChild
          ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
          : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
      )}
    >
      <Icon icon={item.icon} size={17} />
      {!collapsed && (
        <>
          <span className="flex-1 truncate text-left">{item.label}</span>
          <Icon
            icon={ArrowDown01Icon}
            size={15}
            className={cn(
              "text-sidebar-foreground/40 transition-transform duration-150",
              open && "rotate-180",
            )}
          />
        </>
      )}
    </button>
  );

  return (
    <div>
      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>{button}</TooltipTrigger>
          <TooltipContent side="right" sideOffset={8}>
            {item.label}
          </TooltipContent>
        </Tooltip>
      ) : (
        button
      )}

      {!collapsed && open && (
        <div className="mb-1 ml-3.5 space-y-0.5 border-l border-sidebar-border pl-2.5">
          {item.children.map((child) => (
            <NavLeafLink key={child.href} item={child} nested />
          ))}
        </div>
      )}
    </div>
  );
}

function NavItemDispatch({
  item,
  collapsed,
  onExpandSidebar,
}: {
  item: NavItem;
  collapsed: boolean;
  onExpandSidebar: () => void;
}) {
  if (item.type === "section") return <SectionLabel label={item.label} collapsed={collapsed} />;
  if (item.type === "group") {
    return <NavGroupBlock item={item} collapsed={collapsed} onExpandSidebar={onExpandSidebar} />;
  }
  return <NavLeafLink item={item} collapsed={collapsed} />;
}

// ─── Theme toggle ─────────────────────────────────────────────────────────────

/**
 * Light/dark switch, backed by `next-themes` so the choice survives a reload
 * and the blocking script it injects prevents a flash of the wrong theme.
 */
function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // On the server `resolvedTheme` is undefined, which lands on `true` here —
  // the same value as the layout's `defaultTheme="dark"`, so the markup matches
  // for the common case. A visitor who has chosen light sees the knob correct
  // itself on hydration, which is why the knob suppresses the warning rather
  // than gating the whole control behind a mounted flag.
  const isDark = resolvedTheme !== "light";

  return (
    <div className="flex items-center gap-1.5">
      <Icon icon={Sun03Icon} size={14} className="text-muted-foreground" />
      <button
        type="button"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        role="switch"
        aria-checked={isDark}
        aria-label="Toggle dark mode"
        suppressHydrationWarning
        className={cn(
          "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isDark ? "bg-slate-500" : "bg-slate-300",
        )}
      >
        <span
          className={cn(
            "inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform",
            isDark ? "translate-x-[18px]" : "translate-x-0.5",
          )}
        />
      </button>
      <Icon icon={Moon02Icon} size={14} className="text-muted-foreground" />
    </div>
  );
}

// ─── Mobile navigation ────────────────────────────────────────────────────────

type MobileGroup = { id: string; label: string; items: NavItem[] };

function buildMobileGroups(nav: NavItem[]): MobileGroup[] {
  const groups: MobileGroup[] = [];
  let current: MobileGroup = { id: "dashboard", label: "Dashboard", items: [] };

  for (const item of nav) {
    if (item.type === "section") {
      if (current.items.length > 0) groups.push(current);
      current = { id: item.label.toLowerCase().replace(/\s+/g, "-"), label: item.label, items: [] };
    } else {
      current.items.push(item);
    }
  }
  if (current.items.length > 0) groups.push(current);
  return groups;
}

function MobileNav({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  const groups = useMemo(() => buildMobileGroups(nav), [nav]);
  const containerRef = useRef<HTMLDivElement>(null);

  /*
   * The open drawer is remembered together with the path it was opened on, so
   * "close on navigation" is derived rather than synced in an effect: once the
   * pathname changes, the stored path no longer matches and the drawer reads as
   * closed. Same visible behaviour, no cascading render.
   */
  const [opened, setOpened] = useState<{ group: string; path: string } | null>(null);
  const openGroup = opened?.path === pathname ? opened.group : null;

  const setOpenGroup = (group: string | null) =>
    setOpened(group ? { group, path: pathname } : null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent | TouchEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpened(null);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, []);

  const active = groups.find((group) => group.id === openGroup);

  return (
    <div
      ref={containerRef}
      className="flex flex-col border-t border-border bg-card shadow-[0_-4px_10px_rgba(0,0,0,0.08)] md:hidden"
    >
      {active && active.items.length > 0 && (
        <div className="max-h-[50vh] overflow-y-auto border-b border-border bg-muted/30 px-4 py-3">
          <p className="mb-3 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
            {active.label}
          </p>
          <div className="space-y-1">
            {active.items.map((item) =>
              item.type === "group" ? (
                <div key={item.label} className="space-y-1 pb-1">
                  {item.children.map((child) => (
                    <MobileLeaf key={child.href} item={child} onNavigate={() => setOpenGroup(null)} />
                  ))}
                </div>
              ) : item.type === "section" ? null : (
                <MobileLeaf key={item.href} item={item} onNavigate={() => setOpenGroup(null)} />
              ),
            )}
          </div>
        </div>
      )}

      <div className="flex items-stretch justify-between bg-card px-1">
        {groups.slice(0, 5).map((group) => {
          const groupActive = group.items.some((item) =>
            item.type === "group"
              ? item.children.some((child) => isActive(pathname, child))
              : item.type === "section"
                ? false
                : isActive(pathname, item),
          );
          const isOpen = openGroup === group.id;
          const groupIcon =
            MOBILE_SECTION_ICONS[group.label] ??
            (group.items.find((i) => i.type !== "section") as NavLeaf | NavGroup | undefined)?.icon;

          const onlyLeaf =
            group.items.length === 1 && group.items[0].type !== "group" && group.items[0].type !== "section"
              ? (group.items[0] as NavLeaf)
              : null;

          const className = cn(
            "flex flex-1 flex-col items-center justify-center gap-1 py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isOpen || groupActive ? "text-primary" : "text-muted-foreground",
          );

          if (onlyLeaf) {
            return (
              <Link key={group.id} href={onlyLeaf.href} className={className}>
                {groupIcon && <Icon icon={groupIcon} size={20} />}
                <span className="w-full truncate px-1 text-center text-[10px] font-medium">
                  {group.label}
                </span>
              </Link>
            );
          }

          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setOpenGroup(isOpen ? null : group.id)}
              aria-expanded={isOpen}
              className={className}
            >
              {groupIcon && <Icon icon={groupIcon} size={20} />}
              <span className="w-full truncate px-1 text-center text-[10px] font-medium">
                {group.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MobileLeaf({ item, onNavigate }: { item: NavLeaf; onNavigate: () => void }) {
  const pathname = usePathname();
  const active = isActive(pathname, item);
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
        active ? "bg-primary/10 font-medium text-primary" : "text-foreground hover:bg-accent",
      )}
    >
      <Icon icon={item.icon} size={17} />
      <span className="flex-1 text-left">{item.label}</span>
    </Link>
  );
}

// ─── Shell ────────────────────────────────────────────────────────────────────

/** Finds the label of the deepest nav entry matching the current route. */
function usePageTitle(nav: NavItem[]): string {
  const pathname = usePathname();
  for (const item of nav) {
    if (item.type === "group") {
      const child = item.children.find((c) => isActive(pathname, c));
      if (child) return child.label;
    } else if (item.type !== "section" && isActive(pathname, item)) {
      return item.label;
    }
  }
  return "Admin";
}

export function AdminShell({
  user,
  logoutAction,
  children,
}: {
  user: ShellUser;
  /** Server Action — logout must be a POST that the server can audit. */
  logoutAction: () => Promise<void>;
  children: React.ReactNode;
}) {
  const nav = useMemo(() => visibleNav(user.role), [user.role]);
  const title = usePageTitle(nav);
  const meta = ROLE_META[user.role];

  // Persisted in localStorage and read through useSyncExternalStore, so the
  // preference survives a reload without a setState-in-effect round trip.
  const [collapsed, setCollapsedPersisted] = useSidebarCollapsed();

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <TooltipProvider delayDuration={100}>
    <div className="admin-surface flex min-h-screen flex-col md:flex-row">
      {/* ── Desktop sidebar ─────────────────────────────────────────────── */}
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-in-out md:flex",
          collapsed ? "w-14" : "w-56",
        )}
        aria-label="Admin navigation"
      >
        <div className="flex items-center justify-center px-3 py-3">
          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          >
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-black text-primary-foreground"
              aria-hidden
            >
              T
            </span>
            {!collapsed && (
              <span className="text-base leading-none font-bold tracking-tight">
                Taxiyaa
                <span className="block text-[10px] font-medium tracking-widest text-sidebar-foreground/50 uppercase">
                  Admin
                </span>
              </span>
            )}
          </Link>
        </div>

        <nav
          className="sidebar-scroll flex-1 overflow-x-hidden overflow-y-auto px-2 py-2"
          aria-label="Sidebar navigation"
        >
          {nav.map((item, index) => (
            <NavItemDispatch
              // A section heading can share its label with the group below it.
              key={`${item.type ?? "leaf"}-${item.label}-${index}`}
              item={item}
              collapsed={collapsed}
              onExpandSidebar={() => setCollapsedPersisted(false)}
            />
          ))}
        </nav>

        {!collapsed && (
          <div className="flex items-center justify-center px-3 py-3">
            <ThemeToggle />
          </div>
        )}
      </aside>

      {/* ── Main column ─────────────────────────────────────────────────── */}
      <div className="flex w-full max-w-full min-w-0 flex-1 flex-col">
        {/* Desktop topbar */}
        <header className="sticky top-0 z-30 hidden shrink-0 items-center justify-between border-b border-border bg-card px-4 py-3 md:flex">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCollapsedPersisted(!collapsed)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              className="rounded-md p-1.5 text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Icon icon={SidebarLeft01Icon} size={17} />
            </button>
            <div>
              <div className="text-base leading-tight font-semibold text-foreground">{title}</div>
              <p className="mt-0.5 text-xs text-muted-foreground">{meta.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="hidden items-center gap-1.5 text-xs text-muted-foreground lg:flex"
              aria-label={`Today is ${today}`}
            >
              <Icon icon={Calendar03Icon} size={14} />
              <span>{today}</span>
            </div>

            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex items-center gap-2 border-l border-border pl-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Open account menu"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {initials(user.name)}
                </span>
                <span className="hidden text-left sm:block">
                  <span className="block text-sm leading-tight font-medium text-foreground">
                    {user.name}
                  </span>
                  <span className="block max-w-[140px] truncate text-[11px] leading-tight text-muted-foreground">
                    {user.email}
                  </span>
                </span>
                <Icon icon={ArrowDown01Icon} size={14} className="hidden text-muted-foreground sm:block" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <p className="text-sm leading-none font-medium">{user.name}</p>
                  <p className="mt-1 truncate text-xs leading-none text-muted-foreground">
                    {user.email}
                  </p>
                  <span
                    className={cn(
                      "mt-1.5 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
                      meta.className,
                    )}
                  >
                    {meta.label}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/admin/account" className="flex cursor-pointer items-center gap-2">
                    <Icon icon={UserCircleIcon} size={16} />
                    My account
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {/*
                  Logging out is a state-changing operation, so it is a POST to
                  a Server Action rather than a link — a GET logout can be
                  triggered by any third-party page embedding an <img>.
                */}
                <DropdownMenuItem
                  variant="destructive"
                  className="p-0"
                  onSelect={(event) => event.preventDefault()}
                  asChild
                >
                  <form action={logoutAction}>
                    <button
                      type="submit"
                      className="flex w-full cursor-pointer items-center gap-2 px-2 py-1.5 text-sm"
                    >
                      <Icon icon={Logout03Icon} size={16} />
                      Log out
                    </button>
                  </form>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Mobile topbar */}
        <header className="sticky top-0 z-30 flex shrink-0 items-center justify-between border-b border-border bg-card px-4 py-3 md:hidden">
          <Link href="/admin" className="flex items-center gap-2">
            <span
              className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs font-black text-primary-foreground"
              aria-hidden
            >
              T
            </span>
            <span className="text-sm font-bold text-foreground">Taxiyaa Admin</span>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <form action={logoutAction}>
              <button
                type="submit"
                aria-label="Log out"
                className="rounded-md p-1.5 text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-red-600 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon icon={Logout03Icon} size={17} />
              </button>
            </form>
          </div>
        </header>

        {/* Page content — pb-20 on mobile leaves room for the fixed bottom bar. */}
        <main className="w-full max-w-full flex-1 overflow-x-clip px-3 pt-4 pb-20 sm:p-6 md:pb-6">
          <h1 className="mb-4 text-xl font-semibold text-foreground md:hidden">{title}</h1>
          {children}
        </main>

        <footer className="hidden shrink-0 items-center justify-between border-t border-border bg-card px-4 py-2 md:flex md:px-6">
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Taxiyaa — Admin
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
            <span className="text-xs text-muted-foreground">v{APP_VERSION}</span>
          </span>
        </footer>
      </div>

      {/* Mobile bottom navigation */}
      <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
        <MobileNav nav={nav} />
      </div>
    </div>
    </TooltipProvider>
  );
}
