"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { EASE, Reveal } from "./ui/Reveal";

const contactItems = [
    { label: "Primary email", value: "ramjeeprasad.dev@gmail.com", kind: "email" as const },
    { label: "Business email", value: "ramjeeprasad@zohomail.in", kind: "email" as const },
    { label: "Direct phone", value: "+91 9801112671", kind: "phone" as const },
    { label: "Secondary phone", value: "+91 8227865178", kind: "phone" as const },
];

const indexLinks = [
    { label: "Home", href: "/" },
    { label: "Work", href: "/#projects" },
    { label: "Stack", href: "/#skills" },
    { label: "About", href: "/#about" },
    { label: "Credentials", href: "/#certifications" },
    { label: "Writing", href: "/#blog" },
];

const guideLinks = [
    { label: "Résumé", href: "/resume" },
    { label: "Mono & Flux in Java", href: "/blog/mono-flux-reactive-java" },
    { label: "Git & GitHub Mastery", href: "/blog/git-github-guide" },
    { label: "Maven & Gradle", href: "/blog/maven-gradle-guide" },
    { label: "Docker Cheat Sheet", href: "/blog/docker-commands" },
    { label: "Spring Boot REST APIs", href: "/blog/spring-boot-rest-api" },
];

const socialLinks = [
    { label: "GitHub", href: "https://github.com/ubinox-pi", Icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ramjee-prasad-6b26b4349", Icon: Linkedin },
    { label: "X (Twitter)", href: "https://x.com/ramjee__prasad" },
    { label: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/profile/ramjeeprasad" },
    { label: "Discord", href: "https://discord.com/users/ramjeeprasad" },
];

export default function Footer() {
    const [copiedValue, setCopiedValue] = useState<string | null>(null);

    const handleCopy = async (text: string) => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                const ta = document.createElement("textarea");
                ta.value = text;
                ta.style.position = "fixed";
                ta.style.left = "-999999px";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                ta.remove();
            }
            setCopiedValue(text);
            setTimeout(() => setCopiedValue((prev) => (prev === text ? null : prev)), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <footer
            id="contact"
            data-tone="dark"
            className="bg-dark-bg px-5 pb-12 pt-16 text-dark-fg md:px-8 md:pt-20"
        >
            <div className="mx-auto max-w-6xl">
                {/* Closing Contact Section */}
                <Reveal className="grid gap-10 border-b border-dark-line pb-14 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-5">
                        <p className="font-mono text-xs font-medium text-dark-accent">
                            06 · Contact
                        </p>
                        <h2 className="mt-2.5 text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] text-dark-fg sm:text-[2.5rem] md:text-[2.75rem]">
                            Open to backend intern and junior roles
                        </h2>
                        <p className="mt-4 max-w-[48ch] text-base leading-[1.6] text-dark-muted">
                            Reach out by email or phone regarding Java, Spring Boot, distributed backend roles,
                            or feedback on any repository.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href="mailto:ramjeeprasad.dev@gmail.com"
                                className="btn-step inline-flex h-11 items-center gap-2 rounded-[8px] bg-dark-fg px-5 text-[15px] font-medium text-dark-bg hover:bg-dark-accent hover:text-[#141311]"
                            >
                                <Send size={15} aria-hidden="true" />
                                <span>Send an email</span>
                            </a>
                            <Link
                                href="/resume"
                                className="btn-step inline-flex h-11 items-center gap-2 rounded-[8px] border border-dark-line-strong px-5 text-[15px] font-medium text-dark-fg hover:border-dark-fg"
                            >
                                <span>Open résumé</span>
                                <ArrowUpRight size={15} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                        {contactItems.map((item) => {
                            const isCopied = copiedValue === item.value;
                            const Icon = item.kind === "email" ? Mail : Phone;
                            const fullSpan = item.kind === "email";
                            return (
                                <button
                                    key={item.value}
                                    type="button"
                                    onClick={() => handleCopy(item.value)}
                                    aria-label={`Copy ${item.label}: ${item.value}`}
                                    className={`card-lift-dark flex items-center justify-between gap-3 rounded-[10px] border border-dark-line bg-dark-surface px-4 py-4 text-left hover:border-dark-line-strong ${
                                        fullSpan ? "sm:col-span-2" : ""
                                    }`}
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] border border-dark-line bg-dark-surface-2 text-dark-accent">
                                            <Icon size={16} aria-hidden="true" />
                                        </span>
                                        <div className="min-w-0">
                                            <span className="block font-mono text-xs text-dark-muted">
                                                {item.label}
                                            </span>
                                            <span className="block break-all font-mono text-sm text-dark-fg sm:break-normal">
                                                {item.value}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="shrink-0 text-dark-muted">
                                        <AnimatePresence mode="wait" initial={false}>
                                            {isCopied ? (
                                                <motion.span
                                                    key="check"
                                                    initial={{ scale: 0.6, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    exit={{ scale: 0.6, opacity: 0 }}
                                                    transition={{ duration: 0.16, ease: EASE }}
                                                    className="inline-flex"
                                                >
                                                    <Check size={16} className="text-emerald-400" aria-hidden="true" />
                                                </motion.span>
                                            ) : (
                                                <motion.span
                                                    key="copy"
                                                    initial={{ scale: 0.85, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    exit={{ scale: 0.85, opacity: 0 }}
                                                    transition={{ duration: 0.14, ease: EASE }}
                                                    className="inline-flex"
                                                >
                                                    <Copy size={16} aria-hidden="true" />
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </span>
                                </button>
                            );
                        })}

                        <div
                            role="status"
                            aria-live="polite"
                            className="sm:col-span-2 flex min-h-5 items-center justify-between font-mono text-xs text-dark-muted"
                        >
                            <span className="inline-flex items-center gap-1.5">
                                <MapPin size={13} className="text-dark-accent" aria-hidden="true" />
                                <span>Jamshedpur, India · IST (UTC+5:30)</span>
                            </span>
                            <AnimatePresence>
                                {copiedValue && (
                                    <motion.span
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -4 }}
                                        transition={{ duration: 0.18, ease: EASE }}
                                        className="text-emerald-400"
                                    >
                                        Copied {copiedValue}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </Reveal>

                {/* Footer Directory */}
                <div className="grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
                    <div>
                        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-dark-muted">
                            Index
                        </h3>
                        <ul className="space-y-2">
                            {indexLinks.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="link-draw text-sm text-dark-fg hover:text-dark-accent">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-dark-muted">
                            Guides
                        </h3>
                        <ul className="space-y-2">
                            {guideLinks.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="link-draw text-sm text-dark-fg hover:text-dark-accent">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-dark-muted">
                            Profiles
                        </h3>
                        <ul className="space-y-2">
                            {socialLinks.map((s) => (
                                <li key={s.href}>
                                    <a
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="link-draw inline-flex items-center gap-2 text-sm text-dark-fg hover:text-dark-accent"
                                    >
                                        {s.Icon && <s.Icon size={14} aria-hidden="true" />}
                                        <span>{s.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-dark-muted">
                            About this site
                        </h3>
                        <p className="text-sm leading-[1.6] text-dark-muted">
                            Built with Next.js 16, React 19, Tailwind CSS v4, and TypeScript. Typeset in Onest
                            and JetBrains Mono.
                        </p>
                    </div>
                </div>

                {/* Legal row */}
                <div className="flex flex-col items-start justify-between gap-3 border-t border-dark-line pt-6 font-mono text-xs text-dark-muted sm:flex-row sm:items-center">
                    <p>© {new Date().getFullYear()} Ramjee Prasad. All rights reserved.</p>
                    <p>Product logos and names belong to their respective owners.</p>
                </div>
            </div>
        </footer>
    );
}
