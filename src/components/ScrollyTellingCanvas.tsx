"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ScrollyTellingCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);
    const { scrollYProgress } = useScroll();

    const frameCount = 240;

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        // Preload all frames
        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            // Filename format: ezgif-frame-001.jpg
            img.src = `/sequence/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setLoaded(true);
                }
            };
            imgArray.push(img);
        }
        setImages(imgArray);
    }, []);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Ensure canvas dimensions match window for high DPI
        // We can also just rely on CSS width/height and internal width/height
        // But setting width/height on resize is better
        if (canvas.width !== window.innerWidth) canvas.width = window.innerWidth;
        if (canvas.height !== window.innerHeight) canvas.height = window.innerHeight;

        const img = images[index];

        // Scale to fit (cover mode) - fills screen as requested
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);

        const x = (canvas.width / 2) - (img.width * scale / 2);
        const y = (canvas.height / 2) - (img.height * scale / 2);

        // Clear and fill background
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // Handle Scroll
    useMotionValueEvent(scrollYProgress, "change", (latest: number) => {
        if (!loaded || images.length === 0) return;

        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(latest * frameCount)
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (loaded && images.length > 0) {
                // Re-render current frame based on scroll
                const latest = scrollYProgress.get();
                const frameIndex = Math.min(
                    frameCount - 1,
                    Math.floor(latest * frameCount)
                );
                renderFrame(frameIndex);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [loaded, images, scrollYProgress]);

    // Initial render when loaded
    useEffect(() => {
        if (loaded && images.length > 0) {
            renderFrame(0);
        }
    }, [loaded, images]);

    return (
        <div className="fixed inset-0 w-full h-full bg-[#050505] -z-10 pointer-events-none">
            {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center z-50">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-2 border-white/20 border-t-white/80 rounded-full animate-spin"></div>
                        <span className="text-white/40 text-sm tracking-widest uppercase font-light">Loading Experience</span>
                    </div>
                </div>
            )}
            <canvas
                ref={canvasRef}
                className={`block w-full h-full transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
        </div>
    );
}
