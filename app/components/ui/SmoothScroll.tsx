"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Tuned inertia scrolling for the home portfolio page.
 * Routes in-page anchor clicks (#projects, /#skills) smoothly to clear the 64px navbar,
 * skips elements marked data-lenis-prevent (modals), and disables itself under reduced motion.
 */
export default function SmoothScroll() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const lenis = new Lenis({
            duration: 0.85,
            easing: (t) => 1 - Math.pow(1 - t, 3),
            smoothWheel: true,
            prevent: (node) => Boolean(node.closest("[data-lenis-prevent]")),
        });

        let frame = 0;
        const raf = (time: number) => {
            lenis.raf(time);
            frame = requestAnimationFrame(raf);
        };
        frame = requestAnimationFrame(raf);

        const onClick = (event: MouseEvent) => {
            const anchor = (event.target as HTMLElement | null)?.closest("a");
            if (!anchor) return;
            const href = anchor.getAttribute("href");
            if (!href || !href.includes("#")) return;

            const [path, hash] = href.split("#");
            if (path && path !== "/" && path !== window.location.pathname) return;

            const target = hash ? document.getElementById(hash) : null;
            if (hash && !target) return;

            event.preventDefault();
            const navOffset = window.innerWidth >= 768 ? -64 : -56;
            lenis.scrollTo(target ?? 0, { offset: navOffset });
            history.replaceState(null, "", hash ? `#${hash}` : window.location.pathname);
        };

        document.addEventListener("click", onClick);

        return () => {
            document.removeEventListener("click", onClick);
            cancelAnimationFrame(frame);
            lenis.destroy();
        };
    }, []);

    return null;
}
