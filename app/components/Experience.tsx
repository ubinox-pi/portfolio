"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export default function Experience() {
    return (
        <section id="experience" className="relative px-4 py-16 md:px-6 md:py-24">
            <div className="mx-auto max-w-4xl">
                <SectionHeading
                    index="03"
                    label="Now"
                    title={[
                        "No corporate badge",
                        <span key="l2" className="serif-italic text-muted">yet — just steady work.</span>,
                    ]}
                    intro="A candid snapshot of where I am, the projects I have built independently, and my readiness to contribute to an engineering team."
                />

                {/* Status block */}
                <div className="space-y-6">
                    <Reveal>
                        <div className="rounded-2xl border border-line bg-surface/50 p-6 md:p-8">
                            <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                                </span>
                                Current phase
                            </div>

                            <h3 className="font-serif text-3xl text-foreground md:text-4xl">
                                Continuous Learning &amp; <span className="serif-italic text-accent">Building</span>
                            </h3>

                            <div className="mt-6 grid gap-6 text-base leading-relaxed text-muted md:grid-cols-2">
                                <p>
                                    I don&rsquo;t have a &ldquo;Previous Experience&rdquo; section because I haven&rsquo;t held a
                                    full-time engineering role yet. Instead, I have built a portfolio of self-initiated projects —
                                    modular Spring Boot services, a P2P file-transfer desktop app, and an AI sandbox runner — to
                                    practice backend architecture, networking, and container workflows end-to-end.
                                </p>
                                <p>
                                    I&rsquo;m <span className="text-foreground font-medium">actively seeking</span> an entry-level
                                    backend or software engineering role where I can learn from experienced teammates, adapt to a
                                    team codebase, and contribute carefully tested Java and Spring code.
                                </p>
                            </div>
                        </div>
                    </Reveal>

                    {/* Candid snapshot pills */}
                    <Reveal delay={0.1}>
                        <div className="grid gap-3 sm:grid-cols-3">
                            {[
                                { label: "Corporate history", value: "None yet", accent: false },
                                { label: "Portfolio scope", value: "Self-built systems", accent: true },
                                { label: "Current focus", value: "Active learning", accent: true },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface/40 px-5 py-4"
                                >
                                    <span className="text-sm text-muted">{item.label}</span>
                                    <span
                                        className={`shrink-0 rounded-full px-3 py-1 font-mono text-xs font-medium ${
                                            item.accent
                                                ? "border border-accent/30 bg-accent/10 text-accent"
                                                : "border border-line-strong bg-surface text-muted"
                                        }`}
                                    >
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Reveal>

                    {/* CTA */}
                    <Reveal delay={0.15}>
                        <div className="flex flex-col gap-4 rounded-xl border border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-[15px] text-foreground">Interested in working together?</p>
                                <p className="text-sm text-muted">Backend, distributed systems, Java &amp; Spring</p>
                            </div>
                            <Link
                                href="#contact"
                                className="group inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors duration-300 hover:bg-accent"
                            >
                                Let&rsquo;s talk
                                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
