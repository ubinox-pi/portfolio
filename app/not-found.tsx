import Link from "next/link";
import { BookOpen, Home, Terminal } from "lucide-react";

const suggestions = [
    { label: "Résumé", href: "/resume" },
    { label: "Mono & Flux Guide", href: "/blog/mono-flux-reactive-java" },
    { label: "Git & GitHub Guide", href: "/blog/git-github-guide" },
    { label: "Docker Commands", href: "/blog/docker-commands" },
    { label: "Maven & Gradle Guide", href: "/blog/maven-gradle-guide" },
    { label: "Spring Boot Annotations", href: "/blog/spring-boot-annotations" },
    { label: "IntelliJ Shortcuts", href: "/blog/intellij-shortcuts" },
    { label: "Building REST APIs", href: "/blog/spring-boot-rest-api" },
];

export default function NotFound() {
    return (
        <main className="min-h-screen bg-background px-5 py-16 flex items-center justify-center">
            <div className="w-full max-w-xl rounded-[12px] border border-line bg-surface-card p-8 md:p-10">
                <p className="font-mono text-xs font-medium text-accent">HTTP 404</p>
                <h1 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-foreground md:text-4xl">
                    Page not found
                </h1>
                <p className="mt-3 text-base leading-[1.6] text-body">
                    The route you requested does not exist or has been moved. Go back home or pick a guide below.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                        href="/"
                        className="btn-step inline-flex h-11 items-center gap-2 rounded-[8px] bg-foreground px-5 text-sm font-medium text-background hover:bg-accent"
                    >
                        <Home size={16} aria-hidden="true" />
                        <span>Go home</span>
                    </Link>
                    <Link
                        href="/blog"
                        className="btn-step inline-flex h-11 items-center gap-2 rounded-[8px] border border-line-strong bg-background px-5 text-sm font-medium text-foreground hover:border-foreground"
                    >
                        <BookOpen size={16} aria-hidden="true" />
                        <span>Browse blog</span>
                    </Link>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                    <p className="mb-3 font-mono text-xs text-muted">Available pages</p>
                    <div className="flex flex-wrap gap-2">
                        {suggestions.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="inline-flex items-center gap-1.5 rounded-[8px] border border-line bg-background px-3 py-1.5 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
                            >
                                <Terminal size={13} aria-hidden="true" />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
