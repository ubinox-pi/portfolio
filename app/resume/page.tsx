"use client";

import { useState, useRef, useEffect } from "react";
import { Download, Mail, Phone, MapPin, Linkedin, Github, X, Code, Printer } from "lucide-react";
import Link from "next/link";

export default function ResumePage() {
    const showPrintButton = false;
    const [showInstructions, setShowInstructions] = useState(false);
    const resumeRef = useRef<HTMLDivElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);
    const printTriggerRef = useRef<HTMLButtonElement>(null);
    const closeModalBtnRef = useRef<HTMLButtonElement>(null);
    const modalWasOpenRef = useRef(false);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, []);

    // Lock body scroll, handle Escape, and manage focus for Print Settings modal
    useEffect(() => {
        if (!showInstructions) {
            if (modalWasOpenRef.current) {
                modalWasOpenRef.current = false;
                requestAnimationFrame(() => printTriggerRef.current?.focus());
            }
            return;
        }

        modalWasOpenRef.current = true;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const frame = requestAnimationFrame(() => closeModalBtnRef.current?.focus());

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                setShowInstructions(false);
                return;
            }
            if (event.key === "Tab" && modalRef.current) {
                const focusables = modalRef.current.querySelectorAll<HTMLElement>(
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

        document.addEventListener("keydown", onKeyDown);
        return () => {
            cancelAnimationFrame(frame);
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [showInstructions]);

    const handleDownload = () => {
        setShowInstructions(true);
    };

    const startPrint = () => {
        setShowInstructions(false);
        setTimeout(() => window.print(), 100);
    };

    return (
        <main className="min-h-screen bg-[#0a0a0a] py-6 px-3 sm:px-4 md:py-8 md:px-8 print:bg-white print:p-0">
            {/* Non-overlapping Top Bar (Back Link + Actions) */}
            <div className="max-w-4xl mx-auto mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
                <Link
                    href="/"
                    className="w-fit text-accent hover:text-accent-hover transition-colors text-sm font-mono"
                >
                    ← Back to Portfolio
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                    {showPrintButton && (
                        <button
                            ref={printTriggerRef}
                            type="button"
                            onClick={handleDownload}
                            className="flex items-center gap-2 px-4 py-2 bg-accent text-black font-bold rounded-full shadow-lg hover:bg-accent-hover transition-all duration-300 text-xs sm:text-sm"
                        >
                            <Printer size={15} />
                            Print
                        </button>
                    )}
                    <a
                        href="https://www.dropbox.com/scl/fi/zkvt1977qmyh6wc550vhc/resume.pdf?rlkey=x2r2dgknzez5df1e7tjs3elou&st=flzya03d&dl=1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-green-700 text-white font-bold rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 text-xs sm:text-sm"
                    >
                        <Download size={15} />
                        Download PDF
                    </a>
                    <a
                        href="/latex/resume.tex"
                        download="resume.tex"
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white font-bold rounded-full shadow-lg hover:bg-zinc-700 transition-all duration-300 text-xs sm:text-sm border border-zinc-600"
                    >
                        <Code size={15} />
                        LaTeX Code
                    </a>
                </div>
            </div>

            {/* Resume Container */}
            <div
                ref={resumeRef}
                className="max-w-4xl mx-auto bg-white text-gray-900 shadow-2xl rounded-lg overflow-hidden print:rounded-none print:shadow-none print:max-w-none"
                id="resume-content"
            >
                {/* Header */}
                <header className="bg-gradient-to-r from-gray-900 to-gray-800 text-white px-5 md:px-8 py-6 md:py-9 print:py-8">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-1 md:mb-2">
                        RAMJEE PRASAD
                    </h1>
                    <p className="text-base md:text-xl text-gray-200 font-medium mb-4 md:mb-6">
                        Backend Developer | Java & Spring Boot
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-wrap gap-2.5 md:gap-x-6 md:gap-y-2 text-sm text-gray-200">
                        <a href="mailto:ramjeeprasad.dev@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors min-w-0">
                            <Mail size={14} className="flex-shrink-0" />
                            <span className="break-all sm:break-normal">ramjeeprasad.dev@gmail.com</span>
                        </a>
                        <a href="tel:+919801112671" className="flex items-center gap-2 hover:text-white transition-colors">
                            <Phone size={14} className="flex-shrink-0" />
                            <span>+91 9801112671</span>
                        </a>
                        <span className="flex items-center gap-2">
                            <MapPin size={14} className="flex-shrink-0" />
                            <span>Jamshedpur</span>
                        </span>
                        <a href="https://github.com/ubinox-pi" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                            <Github size={14} className="flex-shrink-0" />
                            <span>github.com/ubinox-pi</span>
                        </a>
                        <a href="https://www.linkedin.com/in/ramjee-prasad-6b26b4349" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors sm:col-span-2 md:col-span-1">
                            <Linkedin size={14} className="flex-shrink-0" />
                            <span>linkedin.com/in/ramjeeprasad</span>
                        </a>
                    </div>
                </header>

                <div className="px-5 md:px-8 py-6 md:py-8 space-y-6 md:space-y-8">

                    {/* Professional Summary */}
                    <section>
                        <h2 className="text-base md:text-lg font-bold text-gray-900 border-b-2 border-gray-900 pb-1 mb-3 md:mb-4 uppercase tracking-wide">
                            Professional Summary
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-sm">
                            Results-driven Backend Developer specializing in Java 21 and Spring Boot 3.x, with a strong foundation in designing scalable microservices architectures. Skilled in developing reactive APIs using Spring WebFlux and implementing secure, role-based systems with Spring Security and JWT. Demonstrated ability to independently architect multi-module backend systems with 10+ services, containerized deployments using Docker Compose, and real-time communication systems using WebSocket and WebRTC. Strong communicator with a self-driven approach to distributed systems, clean architecture, and emerging backend technologies.
                        </p>
                    </section>

                    {/* Technical Skills */}
                    <section>
                        <h2 className="text-base md:text-lg font-bold text-gray-900 border-b-2 border-gray-900 pb-1 mb-3 md:mb-4 uppercase tracking-wide">
                            Technical Skills
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 text-sm">
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Programming Languages</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    Java (21), Python, C++
                                </p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Frameworks</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    Spring Boot 3.x, Spring WebFlux, Spring Security, Spring Data JPA, Hibernate
                                </p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Databases & Caching</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    PostgreSQL, MySQL, MongoDB, Redis
                                </p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">API & Messaging</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    RESTful APIs, GraphQL, Apache Kafka, RabbitMQ
                                </p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">DevOps & Tools</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    Docker, Git, Jenkins, Maven, Gradle, Postman
                                </p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Testing & Cloud</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    JUnit 5, Mockito, AWS (EC2, S3), Google Cloud (GCP)
                                </p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Operating Systems</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    Linux (Ubuntu, Red Hat), Windows
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Projects */}
                    <section>
                        <h2 className="text-base md:text-lg font-bold text-gray-900 border-b-2 border-gray-900 pb-1 mb-3 md:mb-4 uppercase tracking-wide">
                            Projects
                        </h2>

                        <div className="space-y-3 md:space-y-4">
                            {/* Project 1 */}
                            <div>
                                <div className="flex flex-wrap items-baseline justify-between gap-1 md:gap-2 mb-1">
                                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                                        Neptune Bank — Microservices Banking System{' '}
                                        <a href="https://github.com/ubinox-pi/Banking-System" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-normal text-xs">[GitHub]</a>
                                    </h3>
                                    <span className="text-xs text-gray-600">Java 21, Spring Boot 3.5, Spring Cloud Gateway, Docker Compose</span>
                                </div>
                                <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-1">
                                    <li>Architected a full-scale modular banking system with 10+ independently deployable microservices including auth, user, account, transaction, card, loan, OTP, and employee services</li>
                                    <li>Built a reactive API Gateway using Spring WebFlux and Spring Cloud Gateway for non-blocking request routing and resilience</li>
                                    <li>Secured all microservices using Spring Security with JWT-based authentication and role-based access control (RBAC)</li>
                                    <li>Designed database layer using Spring Data JPA with PostgreSQL, handling transactional operations across service boundaries</li>
                                    <li>Orchestrated multi-service development and deployment using Docker Compose; deployed frontend on Vercel</li>
                                    <li>Integrated WhatsApp automation module for real-time notification delivery to end users</li>
                                </ul>
                            </div>

                            {/* Project 2 */}
                            <div>
                                <div className="flex flex-wrap items-baseline justify-between gap-1 md:gap-2 mb-1">
                                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                                        Convo — Real-Time Chat & Communication Backend{' '}
                                        <a href="https://github.com/ubinox-pi/Convo" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-normal text-xs">[GitHub]</a>
                                    </h3>
                                    <span className="text-xs text-gray-600">Spring Boot, WebSocket, STOMP, WebRTC, Firebase</span>
                                </div>
                                <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-1">
                                    <li>Built a real-time chat and user presence backend using Spring Boot with WebSocket and STOMP protocol for persistent bidirectional communication</li>
                                    <li>Implemented WebRTC signaling server for peer-to-peer audio and video calling with low-latency media streaming</li>
                                    <li>Integrated Firebase for cloud storage of media files and push notifications for offline message delivery</li>
                                    <li>Engineered client disconnection detection and configurable heartbeat mechanisms to maintain reliable connection state</li>
                                    <li>Designed hybrid media transfer pattern supporting HTTP multipart uploads and STOMP messaging for real-time text</li>
                                </ul>
                            </div>

                            {/* Project 3 */}
                            <div>
                                <div className="flex flex-wrap items-baseline justify-between gap-1 md:gap-2 mb-1">
                                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                                        Lovable Clone — AI Full-Stack App Builder & Live Sandbox{' '}
                                        <a href="https://github.com/ubinox-pi/lovable" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-normal text-xs">[GitHub]</a>
                                    </h3>
                                    <span className="text-xs text-gray-600">Java 25, Spring Boot 4.1, Spring AI 2.0, Kubernetes, MinIO</span>
                                </div>
                                <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-1">
                                    <li>Engineered a distributed AI-powered web development platform enabling users to build full-stack React applications through natural language conversations using Spring AI agentic streaming with SSE</li>
                                    <li>Designed Kubernetes sandbox orchestration with pre-warmed runner pod pools, dynamic pod claiming, and bidirectional MinIO file sync via sidecar containers for instant live previews</li>
                                    <li>Built a Node.js wildcard reverse proxy with Redis-backed route resolution and WebSocket passthrough for Vite HMR</li>
                                    <li>Implemented multi-tenant RBAC with Spring Security method-level authorization, Redis-distributed sessions, and fine-grained project permissions (OWNER, EDITOR, VIEWER)</li>
                                    <li>Integrated Razorpay subscription billing with webhook-driven lifecycle management, daily token usage quotas, and plan-based project limits</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Education */}
                    <section>
                        <h2 className="text-base md:text-lg font-bold text-gray-900 border-b-2 border-gray-900 pb-1 mb-3 md:mb-4 uppercase tracking-wide">
                            Education
                        </h2>
                        <div className="space-y-2 md:space-y-3">
                            <div className="flex flex-col md:flex-row md:flex-wrap justify-between items-start md:items-baseline gap-1 md:gap-2">
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">Bachelor of Technology (B.Tech) in Computer Science</h3>
                                    <p className="text-gray-700 text-sm">Silicon Institute of Technology, Sambalpur &mdash; CGPA: 7.51 / 10.0</p>
                                    <p className="text-gray-600 text-xs sm:text-sm">Relevant Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks</p>
                                </div>
                                <span className="text-gray-600 text-sm font-medium">2023 – 2027 (Expected)</span>
                            </div>
                            <div className="flex flex-col md:flex-row md:flex-wrap justify-between items-start md:items-baseline gap-1 md:gap-2">
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">Higher Secondary (XII)</h3>
                                    <p className="text-gray-700 text-sm">Jamshedpur Co-operative College (JAC Board)</p>
                                </div>
                                <span className="text-gray-600 text-sm font-medium">2021 – 2023</span>
                            </div>
                            <div className="flex flex-col md:flex-row md:flex-wrap justify-between items-start md:items-baseline gap-1 md:gap-2">
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">Secondary (X)</h3>
                                    <p className="text-gray-700 text-sm">Gayatri Shiksha Niketan High School (CBSE)</p>
                                </div>
                                <span className="text-gray-600 text-sm font-medium">2021</span>
                            </div>
                        </div>
                    </section>

                    {/* Certifications */}
                    <section>
                        <h2 className="text-base md:text-lg font-bold text-gray-900 border-b-2 border-gray-900 pb-1 mb-3 md:mb-4 uppercase tracking-wide">
                            Certifications
                        </h2>
                        <ul className="list-disc list-inside text-gray-700 text-sm space-y-1.5 ml-1">
                            <li>
                                <strong>Spring WebFlux Masterclass: High-Performance Reactive APIs</strong>{' '}
                                <a href="/Spring_WebFlux_Masterclass_High-Performance_Reactive_APIs_Ramjee.jpg" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-normal text-xs">[View Certificate]</a>
                                {' '}— Udemy (Vinoth Selvaraj) <span className="text-gray-500 ml-1">May 2026</span>
                            </li>
                            <li>
                                <strong>Mastering Java Reactive Programming [From Scratch]</strong>{' '}
                                <a href="/Mastering_Java_Reactive_Programming_Ramjee.jpg" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-normal text-xs">[View Certificate]</a>
                                {' '}— Udemy (Vinoth Selvaraj) <span className="text-gray-500 ml-1">Jan 2026</span>
                            </li>
                            <li>
                                <strong>Programming In Java</strong>{' '}
                                <a href="/Programming_In_Java_Ramjee.jpg" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-normal text-xs">[View Certificate]</a>
                                {' '}— NPTEL (Elite Certification) <span className="text-gray-500 ml-1">2025</span>
                            </li>
                            <li>
                                <strong>Database Management System</strong>{' '}
                                <a href="/Data_Base_Management_System_Ramjee.jpg" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-normal text-xs">[View Certificate]</a>
                                {' '}— NPTEL (Elite Certification) <span className="text-gray-500 ml-1">2025</span>
                            </li>
                            <li>
                                <strong>Computer Networks and Internet Protocol</strong>{' '}
                                <a href="/Computer_Networks_and_Internet_Protocol_Ramjee.jpg" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-normal text-xs">[View Certificate]</a>
                                {' '}— NPTEL (Elite Certification) <span className="text-gray-500 ml-1">2025</span>
                            </li>
                        </ul>
                    </section>

                    {/* Additional */}
                    <section>
                        <h2 className="text-base md:text-lg font-bold text-gray-900 border-b-2 border-gray-900 pb-1 mb-3 md:mb-4 uppercase tracking-wide">
                            Additional Information
                        </h2>
                        <div className="text-gray-700 text-sm space-y-1">
                            <p><strong>Networking:</strong> TCP/IP, HTTP/HTTPS, REST, WebSockets, Wireshark, nmap, DNS</p>
                            <p><strong>Languages:</strong> English, Hindi (Native)</p>
                            <p><strong>Interests:</strong> System Design, Open Source</p>
                        </div>
                    </section>

                </div>
            </div>

            {/* Instructions Modal */}
            {showInstructions && (
                <div
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4 print:hidden"
                    onClick={() => setShowInstructions(false)}
                >
                    <div
                        ref={modalRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="print-guide-title"
                        onClick={(e) => e.stopPropagation()}
                        className="bg-zinc-900 rounded-2xl max-w-lg w-full p-6 border border-white/10 relative"
                    >
                        <button
                            ref={closeModalBtnRef}
                            type="button"
                            onClick={() => setShowInstructions(false)}
                            className="absolute top-4 right-4 text-gray-300 hover:text-white"
                            title="Close (Escape)"
                            aria-label="Close print settings guide"
                        >
                            <X size={20} />
                        </button>

                        <h3 id="print-guide-title" className="text-xl font-bold text-white mb-2">PDF Settings Guide</h3>
                        <p className="text-xs text-accent mb-4">For best results, use a desktop browser</p>

                        <div className="space-y-3 text-sm text-gray-200">
                            <p className="text-gray-300">Configure these in &quot;More settings&quot;:</p>

                            <div className="bg-black/40 rounded-lg p-4 space-y-2 font-mono text-xs">
                                <div className="flex justify-between">
                                    <span className="text-gray-300">Destination:</span>
                                    <span className="text-accent">Save as PDF</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-300">Paper Size:</span>
                                    <span className="text-accent">Tabloid</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-300">Pages per sheet:</span>
                                    <span className="text-accent">1</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-300">Margins:</span>
                                    <span className="text-accent">Minimum</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-300">Scale:</span>
                                    <span className="text-accent">Default</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-300">Headers & Footers:</span>
                                    <span className="text-red-300">☐ Unchecked</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-300">Background Graphics:</span>
                                    <span className="text-red-300">☐ Unchecked</span>
                                </div>
                            </div>

                            <p className="text-gray-300 text-xs">
                                These settings are in &quot;More settings&quot; section of print dialog.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={startPrint}
                            className="mt-6 w-full py-3 bg-accent text-black font-bold rounded-lg hover:bg-accent-hover transition-colors"
                        >
                            Open Print Dialog
                        </button>
                    </div>
                </div>
            )}

            {/* Print Styles */}
            <style jsx global>{`
                @media print {
                    @page {
                        margin: 0;
                        size: letter;
                    }
                    html, body, main {
                        background: white !important;
                        margin: 0 !important;
                        padding: 0 !important;
                    }
                    .print\\:hidden {
                        display: none !important;
                    }
                    #resume-content {
                        box-shadow: none !important;
                        margin: 0 !important;
                        max-width: none !important;
                    }
                    header {
                        background: #1f2937 !important;
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                }
            `}</style>
        </main>
    );
}
