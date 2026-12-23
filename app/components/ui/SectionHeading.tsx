"use client";

import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
    label: string;
    title: ReactNode;
    intro?: ReactNode;
    aside?: ReactNode;
    tone?: "light" | "dark";
}

export default function SectionHeading({
    label,
    title,
    intro,
    aside,
    tone = "light",
}: SectionHeadingProps) {
    const isDark = tone === "dark";

    return (
        <header className="mb-10 md:mb-12">
            <Reveal y={14}>
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <p
                            className={`font-mono text-xs font-medium tracking-[0.04em] ${
                                isDark ? "text-dark-accent" : "text-accent"
                            }`}
                        >
                            {label}
                        </p>
                        <h2
                            className={`mt-2.5 text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[2.5rem] md:text-[2.75rem] ${
                                isDark ? "text-dark-fg" : "text-foreground"
                            }`}
                        >
                            {title}
                        </h2>
                        {intro && (
                            <p
                                className={`mt-3.5 text-base leading-[1.6] ${
                                    isDark ? "text-dark-muted" : "text-muted"
                                }`}
                            >
                                {intro}
                            </p>
                        )}
                    </div>
                    {aside && <div className="shrink-0">{aside}</div>}
                </div>
            </Reveal>
        </header>
    );
}
