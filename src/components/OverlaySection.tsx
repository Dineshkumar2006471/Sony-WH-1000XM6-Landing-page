"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface OverlaySectionProps {
    children: ReactNode;
    start: number; // 0 to 1
    end: number;   // 0 to 1
    align?: "left" | "center" | "right";
    className?: string;
}

export default function OverlaySection({
    children,
    start,
    end,
    align = "center",
    className
}: OverlaySectionProps) {
    const { scrollYProgress } = useScroll();

    // Opacity: rapid fade in, hold, rapid fade out
    const opacity = useTransform(scrollYProgress,
        [start, start + 0.05, end - 0.05, end],
        [0, 1, 1, 0]
    );

    // Subtle parallax Y movement
    const y = useTransform(scrollYProgress,
        [start, end],
        [50, -50]
    );

    // Control pointer events to prevent clicking overlapped invisible elements
    const pointerEvents = useTransform(scrollYProgress, (pos) => {
        return (pos >= start && pos <= end) ? "auto" : "none";
    });

    const justifyClass = align === "left" ? "justify-start text-left pl-6 md:pl-24 lg:pl-32"
        : align === "right" ? "justify-end text-right pr-6 md:pr-24 lg:pr-32"
            : "justify-center text-center px-6";

    return (
        <motion.div
            style={{ opacity, y, pointerEvents }}
            className={cn(
                "fixed inset-0 flex items-center z-20 w-full h-full",
                justifyClass,
                className
            )}
        >
            <div className="max-w-2xl w-full">
                {children}
            </div>
        </motion.div>
    );
}
