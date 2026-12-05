const prefetched = new Set<string>();

const routeLoaders: Record<string, () => Promise<unknown>> = {
  "/about": () => import("@/pages/About.tsx"),
  "/events": () => import("@/pages/Events.tsx"),
  "/schedule": () => import("@/pages/Schedule.tsx"),
  "/gallery": () => import("@/pages/Gallery.tsx"),
  "/contact": () => import("@/pages/Contact.tsx"),
  "/register": () => import("@/pages/Register.tsx"),
};

export function prefetchRoute(path: string) {
  if (prefetched.has(path)) return;
  const loader = routeLoaders[path];
  if (!loader) return;
  prefetched.add(path);
  void loader().catch(() => {
    prefetched.delete(path);
  });
}

export function scheduleIdleRoutePrefetch() {
  if (typeof window === "undefined") return;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return;

  const run = () => {
    prefetchRoute("/events");
    prefetchRoute("/schedule");
    prefetchRoute("/about");
    prefetchRoute("/contact");
    prefetchRoute("/gallery");
  };

  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };

  if (typeof win.requestIdleCallback === "function") {
    win.requestIdleCallback(run, { timeout: 2500 });
  } else {
    globalThis.setTimeout(run, 1500);
  }
}
