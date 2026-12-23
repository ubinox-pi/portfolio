"use client";

export type DiagramId = "neptune" | "convo" | "lovable";

interface ArchitectureDiagramProps {
    id: DiagramId;
    paused?: boolean;
    compact?: boolean;
}

const NODE_COLORS = {
    gateway: "#f97316",
    service: "#38bdf8",
    data: "#34d399",
    queue: "#eab308",
} as const;

function Box({
    x,
    y,
    w,
    h,
    title,
    sub,
    dot,
    strong = false,
}: {
    x: number;
    y: number;
    w: number;
    h: number;
    title: string;
    sub?: string;
    dot: string;
    strong?: boolean;
}) {
    return (
        <g>
            <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx={8}
                fill={strong ? "#26231f" : "#1d1b18"}
                stroke={strong ? "rgba(249,115,22,0.55)" : "rgba(244,241,234,0.16)"}
                strokeWidth={1}
            />
            <circle cx={x + 14} cy={y + (sub ? 18 : h / 2)} r={3.5} fill={dot} />
            <text
                x={x + 24}
                y={y + (sub ? 22 : h / 2 + 4)}
                fill="#f4f1ea"
                fontSize={12}
                fontWeight={500}
                fontFamily="var(--font-jetbrains), monospace"
            >
                {title}
            </text>
            {sub && (
                <text
                    x={x + 14}
                    y={y + 39}
                    fill="#b5afa4"
                    fontSize={10.5}
                    fontFamily="var(--font-jetbrains), monospace"
                >
                    {sub}
                </text>
            )}
        </g>
    );
}

function Edge({
    d,
    color,
    delay = "",
}: {
    d: string;
    color: string;
    delay?: "" | "flow-pulse-delay-1" | "flow-pulse-delay-2";
}) {
    return (
        <>
            <path d={d} fill="none" stroke="rgba(244,241,234,0.16)" strokeWidth={1.25} />
            <path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                pathLength={100}
                className={`flow-pulse ${delay}`}
            />
        </>
    );
}

