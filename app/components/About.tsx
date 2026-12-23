import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const focus = [
    {
        title: "Reactive & async APIs",
        body: "Spring WebFlux, Netty event loops, and Project Reactor pipelines that handle backpressure explicitly.",
    },
    {
        title: "Modular backend services",
        body: "API gateway routing, service discovery, JWT/RBAC security, and Kafka event streams between separate modules.",
    },
    {
        title: "Data & persistence",
        body: "Relational schemas in PostgreSQL, sessions and caching in Redis, and graph relationships in Neo4j.",
    },
];

const education = [
    {
        years: "2023 — 2027",
        title: "B.Tech, Computer Science & Engineering",
        place: "Silicon Institute of Technology, Sambalpur · BPUT",
        note: "CGPA 7.51 / 10.0 · expected",
        current: true,
    },
    {
        years: "2021 — 2023",
        title: "Higher Secondary (XII), Science",
        place: "Jamshedpur Co-operative College · JAC Board",
        note: "",
    },
    {
        years: "2009 — 2021",
        title: "Secondary School (X)",
        place: "Gayatri Shiksha Niketan High School · CBSE",
        note: "",
    },
];

export default function About() {
    return (
        <section id="about" className="bg-surface px-5 py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    label="03 · About & status"
                    title="Background, focus, and education"
                />

                <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Left: Bio + Focus + Education */}
                    <Reveal className="space-y-10 lg:col-span-7">
                        <div className="space-y-4 text-base leading-[1.65] text-body">
                            <p className="text-[1.2rem] font-medium leading-[1.42] tracking-[-0.015em] text-foreground md:text-[1.35rem]">
                                I&rsquo;m a Computer Science undergraduate based in Jamshedpur, focused on the services,
                                message queues, and databases behind web applications.
                            </p>
                            <p>
                                Most of my projects use Java and Spring: modular Spring Boot backends, WebFlux APIs,
                                Apache Kafka messaging, and Docker Compose environments. Outside of web APIs, I also
                                build networking software such as ANONET, a JavaFX peer-to-peer file-transfer app with
                                encrypted channels, DHT lookup, and relay fallback.
                            </p>
                        </div>

                        {/* Focus areas */}
                        <div className="grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
                            {focus.map((item) => (
                                <div key={item.title}>
                                    <h3 className="text-[15px] font-medium text-foreground">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-[1.58] text-body">{item.body}</p>
                                </div>
                            ))}
                        </div>

                        {/* Education table */}
                        <div>
                            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                                Education
                            </h3>
                            <div className="divide-y divide-line border-y border-line">
                                {education.map((e) => (
                                    <div
                                        key={e.title}
                                        className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                                    >
                                        <span className="font-mono text-xs tabular-nums text-muted sm:col-span-3">
                                            {e.years}
                                        </span>
                                        <div className="sm:col-span-6">
                                            <div className="flex flex-wrap items-center gap-2 text-[15px] font-medium text-foreground">
                                                <span>{e.title}</span>
                                                {e.current && (
                                                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-medium text-accent">
                                                        Current
                                                    </span>
                                                )}
                                            </div>
                                            <p className="mt-0.5 text-sm text-muted">{e.place}</p>
                                        </div>
                                        <span className="font-mono text-xs text-foreground sm:col-span-3 sm:text-right">
                                            {e.note}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                    {/* Right: Natural portrait + Current Status (#experience) */}
                    <Reveal delay={0.08} className="space-y-5 lg:col-span-5">
                        {/* Clean portrait frame — zero text overlays or captions */}
                        <div className="overflow-hidden rounded-[12px] border border-line bg-surface-card p-2">
                            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[8px] bg-surface">
                                <Image
                                    src="/ramjee_passport.png"
                                    alt="Ramjee Prasad"
                                    fill
                                    sizes="(max-width: 1024px) 92vw, 440px"
                                    className="object-cover object-top"
                                />
                            </div>
                        </div>

                        {/* Current status (#experience anchor preserved) */}
                        <div
                            id="experience"
                            className="rounded-[12px] border border-line bg-surface-card p-6"
                        >
                            <p className="font-mono text-xs font-medium text-accent">
                                Experience &amp; current status
                            </p>
                            <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-foreground">
                                Seeking an entry-level backend role
                            </h3>
                            <p className="mt-2.5 text-sm leading-[1.6] text-body">
                                I have not held a full-time corporate engineering role yet. My experience comes from
                                self-initiated projects covering modular Spring Boot services, real-time messaging,
                                Kubernetes sandboxes, and P2P networking.
                            </p>

                            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
                                <div>
                                    <dt className="font-mono text-xs text-muted">Corporate history</dt>
                                    <dd className="mt-0.5 text-sm font-medium text-foreground">None yet</dd>
                                </div>
                                <div>
                                    <dt className="font-mono text-xs text-muted">Portfolio scope</dt>
                                    <dd className="mt-0.5 text-sm font-medium text-foreground">Self-built systems</dd>
                                </div>
                            </dl>

                            <Link
                                href="#contact"
                                className="btn-step mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-foreground px-4 text-sm font-medium text-background hover:bg-accent"
                            >
                                <span>Get in touch</span>
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
