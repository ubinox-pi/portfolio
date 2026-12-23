"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

interface Certificate {
    id: string;
    title: string;
    issuer: string;
    detail: string;
    date: string;
    kind: "course" | "exam";
    badge: string;
    image: string;
    skills: string[];
}

const certificates: Certificate[] = [
    {
        id: "webflux",
        title: "Spring WebFlux Masterclass: High-Performance Reactive APIs",
        issuer: "Udemy",
        detail: "Course completion · Instructor: Vinoth Selvaraj",
        date: "May 2026",
        kind: "course",
        badge: "Course certificate",
        image: "/Spring_WebFlux_Masterclass_High-Performance_Reactive_APIs_Ramjee.jpg",
        skills: ["Spring WebFlux", "Reactive Programming", "Project Reactor", "Netty", "SSE"],
    },
    {
        id: "reactive-java",
        title: "Mastering Java Reactive Programming [From Scratch]",
        issuer: "Udemy",
        detail: "Course completion · Instructor: Vinoth Selvaraj",
        date: "Jan 2026",
        kind: "course",
        badge: "Course certificate",
        image: "/Mastering_Java_Reactive_Programming_Ramjee.jpg",
        skills: ["Project Reactor", "Mono & Flux", "Backpressure", "Schedulers"],
    },
    {
        id: "prog-java",
        title: "Programming In Java",
        issuer: "NPTEL",
        detail: "Elite exam certificate · Ministry of Education, Govt. of India",
        date: "2025",
        kind: "exam",
        badge: "NPTEL Elite",
        image: "/Programming_In_Java_Ramjee.jpg",
        skills: ["Core Java", "Multithreading", "OOP", "Collections"],
    },
    {
        id: "dbms",
        title: "Database Management System",
        issuer: "NPTEL",
        detail: "Elite exam certificate · Ministry of Education, Govt. of India",
        date: "2025",
        kind: "exam",
        badge: "NPTEL Elite",
        image: "/Data_Base_Management_System_Ramjee.jpg",
        skills: ["Relational Model", "SQL", "Indexing", "ACID"],
    },
    {
        id: "cn",
        title: "Computer Networks and Internet Protocol",
        issuer: "NPTEL",
        detail: "Elite exam certificate · Ministry of Education, Govt. of India",
        date: "2025",
        kind: "exam",
        badge: "NPTEL Elite",
        image: "/Computer_Networks_and_Internet_Protocol_Ramjee.jpg",
        skills: ["TCP/IP", "OSI Model", "Routing", "Sockets"],
    },
];

const courseCerts = certificates.filter((c) => c.kind === "course");
const examCerts = certificates.filter((c) => c.kind === "exam");

export default function Certifications() {
    const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const dialogRef = useRef<HTMLDivElement | null>(null);
    const closeBtnRef = useRef<HTMLButtonElement | null>(null);
    const wasOpenRef = useRef(false);

    useEffect(() => {
        if (!selectedCert) {
            if (wasOpenRef.current) {
                wasOpenRef.current = false;
                requestAnimationFrame(() => triggerRef.current?.focus());
            }
            return;
        }

        wasOpenRef.current = true;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const focusFrame = requestAnimationFrame(() => closeBtnRef.current?.focus());

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                setSelectedCert(null);
                return;
            }
            if (event.key === "Tab" && dialogRef.current) {
                const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
                    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                );
                if (focusables.length === 0) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            cancelAnimationFrame(focusFrame);
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedCert]);

    const renderCard = (cert: Certificate) => (
        <button
            key={cert.id}
            type="button"
            onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setSelectedCert(cert);
            }}
            className="card-lift group flex h-full w-full flex-col overflow-hidden rounded-[12px] border border-line bg-surface-card text-left hover:border-line-strong"
        >
            {/* Clean image frame — full certificate visible, zero overlay badges */}
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-[#fafaf7]">
                <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 480px"
                    className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
            </div>

            {/* Metadata neatly inside card padding */}
            <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-xs font-medium text-foreground">
                        {cert.badge}
                    </span>
                    <span className="font-mono text-xs text-muted">
                        {cert.issuer} · {cert.date}
                    </span>
                </div>

                <h3 className="mt-3 text-base font-medium leading-[1.35] text-foreground group-hover:text-accent">
                    {cert.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{cert.detail}</p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {cert.skills.map((skill) => (
                        <span
                            key={skill}
                            className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </button>
    );

    return (
        <section id="certifications" className="bg-background px-5 py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    label="04 · Credentials"
                    title="Courses and exam certificates"
                    intro="Two Udemy course completion certificates covering reactive Java and Spring WebFlux, plus three NPTEL Elite exam certificates in Java, DBMS, and computer networks."
                />

                {/* Balanced 2 + 3 rows — zero orphan slot */}
                <div className="space-y-8">
                    <div>
                        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                            Udemy course completion (2)
                        </h3>
                        <div className="grid gap-5 md:grid-cols-2">
                            {courseCerts.map((cert, i) => (
                                <Reveal key={cert.id} delay={i * 0.05} className="h-full">
                                    {renderCard(cert)}
                                </Reveal>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                            NPTEL Elite exam certificates (3)
                        </h3>
                        <div className="grid gap-5 md:grid-cols-3">
                            {examCerts.map((cert, i) => (
                                <Reveal key={cert.id} delay={i * 0.05} className="h-full">
                                    {renderCard(cert)}
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Accessible Lightbox Modal */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        onClick={() => setSelectedCert(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 md:p-8"
                    >
                        <motion.div
                            ref={dialogRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="cert-modal-title"
                            initial={{ scale: 0.96, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.96, opacity: 0 }}
                            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[12px] border border-line-strong bg-surface-card text-foreground shadow-2xl"
                        >
                            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-6">
                                <div className="min-w-0">
                                    <p className="font-mono text-xs text-accent">
                                        {selectedCert.issuer} · {selectedCert.date}
                                    </p>
                                    <h3
                                        id="cert-modal-title"
                                        className="mt-0.5 text-lg font-medium text-foreground"
                                    >
                                        {selectedCert.title}
                                    </h3>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <a
                                        href={selectedCert.image}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Open full certificate image in new tab"
                                        title="Open full image"
                                        className="grid h-10 w-10 place-items-center rounded-[8px] border border-line-strong bg-background text-foreground transition-colors hover:border-accent hover:text-accent"
                                    >
                                        <ExternalLink size={16} />
                                    </a>
                                    <button
                                        ref={closeBtnRef}
                                        type="button"
                                        onClick={() => setSelectedCert(null)}
                                        aria-label="Close certificate preview"
                                        title="Close (Escape)"
                                        className="grid h-10 w-10 place-items-center rounded-[8px] border border-line-strong bg-background text-foreground transition-colors hover:border-accent hover:text-accent"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            </div>

                            <div data-lenis-prevent className="flex-1 overflow-auto bg-surface p-4">
                                <div className="relative mx-auto h-[58vh] max-h-[580px] w-full">
                                    <Image
                                        src={selectedCert.image}
                                        alt={selectedCert.title}
                                        fill
                                        className="object-contain"
                                        priority
                                    />
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3.5 text-sm text-muted md:px-6">
                                <span>{selectedCert.detail}</span>
                                <a
                                    href={selectedCert.image}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-step inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-foreground px-4 text-sm font-medium text-background hover:bg-accent"
                                >
                                    <span>Open full resolution</span>
                                    <ExternalLink size={13} aria-hidden="true" />
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
