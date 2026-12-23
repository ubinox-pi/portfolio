"use client";

import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

interface Project {
    title: string;
    category: string;
    description: string;
    tech: string[];
    github?: string;
    repoNote?: string;
    artifacts?: string[];
    featured?: boolean;
}

const projects: Project[] = [
    {
        title: "Neptune Bank",
        category: "Banking Microservices",
        description:
            "Modular banking system in Java 21 and Spring Boot organized as separate Gradle service projects — including auth, user, account, transaction, card, loan, employee, messaging, and WhatsApp automation modules — routed through a reactive Spring Cloud Gateway (WebFlux). Includes Spring Security / JWT setup, Spring Data JPA, Vaadin UI in banking_service, and Docker Compose config.",
        tech: ["Java 21", "Spring Boot 3.5", "Spring Cloud Gateway", "WebFlux", "Gradle", "Docker Compose"],
        github: "https://github.com/ubinox-pi/Banking-System",
        artifacts: ["README", "Docker Compose"],
        featured: true,
    },
    {
        title: "Convo",
        category: "Real-Time Chat & Signaling",
        description:
            "Chat and signaling backend in Java 25 and Spring Boot 4.0.1 using WebSocket/STOMP controllers, WebRTC signaling endpoints, PostgreSQL, Redis-backed sessions, Firebase Admin messaging, Resilience4j circuit breakers, and Actuator/Prometheus metrics. Includes compose.yaml for Postgres and Redis; the default branch root currently has no README.",
        tech: ["Java 25", "Spring Boot 4.0", "WebSocket", "PostgreSQL", "Redis", "Firebase Admin"],
        github: "https://github.com/ubinox-pi/Convo",
        artifacts: ["compose.yaml", "No README yet"],
        featured: true,
    },
    {
        title: "Lovable Clone",
        category: "Spring AI Sandbox Platform",
        description:
            "AI-assisted web development platform built with Java 25, Spring Boot 4.1, and Spring AI 2.0 for conversational app scaffolding via SSE streaming. Pairs Kubernetes (Fabric8) sandbox orchestration and a Node.js reverse proxy with MinIO S3 storage, Redis, and PostgreSQL with pgvector. Includes README, Docker Compose, and k8s manifests.",
        tech: ["Java 25", "Spring Boot 4.1", "Spring AI 2.0", "Kubernetes", "MinIO", "PostgreSQL"],
        github: "https://github.com/ubinox-pi/lovable",
        artifacts: ["README", "Docker Compose", "k8s"],
        featured: true,
    },
    {
        title: "ANONET",
        category: "P2P Encrypted File Transfer",
        description:
            "Source-available (non-commercial) Java 25 and JavaFX desktop application for encrypted peer-to-peer file transfer. Includes deterministic EC seed identities, LAN peer discovery, DHT username lookup, NAT detection with UDP hole punching, relay and onion-routing fallback primitives, plus a Next.js 16 site and Dockerfile.",
        tech: ["Java 25", "JavaFX", "P2P / DHT", "Cryptography", "Next.js 16", "Dockerfile"],
        github: "https://github.com/ubinox-pi/anonet",
        artifacts: ["README", "Dockerfile"],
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
        category: "Microservices Social Platform",
        description:
            "Learning and demo microservices platform with user, post, connections, notification, and uploader services alongside an API gateway and Eureka discovery server. Uses PostgreSQL for relational data, Neo4j for connection graphs, Apache Kafka with Zookeeper for async messaging, Docker Compose, and Kubernetes manifests.",
        tech: ["Java 21", "Spring Boot", "Apache Kafka", "Neo4j", "PostgreSQL", "Docker", "Kubernetes"],
        github: "https://github.com/ubinox-pi/linkdin-clone",
        artifacts: ["README", "Docker Compose", "k8s"],
    },
    {
        title: "Vertex",
        category: "Android App",
        description:
            "Android application (Java/Kotlin) with a C++ CMake native module, integrating Firebase Auth, Realtime Database, Storage, Crashlytics, and Messaging alongside Retrofit/OkHttp and OneSignal. The default branch root currently has no README or Docker configuration.",
        tech: ["Android SDK", "Java / Kotlin", "Firebase", "Retrofit", "Gradle"],
        github: "https://github.com/ubinox-pi/Vertex",
        artifacts: ["No README", "No Docker"],
    },
    {
        title: "Love Calculator App",
        category: "Android Hobby App",
        description:
            "Small Android app built with Java and Firebase Realtime Database that computes a playful percentage from ASCII sums of two names, shows random quote dialogs, and stores inputs in Firebase. Includes a README; no Docker configuration.",
        tech: ["Android SDK", "Java", "Firebase", "XML Layouts"],
        github: "https://github.com/ubinox-pi/Love-Calculator-App",
        artifacts: ["README", "No Docker"],
    },
];

