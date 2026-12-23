"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
    children: ReactNode;
    delay?: number;
    y?: number;
    className?: string;
}

/** Fades + lifts content into view once, with a soft blur. */
export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, delay, ease: EASE }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/** Text slides up from behind a mask, line by line. */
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
                    hidden: { y: "110%" },
                    visible: { y: "0%" },
                }}
                transition={{ duration: 0.95, delay, ease: EASE }}
            >
                {children}
            </motion.span>
        </motion.span>
    );
}
