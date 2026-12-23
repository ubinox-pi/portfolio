"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import SectionHeading from "./ui/SectionHeading";
import { EASE } from "./ui/Reveal";

interface TechItem {
    name: string;
    version: string;
    icon: string;
    description: string;
}

const categories: Record<string, TechItem[]> = {
    Languages: [
        {
            name: "Java",
            version: "21 / 25",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
            description: "Virtual threads, records, pattern matching",
        },
        {
            name: "C++",
            version: "20",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
            description: "Data structures & low-level memory",
        },
        {
            name: "Python",
            version: "3.12",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
            description: "Automation & scripting pipelines",
        },
    ],
    Frameworks: [
        {
            name: "Spring Boot",
            version: "3.4 / 4.x",
            icon: "/icons/spring.svg",
            description: "Microservices & REST APIs",
        },
        {
            name: "Spring WebFlux",
            version: "6.x",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original-wordmark.svg",
            description: "Non-blocking reactive Netty runtime",
        },
        {
            name: "Reactive Java",
            version: "Project Reactor",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-plain-wordmark.svg",
            description: "Mono, Flux, backpressure streams",
        },
        {
            name: "Spring Security",
            version: "6.x",
            icon: "/icons/spring.svg",
            description: "JWT, OAuth2, RBAC filter chains",
        },
        {
            name: "GraphQL",
            version: "Java Engine",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
            description: "Schema-driven flexible API querying",
        },
        {
            name: "Vaadin",
            version: "24",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vaadin/vaadin-original.svg",
            description: "Full-stack Java web UI in banking_service",
        },
        {
            name: "Hibernate / JPA",
            version: "6.x",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/hibernate/hibernate-original.svg",
            description: "ORM, 2nd-level caching, criteria queries",
        },
        {
            name: "Spring Cloud",
            version: "2024.x",
            icon: "/icons/spring.svg",
            description: "Gateway routing, Eureka & distributed config",
        },
        {
            name: "Spring AI",
            version: "2.0",
            icon: "/icons/spring.svg",
            description: "LLM orchestration & SSE streaming",
        },
    ],
    Mobile: [
        {
            name: "Android",
            version: "Modern SDK",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
            description: "Native mobile client development",
        },
    ],
    Databases: [
        {
            name: "PostgreSQL",
            version: "16 / 18",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
            description: "ACID transactions, indexing, pgvector",
        },
        {
            name: "Redis",
            version: "7.x",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
            description: "In-memory caching, sessions, pub/sub",
        },
        {
            name: "Firebase",
            version: "Admin / RTDB",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
            description: "Realtime database & cloud messaging",
        },
        {
            name: "MongoDB",
            version: "7.0",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
            description: "Document store & dynamic schemas",
        },
        {
            name: "MySQL",
            version: "8.0",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
            description: "Relational persistence & query tuning",
        },
        {
            name: "Neo4j",
            version: "5.x",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/neo4j/neo4j-original.svg",
            description: "Graph modeling & connection queries",
        },
        {
            name: "MinIO",
            version: "S3 Compatible",
            icon: "/icons/minio.svg",
            description: "Distributed object & project storage",
        },
    ],
    Security: [
        {
            name: "JWT",
            version: "RFC 7519",
            icon: "/icons/jwt.svg",
            description: "Stateless claims-based authentication",
        },
        {
            name: "OAuth2",
            version: "2.1",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oauth/oauth-original.svg",
            description: "Delegated authorization & SSO flows",
        },
        {
            name: "Spring Security",
            version: "6.x",
            icon: "/icons/spring.svg",
            description: "Method-level RBAC & security filter chains",
        },
    ],
    "Cloud & DevOps": [
        {
            name: "Docker",
            version: "26.x",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
            description: "Multi-stage builds & Docker Compose",
        },
        {
            name: "Kubernetes",
            version: "1.30",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
            description: "Pod orchestration, manifests & ingress",
        },
        {
            name: "Jenkins",
            version: "2.440",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg",
            description: "CI/CD build & test automation",
        },
        {
            name: "Google Cloud",
            version: "GCP",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
            description: "Cloud computing & managed clusters",
        },
        {
            name: "AWS",
            version: "Cloud",
            icon: "/icons/aws-light.svg",
            description: "EC2, S3, RDS cloud infrastructure",
        },
        {
            name: "Ubuntu",
            version: "22.04 LTS",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ubuntu/ubuntu-original.svg",
            description: "Linux server environment & systemd",
        },
    ],
    "Messaging & Tools": [
        {
            name: "Apache Kafka",
            version: "3.7",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg",
            description: "Event streaming, consumer groups, partitions",
        },
        {
            name: "RabbitMQ",
            version: "3.13",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rabbitmq/rabbitmq-original.svg",
            description: "AMQP message brokering & dead-lettering",
        },
        {
            name: "Git",
            version: "2.44",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
            description: "Branching workflows, interactive rebasing",
        },
        {
            name: "Maven",
            version: "3.9",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/maven/maven-original.svg",
            description: "Multi-module builds & dependency trees",
        },
        {
            name: "Gradle",
            version: "8.7",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gradle/gradle-original.svg",
            description: "Kotlin DSL & incremental caching",
        },
        {
            name: "JUnit 5",
            version: "5.10",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/junit/junit-original.svg",
            description: "Unit, mock & integration tests",
        },
        {
            name: "Postman",
            version: "11.x",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
            description: "API contract testing & collections",
        },
    ],
};

