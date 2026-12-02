"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { useLenis } from "@/lib/lenis";

// Back/forward navigations should keep the browser's restored position.
let poppedState = false;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    poppedState = true;
  });
}

/**
 * Rendered first inside app/template.tsx, so this runs before the new page's
 * GSAP effects: new pages start at the top and their ScrollTriggers are created
 * from there. Lenis keeps its own scroll value, so it has to be reset too.
 */
export function ScrollReset() {
  const lenis = useLenis();
  const pathname = usePathname();
  // keyed on the path: the root template does not remount for nested routes (e.g. /work -> /work/x)
  useLayoutEffect(() => {
    if (poppedState) {
      poppedState = false;
      return;
    }
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  return null;
}
