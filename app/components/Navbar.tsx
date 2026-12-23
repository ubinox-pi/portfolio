"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { EASE } from "./ui/Reveal";

const navItems = [
    { name: "Work", id: "projects" },
    { name: "Stack", id: "skills" },
    { name: "About", id: "about" },
    { name: "Credentials", id: "certifications" },
    { name: "Writing", id: "blog" },
    { name: "Contact", id: "contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState<string>("");
    const toggleRef = useRef<HTMLButtonElement>(null);
    const wasOpenRef = useRef(false);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: "-42% 0px -50% 0px" }
        );
        navItems.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isOpen) {
            if (wasOpenRef.current) {
                wasOpenRef.current = false;
                requestAnimationFrame(() => toggleRef.current?.focus());
            }
            return;
        }

        wasOpenRef.current = true;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                setIsOpen(false);
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [isOpen]);

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background">
                <nav
                    className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:h-16 md:px-8"
                    aria-label="Primary"
                >
                    {/* Monogram & Wordmark */}
                    <Link
                        href="/"
                        className="group flex shrink-0 items-center gap-2.5"
                        aria-label="Ramjee Prasad — home"
                    >
                        <span className="grid h-8 w-8 place-items-center rounded-[6px] bg-foreground font-mono text-xs font-medium text-background transition-colors duration-150 group-hover:bg-accent">
                            rp
                        </span>
                        <span className="text-[15px] font-medium tracking-[-0.015em] text-foreground">
                            Ramjee Prasad
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <ul className="hidden items-center gap-1 lg:flex">
                        {navItems.map((item) => {
                            const isActive = active === item.id;
                            return (
                                <li key={item.id}>
                                    <a
                                        href={`/#${item.id}`}
                                        aria-current={isActive ? "location" : undefined}
                                        className={`link-draw inline-flex items-center px-3 py-2 text-sm font-medium transition-colors ${
                                            isActive
                                                ? "text-foreground underline decoration-accent decoration-2 underline-offset-8"
                                                : "text-muted hover:text-foreground"
                                        }`}
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <Link
                            href="/resume"
                            className="btn-step inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-foreground px-4 text-sm font-medium text-background hover:bg-accent"
                        >
                            <span>Résumé</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>

                        <button
                            ref={toggleRef}
                            type="button"
                            onClick={() => setIsOpen((v) => !v)}
                            className="grid h-11 w-11 place-items-center rounded-[8px] border border-line-strong bg-surface-card text-foreground lg:hidden"
                            aria-label={isOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isOpen}
                            aria-controls="mobile-nav-sheet"
                        >
                            {isOpen ? <X size={19} /> : <Menu size={19} />}
                        </button>
                    </div>
                </nav>

                {/* Subtle scroll progress hairline */}
                <motion.div
                    style={{ scaleX }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent/85"
                />
            </header>

            {/* Mobile full-screen menu sheet */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-nav-sheet"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Mobile navigation"
                        data-lenis-prevent
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.24, ease: EASE }}
                        className="fixed inset-x-0 bottom-0 top-14 z-40 flex flex-col justify-between bg-background px-5 pb-8 pt-6 lg:hidden"
                    >
                        <ul className="divide-y divide-line border-y border-line">
                            {navItems.map((item, i) => (
                                <motion.li
                                    key={item.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.28, delay: 0.04 + i * 0.035, ease: EASE }}
                                >
                                    <a
                                        href={`/#${item.id}`}
                                        onClick={() => setIsOpen(false)}
                                        className="flex h-14 items-center justify-between text-lg font-medium text-foreground transition-colors hover:text-accent"
                                    >
                                        <span>{item.name}</span>
                                        <span className="font-mono text-xs text-muted">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                    </a>
                                </motion.li>
                            ))}
                        </ul>

                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.22, ease: EASE }}
                            className="space-y-4"
                        >
                            <Link
                                href="/resume"
                                onClick={() => setIsOpen(false)}
                                className="btn-step flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-foreground text-base font-medium text-background hover:bg-accent"
                            >
                                Open résumé
                                <ArrowUpRight size={16} aria-hidden="true" />
                            </Link>
                            <p className="text-center font-mono text-xs text-muted">
                                Jamshedpur, India · Java &amp; Spring Backend
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
