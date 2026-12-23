"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Pause, Play } from "lucide-react";
import ArchitectureDiagram, { type DiagramId } from "./ui/ArchitectureDiagram";
import { EASE, MaskLine } from "./ui/Reveal";

interface WorkbenchTab {
    id: DiagramId;
    label: string;
    stack: string;
    repoUrl: string;
    repoLabel: string;
    status: string;
    note: string;
}

const workbenchTabs: WorkbenchTab[] = [
    {
        id: "neptune",
        label: "Neptune Bank",
        stack: "Java 21 · Spring Boot 3.5 · Gradle",
        repoUrl: "https://github.com/ubinox-pi/Banking-System",
        repoLabel: "ubinox-pi/Banking-System",
        status: "README · Docker Compose",
        note: "Reactive Spring Cloud Gateway routing separate auth, account, transaction, card, loan, and messaging modules.",
    },
    {
        id: "lovable",
        label: "Lovable Clone",
        stack: "Java 25 · Spring Boot 4.1 · Spring AI 2.0",
        repoUrl: "https://github.com/ubinox-pi/lovable",
        repoLabel: "ubinox-pi/lovable",
        status: "README · Docker Compose · k8s",
        note: "SSE agentic streaming paired with Fabric8 Kubernetes sandbox orchestration, MinIO sync, Redis, and pgvector.",
    },
    {
        id: "convo",
        label: "Convo",
        stack: "Java 25 · Spring Boot 4.0.1 · Maven",
        repoUrl: "https://github.com/ubinox-pi/Convo",
        repoLabel: "ubinox-pi/Convo",
        status: "compose.yaml · No README yet",
        note: "WebSocket/STOMP chat and WebRTC signaling backend with PostgreSQL 18, Redis sessions, and Firebase Admin push.",
    },
];

