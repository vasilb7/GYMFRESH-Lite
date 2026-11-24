'use client';

export const SCROLL_MEMORY_KEY = 'gymfresh_scroll_memory_v1';
export const RELOAD_MAP_KEY = 'gymfresh_reload_entry_by_path_v1';
export const SCROLL_TTL_MS = 30 * 60 * 1000; // Ignore scroll records older than 30 minutes
const MAX_SCROLL_MEMORY_ENTRIES = 40;

export interface ScrollMemoryEntry {
  scrollY: number;
  path: string;
  shopLoadedCount?: number;
  pageHeight?: number;
  updatedAt: number;
}

export interface PendingScrollRestore {
  mode: 'reload' | 'popstate';
  entryKey: string;
  routeKey: string;
  entry: ScrollMemoryEntry;
}

class ScrollMemoryRuntime {
  activeEntryKey: string | null = null;
  activeRouteKey: string | null = null;
  activeModalTokens = new Set<string>();
  pendingRestore: PendingScrollRestore | null = null;
  isRestoring = false;
  initializedFromLoad = false;
  needsStrictModeResume = false;
  inPlaceRouteReplaceTarget: string | null = null;
  skipNextDialogScrollRestore = false;
  pendingSyntheticModalBack = 0;
}

export const scrollMemoryRuntime = new ScrollMemoryRuntime();

/**
 * Synchronous frame-zero pre-hydration height lock & scroll restoration
 * executed as soon as the client runtime loads (before React hydration commits),
 * without injecting a <script> tag inside React JSX.
 */
function runPreHydrationScrollInit(): void {
  if (typeof window === 'undefined') return;
  const win = window as unknown as {
    __gymfreshScrollInitDone?: boolean;
    __gymfreshHeightLock?: { height: number; set: (px: number) => void; clear: () => void };
  };
  if (win.__gymfreshScrollInitDone) return;
  win.__gymfreshScrollInitDone = true;

  try {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    document.documentElement.style.overflowAnchor = 'none';
    const navEntries = performance.getEntriesByType?.('navigation') as
      | PerformanceNavigationTiming[]
      | undefined;
    const navType = navEntries?.[0]?.type || 'navigate';

    if (navType === 'reload' || navType === 'back_forward') {
      const routeKey = window.location.pathname + window.location.search;
      let entryKey: string | null =
        (window.history.state && window.history.state.__gymfreshScrollKey) || null;
      if (!entryKey && navType === 'reload') {
        const reloadMapRaw = sessionStorage.getItem(RELOAD_MAP_KEY);
        const reloadMap = reloadMapRaw ? JSON.parse(reloadMapRaw) : null;
        entryKey = reloadMap?.[routeKey] || null;
      }
      if (entryKey) {
        const memRaw = sessionStorage.getItem(SCROLL_MEMORY_KEY);
        const mem = memRaw ? JSON.parse(memRaw) : null;
        const saved = mem?.[entryKey] as ScrollMemoryEntry | undefined;
        const isFresh =
          saved &&
          saved.path === routeKey &&
          (!saved.updatedAt || Date.now() - saved.updatedAt <= SCROLL_TTL_MS);

        if (isFresh) {
          if (typeof saved.pageHeight === 'number' && saved.pageHeight > window.innerHeight) {
            const targetHeight = Math.ceil(saved.pageHeight);
            if (window.CSSStyleSheet && document.adoptedStyleSheets) {
              const lockSheet = new CSSStyleSheet();
              lockSheet.replaceSync(`body { min-height: ${targetHeight}px !important; }`);
              document.adoptedStyleSheets = document.adoptedStyleSheets.concat([lockSheet]);
              win.__gymfreshHeightLock = {
                height: targetHeight,
                set(px: number) {
                  lockSheet.replaceSync(px > 0 ? `body { min-height: ${px}px !important; }` : '');
                },
                clear() {
                  lockSheet.replaceSync('');
                },
              };
            } else if (document.body) {
              document.body.style.minHeight = `${targetHeight}px`;
            }
          }
          if (typeof saved.scrollY === 'number' && saved.scrollY > 0) {
            window.scrollTo(0, saved.scrollY);
          }
        }
      }
    } else if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  } catch {
    // Ignore storage/CSSStyleSheet restrictions
  }
}