const catKeys = Object.keys(categories);

export default function TechStack() {
    const [activeTab, setActiveTab] = useState("Languages");
    const panelId = `stack-panel-${activeTab.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

    return (
        <section id="skills" className="bg-background px-5 py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    label="02 · Tech stack"
                    title="Tools used across my projects"
                    intro="Grouped by role: languages, frameworks and reactive libraries, mobile platform, databases, security, cloud/containers, and messaging/build tooling."
                />

                {/* Accessible click tabs */}
                <div
                    role="tablist"
                    aria-label="Technology categories"
                    className="mb-8 flex flex-wrap gap-2 border-b border-line pb-4"
                >
                    {catKeys.map((cat) => {
                        const isActive = activeTab === cat;
                        const tabId = `stack-tab-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                        return (
                            <button
                                key={cat}
                                id={tabId}
                                role="tab"
                                type="button"
                                aria-selected={isActive}
                                aria-controls={`stack-panel-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                onClick={() => setActiveTab(cat)}
                                className={`relative h-10 rounded-[8px] px-4 text-sm font-medium transition-colors ${
                                    isActive
                                        ? "text-background"
                                        : "text-muted hover:text-foreground"
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="stack-active-pill"
                                        className="absolute inset-0 rounded-[8px] bg-foreground"
                                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                    />
                                )}
                                <span className="relative z-10">{cat}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Cards Grid with smooth AnimatePresence tab swap */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        role="tabpanel"
                        id={panelId}
                        aria-labelledby={`stack-tab-${activeTab.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: EASE }}
                        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {categories[activeTab].map((skill, idx) => (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.28, delay: idx * 0.028, ease: EASE }}
                                className="card-lift group flex items-start gap-4 rounded-[12px] border border-line bg-surface-card p-5 hover:border-line-strong"
                            >
                                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[8px] border border-line bg-background p-1.5 transition-transform duration-200 group-hover:scale-105">
                                    <img
                                        src={skill.icon}
                                        alt={skill.name}
                                        width={28}
                                        height={28}
                                        className="max-h-7 max-w-7 object-contain"
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                        <h3 className="text-[15px] font-medium text-foreground transition-colors group-hover:text-accent">
                                            {skill.name}
                                        </h3>
                                        <span className="rounded-[6px] bg-surface px-2 py-0.5 font-mono text-xs text-muted">
                                            {skill.version}
                                        </span>
                                    </div>
                                    <p className="mt-1.5 text-sm leading-[1.55] text-body">
                                        {skill.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
