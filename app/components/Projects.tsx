"use client";

import { useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ArchitectureDiagram, { type DiagramId } from "./ui/ArchitectureDiagram";
import { Reveal } from "./ui/Reveal";

interface FeaturedProject {
    id: DiagramId;
    title: string;
    category: string;
    description: string;
    tech: string[];
    artifacts: string[];
    github: string;
}

interface IndexProject {
    title: string;
    category: string;
    description: string;
    tech: string[];
    artifacts?: string[];
    github?: string;
    repoNote?: string;
}

const featuredProjects: FeaturedProject[] = [
    {
        id: "neptune",
        title: "Neptune Bank",
        category: "Banking microservices",
        description:
            "Modular banking system in Java 21 and Spring Boot organized as separate Gradle service projects — auth, user, account, transaction, card, loan, employee, messaging, and WhatsApp automation modules — routed through a reactive Spring Cloud Gateway (WebFlux). Includes Spring Security / JWT setup, Spring Data JPA, Vaadin UI in banking_service, and Docker Compose config.",
        tech: ["Java 21", "Spring Boot 3.5", "Spring Cloud Gateway", "WebFlux", "Gradle", "PostgreSQL"],
        artifacts: ["README", "Docker Compose"],
        github: "https://github.com/ubinox-pi/Banking-System",
    },
    {
        id: "convo",
        title: "Convo",
        category: "Real-time chat & signaling",
        description:
            "Chat and signaling backend in Java 25 and Spring Boot 4.0.1 using WebSocket/STOMP controllers, WebRTC signaling endpoints, PostgreSQL, Redis-backed sessions, Firebase Admin messaging, Resilience4j circuit breakers, and Actuator/Prometheus metrics. Includes compose.yaml for Postgres and Redis; the default branch root currently has no README.",
        tech: ["Java 25", "Spring Boot 4.0", "WebSocket", "PostgreSQL", "Redis", "Firebase Admin"],
        artifacts: ["compose.yaml", "No README yet"],
        github: "https://github.com/ubinox-pi/Convo",
    },
    {
        id: "lovable",
        title: "Lovable Clone",
        category: "Spring AI sandbox platform",
        description:
            "AI-assisted web development platform built with Java 25, Spring Boot 4.1, and Spring AI 2.0 for conversational app scaffolding via SSE streaming. Pairs Kubernetes (Fabric8) sandbox orchestration and a Node.js reverse proxy with MinIO S3 storage, Redis, and PostgreSQL with pgvector. Includes README, Docker Compose, and k8s manifests.",
        tech: ["Java 25", "Spring Boot 4.1", "Spring AI 2.0", "Kubernetes", "MinIO", "PostgreSQL"],
        artifacts: ["README", "Docker Compose", "k8s"],
        github: "https://github.com/ubinox-pi/lovable",
    },
];

const otherProjects: IndexProject[] = [
    {
        title: "ANONET",
        category: "P2P encrypted file transfer",
        description:
            "Source-available (non-commercial) Java 25 and JavaFX desktop application for encrypted peer-to-peer file transfer. Includes deterministic EC seed identities, LAN peer discovery, DHT username lookup, NAT detection with UDP hole punching, relay and onion-routing fallback primitives, plus a Next.js 16 site and Dockerfile.",
        tech: ["Java 25", "JavaFX", "P2P / DHT", "Cryptography", "Next.js 16"],
        artifacts: ["README", "Dockerfile"],
        github: "https://github.com/ubinox-pi/anonet",
    },
    {
        title: "Airbnb Clone",
        category: "Booking REST API",
        description:
            "Property rental backend built with Spring Boot covering stateless JWT authentication, date-level inventory availability with dynamic pricing, Stripe webhook payment lifecycles, and host reporting. The previously linked GitHub repository (ubinox-pi/airbnb) currently returns HTTP 404 (private, renamed, or removed), so repository docs and Docker files could not be verified.",
        tech: ["Java 25", "Spring Boot 4", "Spring Security", "PostgreSQL", "Stripe API", "Docker"],
        repoNote: "GitHub link unavailable (404 / private)",
    },
    {
        title: "LinkedIn Clone",
        category: "Microservices social platform",
        description:
            "Learning and demo microservices platform with user, post, connections, notification, and uploader services alongside an API gateway and Eureka discovery server. Uses PostgreSQL for relational data, Neo4j for connection graphs, Apache Kafka with Zookeeper for async messaging, Docker Compose, and Kubernetes manifests.",
        tech: ["Java 21", "Spring Boot", "Apache Kafka", "Neo4j", "PostgreSQL", "Docker", "Kubernetes"],
        artifacts: ["README", "Docker Compose", "k8s"],
        github: "https://github.com/ubinox-pi/linkdin-clone",
    },
    {
        title: "Vertex",
        category: "Android app",
        description:
            "Android application (Java/Kotlin) with a C++ CMake native module, integrating Firebase Auth, Realtime Database, Storage, Crashlytics, and Messaging alongside Retrofit/OkHttp and OneSignal. The default branch root currently has no README or Docker configuration.",
        tech: ["Android SDK", "Java / Kotlin", "Firebase", "Retrofit", "Gradle"],
        artifacts: ["No README", "No Docker"],
        github: "https://github.com/ubinox-pi/Vertex",
    },
    {
        title: "Love Calculator App",
        category: "Android hobby app",
        description:
            "Small Android app built with Java and Firebase Realtime Database that computes a playful percentage from ASCII sums of two names, shows random quote dialogs, and stores inputs in Firebase. Includes a README; no Docker configuration.",
        tech: ["Android SDK", "Java", "Firebase", "XML Layouts"],
        artifacts: ["README", "No Docker"],
        github: "https://github.com/ubinox-pi/Love-Calculator-App",
    },
];

export default function Projects() {
    const [diagramsPaused, setDiagramsPaused] = useState(false);

    return (
        <section
            id="projects"
            data-tone="dark"
            className="bg-dark-bg px-5 py-16 text-dark-fg md:px-8 md:py-20"
        >
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    tone="dark"
                    label="01 · Selected work"
                    title="Systems built from scratch"
                    intro="Self-initiated backend, desktop, and mobile projects. README documentation and Docker or Kubernetes configs vary by repository and are marked on each entry."
                    aside={
                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setDiagramsPaused((p) => !p)}
                                aria-pressed={diagramsPaused}
                                className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-dark-line bg-dark-surface px-3.5 font-mono text-xs text-dark-fg transition-colors hover:border-dark-line-strong"
                            >
                                {diagramsPaused ? <Play size={13} /> : <Pause size={13} />}
                                <span>{diagramsPaused ? "Play flows" : "Pause flows"}</span>
                            </button>
                            <a
                                href="https://github.com/ubinox-pi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-draw inline-flex items-center gap-1.5 font-mono text-xs font-medium text-dark-accent"
                            >
                                <span>GitHub profile</span>
                                <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                        </div>
                    }
                />

                {/* Bento 1 + 2 Featured Systems */}
                <div className="grid gap-5 lg:grid-cols-12">
                    {/* Flagship Wide Card */}
                    {(() => {
                        const flagship = featuredProjects[0];
                        return (
                            <Reveal className="lg:col-span-12">
                            <article className="card-lift-dark grid gap-6 rounded-[12px] border border-dark-line bg-dark-surface p-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-7">
                                <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                                            <span className="text-dark-accent">Featured · 01</span>
                                            <span className="text-dark-muted">· {flagship.category}</span>
                                        </div>
                                        <h3 className="mt-2.5 text-2xl font-medium tracking-[-0.02em] text-dark-fg md:text-[1.75rem]">
                                            {flagship.title}
                                        </h3>
                                        <p className="mt-3 text-[15px] leading-[1.6] text-dark-muted">
                                            {flagship.description}
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex flex-wrap gap-1.5">
                                            {flagship.artifacts.map((a) => (
                                                <span
                                                    key={a}
                                                    className="rounded-full border border-dark-line-strong bg-dark-surface-2 px-2.5 py-0.5 font-mono text-xs text-dark-fg"
                                                >
                                                    {a}
                                                </span>
                                            ))}
                                            {flagship.tech.map((t) => (
                                                <span
                                                    key={t}
                                                    className="rounded-full border border-dark-line px-2.5 py-0.5 font-mono text-xs text-dark-muted"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                        <a
                                            href={flagship.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-step inline-flex h-10 items-center gap-2 rounded-[8px] bg-dark-fg px-4 text-sm font-medium text-dark-bg hover:bg-dark-accent hover:text-[#141311]"
                                        >
                                            <span>View source on GitHub</span>
                                            <ArrowUpRight size={15} aria-hidden="true" />
                                        </a>
                                    </div>
                                </div>

                                <div className="lg:col-span-7">
                                    <ArchitectureDiagram id={flagship.id} paused={diagramsPaused} />
                                </div>
                            </article>
                            </Reveal>
                        );
                    })()}

                    {/* Two Side-by-Side Featured Cards */}
                    {featuredProjects.slice(1).map((project, idx) => (
                        <Reveal key={project.id} delay={0.06 + idx * 0.06} className="lg:col-span-6">
                        <article
                            className="card-lift-dark flex h-full flex-col justify-between gap-5 rounded-[12px] border border-dark-line bg-dark-surface p-6"
                        >
                            <div>
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                                    <span>
                                        <span className="text-dark-accent">
                                            Featured · 0{idx + 2}
                                        </span>
                                        <span className="text-dark-muted"> · {project.category}</span>
                                    </span>
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.artifacts.map((a) => (
                                            <span
                                                key={a}
                                                className="rounded-full border border-dark-line-strong bg-dark-surface-2 px-2.5 py-0.5 font-mono text-xs text-dark-fg"
                                            >
                                                {a}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <ArchitectureDiagram
                                    id={project.id}
                                    paused={diagramsPaused}
                                    compact
                                />

                                <h3 className="mt-5 text-[1.375rem] font-medium tracking-[-0.02em] text-dark-fg">
                                    {project.title}
                                </h3>
                                <p className="mt-2.5 text-[15px] leading-[1.6] text-dark-muted">
                                    {project.description}
                                </p>
                            </div>

                            <div className="space-y-4 border-t border-dark-line pt-4">
                                <div className="flex flex-wrap gap-1.5">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-full border border-dark-line px-2.5 py-0.5 font-mono text-xs text-dark-muted"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-draw inline-flex items-center gap-1.5 font-mono text-xs font-medium text-dark-accent"
                                >
                                    <span>View source on GitHub</span>
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                </a>
                            </div>
                        </article>
                        </Reveal>
                    ))}
                </div>

                {/* Additional Projects — Ruled Index */}
                <div className="mt-12">
                    <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.1em] text-dark-muted">
                        More repositories
                    </h3>
                    <div className="divide-y divide-dark-line border-y border-dark-line">
                        {otherProjects.map((project, i) => (
                            <Reveal key={project.title} delay={i * 0.035} y={14}>
                            <div
                                className="grid gap-4 py-6 md:grid-cols-12 md:items-start md:gap-6"
                            >
                                <div className="md:col-span-3">
                                    <p className="font-mono text-xs text-dark-muted">
                                        0{i + 4} · {project.category}
                                    </p>
                                    {project.artifacts && (
                                        <div className="mt-2 flex flex-wrap gap-1.5">
                                            {project.artifacts.map((a) => (
                                                <span
                                                    key={a}
                                                    className="rounded-full border border-dark-line-strong bg-dark-surface px-2.5 py-0.5 font-mono text-xs text-dark-fg"
                                                >
                                                    {a}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    {project.repoNote && (
                                        <p className="mt-2 font-mono text-xs text-dark-accent">
                                            {project.repoNote}
                                        </p>
                                    )}
                                </div>

                                <div className="md:col-span-6">
                                    <h4 className="text-xl font-medium text-dark-fg">
                                        {project.github ? (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 transition-colors hover:text-dark-accent"
                                            >
                                                <span>{project.title}</span>
                                                <ArrowUpRight size={17} aria-hidden="true" />
                                            </a>
                                        ) : (
                                            <span>{project.title}</span>
                                        )}
                                    </h4>
                                    <p className="mt-2 text-[15px] leading-[1.6] text-dark-muted">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-1.5 md:col-span-3 md:justify-end">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-full border border-dark-line px-2.5 py-0.5 font-mono text-xs text-dark-muted"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
