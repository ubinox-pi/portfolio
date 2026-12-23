"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
    children: ReactNode;
    delay?: number;
    y?: number;
    className?: string;
}

/** GPU-only opacity + translateY entrance (no blur) that never gets stuck hidden on anchor jumps. */
export function Reveal({ children, delay = 0, y = 18, className }: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0.001, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay, ease: EASE }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/** Text slides up cleanly from behind an overflow mask. */
export function MaskLine({
    children,
    delay = 0,
    className,
    animateOnMount = false,
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
    animateOnMount?: boolean;
}) {
    return (
        <motion.span
            className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className ?? ""}`}
            initial="hidden"
            {...(animateOnMount
                ? { animate: "visible" }
                : { whileInView: "visible", viewport: { once: true, amount: "some" } })}
        >
            <motion.span
                className="block will-change-transform"
                variants={{
                    hidden: { y: "108%" },
                    visible: { y: "0%" },
                }}
                transition={{ duration: 0.72, delay, ease: EASE }}
            >
                {children}
            </motion.span>
        </motion.span>
    );
}