runPreHydrationScrollInit();

export function createScrollKey(): string {
  return `sm_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export function getCurrentRouteKey(): string {
  if (typeof window === 'undefined') return '/';
  return `${window.location.pathname}${window.location.search}`;
}

export function getBrowserNavigationType(): 'reload' | 'back_forward' | 'navigate' {
  if (typeof window === 'undefined' || typeof performance === 'undefined') return 'navigate';
  const navEntries = performance.getEntriesByType?.('navigation') as
    | PerformanceNavigationTiming[]
    | undefined;
  const type = navEntries?.[0]?.type;
  if (type === 'reload' || type === 'back_forward') {
    return type;
  }
  return 'navigate';
}

export function readScrollMemoryMap(): Record<string, ScrollMemoryEntry> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(SCROLL_MEMORY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function writeScrollMemoryMap(map: Record<string, ScrollMemoryEntry>): void {
  if (typeof window === 'undefined') return;
  try {
    const keys = Object.keys(map);
    if (keys.length > MAX_SCROLL_MEMORY_ENTRIES) {
      keys
        .sort((a, b) => (map[a]?.updatedAt || 0) - (map[b]?.updatedAt || 0))
        .slice(0, keys.length - MAX_SCROLL_MEMORY_ENTRIES)
        .forEach((oldKey) => {
          delete map[oldKey];
        });
    }
    sessionStorage.setItem(SCROLL_MEMORY_KEY, JSON.stringify(map));
  } catch {}
}

export function getScrollEntry(entryKey: string | null | undefined): ScrollMemoryEntry | null {
  if (!entryKey) return null;
  const map = readScrollMemoryMap();
  const entry = map[entryKey];
  if (!entry) return null;

  if (Date.now() - (entry.updatedAt || 0) > SCROLL_TTL_MS) {
    delete map[entryKey];
    writeScrollMemoryMap(map);
    return null;
  }

  return entry;
}

export function saveScrollEntry(
  entryKey: string,
  patch: Partial<ScrollMemoryEntry> & { path: string }
): void {
  if (typeof window === 'undefined' || !entryKey) return;
  const map = readScrollMemoryMap();
  const prev = map[entryKey];
  map[entryKey] = {
    scrollY: typeof patch.scrollY === 'number' ? patch.scrollY : prev?.scrollY ?? 0,
    path: patch.path,
    shopLoadedCount:
      typeof patch.shopLoadedCount === 'number'
        ? patch.shopLoadedCount
        : prev?.shopLoadedCount,
    pageHeight:
      typeof patch.pageHeight === 'number'
        ? patch.pageHeight
        : prev?.pageHeight,
    updatedAt: Date.now(),
  };
  writeScrollMemoryMap(map);
}

export function invalidateCurrentScrollEntry(shopLoadedCount?: number): void {
  if (typeof window === 'undefined') return;
  const routeKey = getCurrentRouteKey();
  const entryKey = scrollMemoryRuntime.activeEntryKey;
  if (!entryKey || scrollMemoryRuntime.activeRouteKey !== routeKey) return;

  saveScrollEntry(entryKey, {
    path: routeKey,
    scrollY: 0,
    ...(typeof shopLoadedCount === 'number' ? { shopLoadedCount } : {}),
  });
}

export function getReloadEntryKey(routeKey: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(RELOAD_MAP_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw);
    return typeof map?.[routeKey] === 'string' ? map[routeKey] : null;
  } catch {
    return null;
  }
}

export function setReloadEntryKey(routeKey: string, entryKey: string): void {
  if (typeof window === 'undefined' || !entryKey) return;
  try {
    const raw = sessionStorage.getItem(RELOAD_MAP_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[routeKey] = entryKey;
    sessionStorage.setItem(RELOAD_MAP_KEY, JSON.stringify(map));
  } catch {}
}

export function attachScrollKeyToHistory(entryKey: string): void {
  if (typeof window === 'undefined') return;
  try {
    const currentState =
      window.history.state && typeof window.history.state === 'object'
        ? window.history.state
        : {};
    if (currentState.__gymfreshScrollKey !== entryKey) {
      window.history.replaceState(
        { ...currentState, __gymfreshScrollKey: entryKey },
        '',
        window.location.href
      );
    }
  } catch {}
}

export function clearModalHistoryToken(): void {
  if (typeof window === 'undefined') return;
  try {
    const state = window.history.state;
    if (state && typeof state === 'object' && 'gymfresh_modal' in state) {
      const nextState = { ...state };
      delete nextState.gymfresh_modal;
      window.history.replaceState(nextState, '', window.location.href);
    }
  } catch {}
}

export function scrollInstantTo(top: number): void {
  if (typeof window === 'undefined') return;
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'instant' });
  root.style.scrollBehavior = previousBehavior;
}

/**
 * Resolves initial scroll & catalog restoration state for the current route
 * when mounting on reload or back/forward navigation.
 */
export function resolveCurrentRestoreEntry(): ScrollMemoryEntry | null {
  if (typeof window === 'undefined') return null;
  const routeKey = getCurrentRouteKey();

  if (
    scrollMemoryRuntime.pendingRestore &&
    scrollMemoryRuntime.pendingRestore.routeKey === routeKey
  ) {
    return scrollMemoryRuntime.pendingRestore.entry;
  }

  if (
    scrollMemoryRuntime.activeEntryKey &&
    scrollMemoryRuntime.activeRouteKey === routeKey
  ) {
    return getScrollEntry(scrollMemoryRuntime.activeEntryKey);
  }

  const navType = getBrowserNavigationType();
  if (!scrollMemoryRuntime.initializedFromLoad && (navType === 'reload' || navType === 'back_forward')) {
    const historyKey = window.history.state?.__gymfreshScrollKey;
    const entryKey = historyKey || (navType === 'reload' ? getReloadEntryKey(routeKey) : null);
    return getScrollEntry(entryKey);
  }

  return null;
}

export function getStickyHeaderOffset(bufferPx = 20): number {
  if (typeof window === 'undefined') return 84;
  const header = document.querySelector('header');
  const headerHeight = header ? header.getBoundingClientRect().height : 64;
  return Math.round(headerHeight + bufferPx);
}

export function saveShopLoadedCount(count: number): void {
  if (typeof window === 'undefined') return;
  const routeKey = getCurrentRouteKey();
  if (scrollMemoryRuntime.activeEntryKey && scrollMemoryRuntime.activeRouteKey === routeKey) {
    saveScrollEntry(scrollMemoryRuntime.activeEntryKey, {
      path: routeKey,
      shopLoadedCount: count,
      pageHeight: document.documentElement.scrollHeight,
    });
  }
}

export function replaceUrlQueryInPlace(nextRouteKey: string): void {
  if (typeof window === 'undefined') return;
  const currentRouteKey = getCurrentRouteKey();
  if (nextRouteKey === currentRouteKey) return;

  const entryKey =
    scrollMemoryRuntime.activeEntryKey ||
    window.history.state?.__gymfreshScrollKey ||
    createScrollKey();

  scrollMemoryRuntime.activeEntryKey = entryKey;
  scrollMemoryRuntime.activeRouteKey = nextRouteKey;
  scrollMemoryRuntime.inPlaceRouteReplaceTarget = nextRouteKey;

  const currentState =
    window.history.state && typeof window.history.state === 'object'
      ? window.history.state
      : {};

  window.history.replaceState(
    { ...currentState, __gymfreshScrollKey: entryKey },
    '',
    nextRouteKey
  );

  setReloadEntryKey(nextRouteKey, entryKey);
  saveScrollEntry(entryKey, {
    path: nextRouteKey,
    scrollY: window.scrollY || window.pageYOffset || 0,
    pageHeight: document.documentElement.scrollHeight,
  });
}