export default function Hero() {
    const [activeId, setActiveId] = useState<DiagramId>("neptune");
    const [paused, setPaused] = useState(false);

    const active = workbenchTabs.find((t) => t.id === activeId) ?? workbenchTabs[0];

    return (
        <section className="relative bg-background px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
            <div className="mx-auto max-w-6xl">
                <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
                    {/* Left column: plain-spoken copy */}
                    <div className="lg:col-span-5 lg:pt-4">
                        <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-3.5 py-1.5 font-mono text-xs text-muted">
                            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                            <span>Open to backend roles · Jamshedpur, IN</span>
                        </div>

                        <h1 className="mt-6 text-[2.5rem] font-medium leading-[1.04] tracking-[-0.04em] text-foreground sm:text-[3.25rem] lg:text-[3.5rem]">
                            <MaskLine animateOnMount delay={0.04}>Java &amp; Spring Boot</MaskLine>
                            <MaskLine animateOnMount delay={0.12}>backend engineering.</MaskLine>
                        </h1>

                        <p className="hero-enter hero-enter-2 mt-5 max-w-[46ch] text-base leading-[1.6] text-body md:text-[17px]">
                            I&rsquo;m Ramjee Prasad, a Computer Science undergraduate building modular Spring Boot services,
                            non-blocking WebFlux APIs, Kafka event flows, and containerized local stacks.
                        </p>

                        {/* Max two actions */}
                        <div className="hero-enter hero-enter-3 mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href="#projects"
                                className="btn-step inline-flex h-11 items-center gap-2 rounded-[8px] bg-foreground px-5 text-[15px] font-medium text-background hover:bg-accent"
                            >
                                <span>View projects</span>
                                <ArrowDownRight size={16} aria-hidden="true" />
                            </a>
                            <Link
                                href="/resume"
                                className="btn-step inline-flex h-11 items-center gap-2 rounded-[8px] border border-line-strong bg-surface-card px-5 text-[15px] font-medium text-foreground hover:border-foreground"
                            >
                                <span>Open résumé</span>
                                <ArrowUpRight size={15} aria-hidden="true" />
                            </Link>
                        </div>

                        {/* One factual metadata strip */}
                        <dl className="hero-enter hero-enter-3 mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-3 lg:grid-cols-2">
                            <div>
                                <dt className="font-mono text-xs text-muted">Degree</dt>
                                <dd className="mt-1 text-sm font-medium text-foreground">
                                    B.Tech CSE · 2023–2027
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-xs text-muted">CGPA</dt>
                                <dd className="mt-1 font-mono text-sm font-medium text-foreground">
                                    7.51 / 10.0
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-xs text-muted">Certificates</dt>
                                <dd className="mt-1 text-sm font-medium text-foreground">
                                    2 Udemy · 3 NPTEL Elite
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-xs text-muted">Profiles</dt>
                                <dd className="mt-1 flex items-center gap-3 text-sm font-medium text-foreground">
                                    <a
                                        href="https://github.com/ubinox-pi"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 hover:text-accent"
                                        aria-label="GitHub profile"
                                    >
                                        <Github size={15} aria-hidden="true" />
                                        <span>GitHub</span>
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/ramjee-prasad-6b26b4349"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 hover:text-accent"
                                        aria-label="LinkedIn profile"
                                    >
                                        <Linkedin size={15} aria-hidden="true" />
                                        <span>LinkedIn</span>
                                    </a>
                                </dd>
                            </div>
                        </dl>
                    </div>

                    {/* Right column: Dark Architecture Workbench */}
                    <div
                        data-tone="dark"
                        className="hero-enter hero-enter-2 overflow-hidden rounded-[12px] border border-dark-line bg-dark-bg text-dark-fg lg:col-span-7"
                    >
                        {/* Window Header + Tabs */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-line bg-dark-surface px-4 py-3">
                            <div
                                role="tablist"
                                aria-label="Featured system architectures"
                                className="flex flex-wrap items-center gap-1"
                            >
                                {workbenchTabs.map((tab) => {
                                    const isActive = tab.id === activeId;
                                    return (
                                        <button
                                            key={tab.id}
                                            role="tab"
                                            type="button"
                                            id={`wb-tab-${tab.id}`}
                                            aria-selected={isActive}
                                            aria-controls={`wb-panel-${tab.id}`}
                                            onClick={() => setActiveId(tab.id)}
                                            className={`relative rounded-[6px] px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                                                isActive
                                                    ? "text-dark-fg"
                                                    : "text-dark-muted hover:text-dark-fg"
                                            }`}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="hero-wb-tab"
                                                    className="absolute inset-0 rounded-[6px] bg-dark-surface-2 ring-1 ring-inset ring-dark-line-strong"
                                                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                                />
                                            )}
                                            <span className="relative z-10">{tab.label}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            <button
                                type="button"
                                onClick={() => setPaused((p) => !p)}
                                aria-label={paused ? "Play diagram flow" : "Pause diagram flow"}
                                aria-pressed={paused}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-dark-line bg-dark-surface-2 text-dark-muted transition-colors hover:border-dark-line-strong hover:text-dark-fg"
                            >
                                {paused ? <Play size={13} /> : <Pause size={13} />}
                            </button>
                        </div>

                        {/* Diagram Stage with smooth tab transition */}
                        <div className="p-4 md:p-5">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={active.id}
                                    role="tabpanel"
                                    id={`wb-panel-${active.id}`}
                                    aria-labelledby={`wb-tab-${active.id}`}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.24, ease: EASE }}
                                >
                                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                                        <span className="text-dark-muted">{active.stack}</span>
                                        <span className="rounded-full border border-dark-line bg-dark-surface px-2.5 py-0.5 text-dark-fg">
                                            {active.status}
                                        </span>
                                    </div>

                                    <ArchitectureDiagram id={active.id} paused={paused} />

                                    <div className="mt-4 flex flex-col gap-3 border-t border-dark-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="max-w-[52ch] text-sm leading-[1.55] text-dark-muted">
                                            {active.note}
                                        </p>
                                        <a
                                            href={active.repoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="link-draw inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-dark-accent"
                                        >
                                            <span>View source</span>
                                            <ArrowUpRight size={13} aria-hidden="true" />
                                        </a>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