export default function ArchitectureDiagram({
    id,
    paused = false,
    compact = false,
}: ArchitectureDiagramProps) {
    return (
        <div
            className={`diagram-grid relative w-full overflow-hidden rounded-[10px] border border-dark-line bg-[#100f0d] ${
                paused ? "flow-paused" : ""
            } ${compact ? "p-2" : "p-3 md:p-4"}`}
        >
            {id === "neptune" && (
                <svg
                    viewBox="0 0 656 280"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Neptune Bank modular topology: Client connects to Spring Cloud Gateway (WebFlux), which routes to auth and user services, account/transaction/card/loan modules, and employee/messaging/WhatsApp modules, backed by PostgreSQL and Docker Compose."
                >
                    {/* Edges */}
                    <Edge d="M 118 140 L 150 140" color={NODE_COLORS.gateway} />
                    <Edge d="M 304 118 C 330 118, 330 48, 356 48" color={NODE_COLORS.service} />
                    <Edge d="M 304 134 C 330 134, 330 110, 356 110" color={NODE_COLORS.service} delay="flow-pulse-delay-1" />
                    <Edge d="M 304 146 C 330 146, 330 172, 356 172" color={NODE_COLORS.service} delay="flow-pulse-delay-2" />
                    <Edge d="M 304 162 C 330 162, 330 234, 356 234" color={NODE_COLORS.queue} delay="flow-pulse-delay-1" />
                    <Edge d="M 514 48 C 534 48, 534 96, 550 96" color={NODE_COLORS.data} delay="flow-pulse-delay-2" />
                    <Edge d="M 514 110 L 550 110" color={NODE_COLORS.data} />
                    <Edge d="M 514 172 C 534 172, 534 124, 550 124" color={NODE_COLORS.data} delay="flow-pulse-delay-1" />
                    <Edge d="M 514 234 L 550 234" color={NODE_COLORS.queue} delay="flow-pulse-delay-2" />

                    {/* Column 1: Client */}
                    <Box x={14} y={114} w={104} h={52} title="Client" sub="HTTP / JWT" dot="#f4f1ea" />

                    {/* Column 2: Gateway */}
                    <Box
                        x={150}
                        y={104}
                        w={154}
                        h={72}
                        title="API Gateway"
                        sub="WebFlux · Security"
                        dot={NODE_COLORS.gateway}
                        strong
                    />
                    <text
                        x={164}
                        y={162}
                        fill="#b5afa4"
                        fontSize={10}
                        fontFamily="var(--font-jetbrains), monospace"
                    >
                        Neptune Bank
                    </text>

                    {/* Column 3: Gradle Service Modules */}
                    <Box x={356} y={24} w={158} h={48} title="auth / user" sub="RBAC · accounts" dot={NODE_COLORS.service} />
                    <Box x={356} y={86} w={158} h={48} title="account / txn" sub="card · loan" dot={NODE_COLORS.service} />
                    <Box x={356} y={148} w={158} h={48} title="banking_service" sub="Vaadin UI · core" dot={NODE_COLORS.service} />
                    <Box x={356} y={210} w={158} h={48} title="messaging" sub="WhatsApp module" dot={NODE_COLORS.queue} />

                    {/* Column 4: Data / Runtime */}
                    <Box x={550} y={82} w={92} h={56} title="DB" sub="JPA · SQL" dot={NODE_COLORS.data} />
                    <Box x={550} y={210} w={92} h={48} title="Notify" sub="alerts" dot={NODE_COLORS.queue} />
                </svg>
            )}

            {id === "convo" && (
                <svg
                    viewBox="0 0 656 280"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Convo backend topology: Clients connect over HTTP and WebSocket/STOMP to the Spring Boot 4.0.1 backend (Java 25), connecting to PostgreSQL, Redis sessions, Firebase Admin push, and Actuator/Prometheus metrics."
                >
                    <Edge d="M 134 106 L 182 128" color={NODE_COLORS.gateway} />
                    <Edge d="M 134 176 L 182 154" color={NODE_COLORS.service} delay="flow-pulse-delay-1" />
                    <Edge d="M 398 114 C 424 114, 424 48, 456 48" color={NODE_COLORS.data} />
                    <Edge d="M 398 132 C 424 132, 424 110, 456 110" color={NODE_COLORS.data} delay="flow-pulse-delay-1" />
                    <Edge d="M 398 150 C 424 150, 424 172, 456 172" color={NODE_COLORS.queue} delay="flow-pulse-delay-2" />
                    <Edge d="M 398 168 C 424 168, 424 234, 456 234" color={NODE_COLORS.service} delay="flow-pulse-delay-1" />

                    <Box x={14} y={80} w={120} h={52} title="WS / STOMP" sub="Chat & signal" dot={NODE_COLORS.gateway} />
                    <Box x={14} y={150} w={120} h={52} title="REST API" sub="Auth · Stories" dot={NODE_COLORS.service} />

                    <Box
                        x={182}
                        y={96}
                        w={216}
                        h={88}
                        title="ConvoBackend"
                        sub="Java 25 · Boot 4.0.1"
                        dot={NODE_COLORS.gateway}
                        strong
                    />
                    <text
                        x={196}
                        y={156}
                        fill="#b5afa4"
                        fontSize={10}
                        fontFamily="var(--font-jetbrains), monospace"
                    >
                        WebRTC signaling · Rate limit
                    </text>
                    <text
                        x={196}
                        y={171}
                        fill="#b5afa4"
                        fontSize={10}
                        fontFamily="var(--font-jetbrains), monospace"
                    >
                        Resilience4j · Outbox events
                    </text>

                    <Box x={456} y={24} w={184} h={48} title="PostgreSQL 18" sub="JPA · compose.yaml" dot={NODE_COLORS.data} />
                    <Box x={456} y={86} w={184} h={48} title="Redis" sub="Sessions · cache" dot={NODE_COLORS.data} />
                    <Box x={456} y={148} w={184} h={48} title="Firebase Admin" sub="Push notifications" dot={NODE_COLORS.queue} />
                    <Box x={456} y={210} w={184} h={48} title="Observability" sub="Actuator · Prometheus" dot={NODE_COLORS.service} />
                </svg>
            )}

            {id === "lovable" && (
                <svg
                    viewBox="0 0 640 280"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Lovable Clone topology: Browser connects to the Spring Boot 4.1 / Spring AI 2.0 backend over SSE and to the Node.js reverse proxy for live previews; backend orchestrates Kubernetes Fabric8 sandboxes with MinIO S3, Redis, and PostgreSQL with pgvector."
                >
                    <Edge d="M 122 108 L 166 108" color={NODE_COLORS.gateway} />
                    <Edge d="M 122 146 C 144 146, 144 218, 166 218" color={NODE_COLORS.service} delay="flow-pulse-delay-1" />
                    <Edge d="M 358 88 C 392 88, 392 48, 424 48" color={NODE_COLORS.data} delay="flow-pulse-delay-1" />
                    <Edge d="M 358 108 L 424 108" color={NODE_COLORS.data} delay="flow-pulse-delay-2" />
                    <Edge d="M 358 128 C 392 128, 392 168, 424 168" color={NODE_COLORS.queue} />
                    <Edge d="M 358 218 C 392 218, 392 228, 424 228" color={NODE_COLORS.service} delay="flow-pulse-delay-1" />
                    <Edge d="M 262 152 L 262 194" color={NODE_COLORS.gateway} delay="flow-pulse-delay-2" />

                    <Box x={16} y={96} w={106} h={62} title="Browser" sub="SSE · Preview" dot="#f4f1ea" />

                    <Box
                        x={166}
                        y={64}
                        w={192}
                        h={88}
                        title="Spring Boot 4.1"
                        sub="Java 25 · Spring AI 2.0"
                        dot={NODE_COLORS.gateway}
                        strong
                    />
                    <text
                        x={180}
                        y={124}
                        fill="#b5afa4"
                        fontSize={10}
                        fontFamily="var(--font-jetbrains), monospace"
                    >
                        Agentic streaming (SSE)
                    </text>
                    <text
                        x={180}
                        y={139}
                        fill="#b5afa4"
                        fontSize={10}
                        fontFamily="var(--font-jetbrains), monospace"
                    >
                        Fabric8 K8s orchestrator
                    </text>

                    <Box x={166} y={194} w={192} h={50} title="proxy/ (Node.js)" sub="Wildcard preview routing" dot={NODE_COLORS.service} />

                    <Box x={424} y={24} w={198} h={48} title="PostgreSQL 17" sub="Relational + pgvector" dot={NODE_COLORS.data} />
                    <Box x={424} y={84} w={198} h={48} title="Redis 7.4" sub="Cache · route lookup" dot={NODE_COLORS.data} />
                    <Box x={424} y={144} w={198} h={48} title="MinIO S3" sub="Object & project sync" dot={NODE_COLORS.queue} />
                    <Box x={424} y={204} w={198} h={52} title="k8s/ Sandbox" sub="Isolated runner pods" dot={NODE_COLORS.service} />
                </svg>
            )}
        </div>
    );
}
