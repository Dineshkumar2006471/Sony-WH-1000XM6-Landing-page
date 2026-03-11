"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={cn(
                "fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-500",
                scrolled
                    ? "bg-black/80 backdrop-blur-xl border-b border-white/5 py-4"
                    : "bg-transparent py-6"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
            {/* Left: Logo */}
            <div className="flex items-center gap-4">
                <span className="text-white font-bold text-xl tracking-tight">Sony</span>
                <span className="h-4 w-[1px] bg-white/20"></span>
                <span className="text-white/90 font-medium text-sm tracking-wide">WH-1000XM6</span>
            </div>

            {/* Center: Links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
                {["Overview", "Technology", "Noise Cancelling", "Specs"].map((item) => (
                    <Link
                        key={item}
                        href={`#${item.toLowerCase().replace(" ", "-")}`}
                        className="hover:text-white transition-colors duration-300"
                    >
                        {item}
                    </Link>
                ))}
            </div>

            {/* Right: CTA */}
            <div className="flex items-center gap-6">
                <button className="group relative px-6 py-2.5 rounded-full overflow-hidden bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/10">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0050FF]/20 to-[#00D6FF]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative z-10 text-xs font-semibold tracking-wide text-white group-hover:text-white transition-colors uppercase">
                        Pre-order
                    </span>
                </button>
            </div>
        </motion.nav>
    );
}