export default function Projects() {
    return (
        <section id="projects" className="relative px-4 py-16 md:px-6 md:py-24">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    index="04"
                    label="Work"
                    title={[
                        "Selected systems",
                        <span key="l2" className="serif-italic text-muted">I&rsquo;ve built.</span>,
                    ]}
                    intro="Self-initiated backend, desktop, and mobile projects. README documentation and Docker or Kubernetes configs vary by repository and are noted on each entry."
                    aside={
                        <a
                            href="https://github.com/ubinox-pi"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline inline-flex items-center gap-1.5 font-mono text-xs text-accent"
                        >
                            Full GitHub <ArrowUpRight size={14} />
                        </a>
                    }
                />

                {/* Project list — editorial table style */}
                <div className="border-t border-line-strong">
                    {projects.map((project, i) => {
                        const rowContent = (
                            <>
                                {/* Index + Category */}
                                <div className="md:col-span-3">
                                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                                        {String(i + 1).padStart(2, "0")} — {project.category}
                                    </span>
                                    {project.artifacts && project.artifacts.length > 0 && (
                                        <div className="mt-2 flex flex-wrap gap-1.5">
                                            {project.artifacts.map((a) => (
                                                <span
                                                    key={a}
                                                    className="rounded-full border border-line-strong bg-surface/60 px-2.5 py-0.5 font-mono text-[11px] text-muted"
                                                >
                                                    {a}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    {project.repoNote && (
                                        <p className="mt-2 font-mono text-[11px] text-accent">
                                            {project.repoNote}
                                        </p>
                                    )}
                                </div>

                                {/* Title + Complete Description */}
                                <div className="md:col-span-6">
                                    <h3 className="flex items-center gap-3 text-xl font-medium text-foreground transition-colors duration-300 group-hover:text-accent md:text-2xl">
                                        {project.title}
                                        {project.featured && (
                                            <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                                                Featured
                                            </span>
                                        )}
                                        {project.github && (
                                            <ArrowUpRight
                                                size={18}
                                                className="ml-auto shrink-0 text-muted opacity-70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                                            />
                                        )}
                                    </h3>
                                    <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                                        {project.description}
                                    </p>
                                </div>

                                {/* Full Tech Stack Pills */}
                                <div className="flex flex-wrap gap-1.5 md:col-span-3 md:justify-end">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-foreground"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </>
                        );

                        return (
                            <Reveal key={project.title} delay={i * 0.05} y={16}>
                                {project.github ? (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group grid gap-4 border-b border-line py-6 transition-colors duration-500 hover:bg-surface/40 md:grid-cols-12 md:items-start md:gap-6 md:py-7"
                                    >
                                        {rowContent}
                                    </a>
                                ) : (
                                    <div className="grid gap-4 border-b border-line py-6 md:grid-cols-12 md:items-start md:gap-6 md:py-7">
                                        {rowContent}
                                    </div>
                                )}
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
