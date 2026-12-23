import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

interface BlogPost {
    slug: string;
    title: string;
    description: string;
    date: string;
    readTime: string;
    category: string;
}

const blogPosts: BlogPost[] = [
    {
        slug: "mono-flux-reactive-java",
        title: "Mastering Mono & Flux in Reactive Java",
        description:
            "Guide to reactive programming with Project Reactor: Publisher-Subscriber patterns, backpressure mechanisms, and practical Mono and Flux pipelines.",
        date: "Feb 16, 2026",
        readTime: "18 min read",
        category: "Reactive Systems",
    },
    {
        slug: "git-github-guide",
        title: "Git & GitHub Mastery",
        description:
            "Guide to version control covering Git commands, branching workflows, merge vs rebase, atomic commits, and pull request reviews.",
        date: "Dec 15, 2025",
        readTime: "20 min read",
        category: "DevOps",
    },
    {
        slug: "maven-gradle-guide",
        title: "Java Build Mastery: Maven & Gradle",
        description:
            "Reference on Java build tools covering dependency management, plugin lifecycles, commands, and multi-module project configuration.",
        date: "Dec 10, 2025",
        readTime: "25 min read",
        category: "Build Tools",
    },
    {
        slug: "docker-commands",
        title: "Docker Commands Cheat Sheet",
        description:
            "Reference for Docker containers, images, volumes, networks, and Docker Compose commands used in local backend development.",
        date: "Dec 5, 2025",
        readTime: "10 min read",
        category: "Containers",
    },
    {
        slug: "intellij-shortcuts",
        title: "5 IntelliJ Shortcuts Every Java Dev Should Know",
        description:
            "Keyboard shortcuts for navigation, refactoring, debugging, and code generation in IntelliJ IDEA.",
        date: "Nov 28, 2025",
        readTime: "5 min read",
        category: "Tooling",
    },
    {
        slug: "spring-boot-rest-api",
        title: "Building REST APIs with Spring Boot",
        description:
            "Walkthrough of Spring Boot REST API fundamentals: controller design, service layers, validation annotations, exception handling, and DTO mapping.",
        date: "Nov 12, 2025",
        readTime: "12 min read",
        category: "REST APIs",
    },
];

export default function Blog() {
    return (
        <section id="blog" className="bg-surface px-5 py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    label="05 · Writing"
                    title="Technical guides and notes"
                    intro="Seven published articles on reactive Java, Git, Maven/Gradle, Docker, IntelliJ IDEA, and Spring Boot."
                    aside={
                        <Link
                            href="/blog"
                            className="link-draw inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent"
                        >
                            <span>Browse all 7 articles</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                    }
                />

                {/* Balanced 2-col editorial card grid */}
                <div className="grid gap-4 md:grid-cols-2">
                    {blogPosts.map((post, i) => (
                        <Reveal key={post.slug} delay={(i % 2) * 0.05} y={16} className="h-full">
                        <Link
                            href={`/blog/${post.slug}`}
                            className="card-lift group flex h-full flex-col justify-between rounded-[12px] border border-line bg-surface-card p-6 hover:border-line-strong"
                        >
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
                                    <span className="rounded-full bg-surface px-2.5 py-0.5 text-foreground">
                                        {post.category}
                                    </span>
                                    <span>
                                        {post.date} · {post.readTime}
                                    </span>
                                </div>
                                <h3 className="mt-4 text-xl font-medium tracking-[-0.015em] text-foreground transition-colors group-hover:text-accent">
                                    {post.title}
                                </h3>
                                <p className="mt-2 text-[15px] leading-[1.6] text-body">
                                    {post.description}
                                </p>
                            </div>

                            <div className="mt-5 flex items-center gap-1.5 font-mono text-xs font-medium text-foreground group-hover:text-accent">
                                <span>Read article</span>
                                <ArrowRight
                                    size={14}
                                    aria-hidden="true"
                                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                                />
                            </div>
                        </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
