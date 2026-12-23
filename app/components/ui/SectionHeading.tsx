"use client";

import type { ReactNode } from "react";
import { MaskLine, Reveal } from "./Reveal";

interface SectionHeadingProps {
    index: string;
    label: string;
    title: ReactNode[];
    intro?: ReactNode;
    aside?: ReactNode;
}

/**
 * Editorial section header:
 *   (01) ABOUT ───────────────────────
 *   Big serif title, line by line
 */
export default function SectionHeading({ index, label, title, intro, aside }: SectionHeadingProps) {
    return (
        <header className="mb-10 md:mb-12">
            <Reveal y={12}>
                <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    <span className="text-accent">({index})</span>
                    <span>{label}</span>
                    <span className="h-px flex-1 bg-line" />
                </div>
            </Reveal>

            <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <h2 className="font-serif text-[2.6rem] leading-[1.02] tracking-[-0.01em] text-foreground sm:text-5xl md:text-6xl">
                    {title.map((line, i) => (
                        <MaskLine key={i} delay={i * 0.08}>
                            {line}
                        </MaskLine>
                    ))}
                </h2>
                {aside && <Reveal delay={0.2} className="shrink-0">{aside}</Reveal>}
            </div>

            {intro && (
                <Reveal delay={0.15}>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-[17px]">{intro}</p>
                </Reveal>
            )}
        </header>
    );
}
