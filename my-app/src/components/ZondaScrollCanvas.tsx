"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface Props {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function ZondaScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [currentFrame, setCurrentFrame] = useState(0);

    useEffect(() => {
        let imagesLoaded = 0;
        const imgArray: HTMLImageElement[] = [];

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            const paddedIndex = String(i).padStart(3, "0");
            
            img.src = `${imageFolderPath}/ezgif-frame-${paddedIndex}.jpg`;

            img.onload = () => {
                imagesLoaded++;
                if (imagesLoaded === Math.min(totalFrames, 240)) { // Assuming 240 is max
                    setLoaded(true);
                    setImages(imgArray);
                }
            };
            img.onerror = () => {
                imagesLoaded++;
                if (imagesLoaded === totalFrames) {
                    setLoaded(true);
                    setImages(imgArray);
                }
            };
            imgArray.push(img);
        }
    }, [totalFrames, imageFolderPath]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!loaded) return;
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.max(0, Math.floor(latest * totalFrames))
        );
        setCurrentFrame(frameIndex);
    });

    useEffect(() => {
        if (!loaded || !canvasRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const render = () => {
            const parent = canvas.parentElement;
            if (!parent) return;

            const dpr = window.devicePixelRatio || 1;
            const rect = parent.getBoundingClientRect();
            const w = rect.width;
            const h = rect.height;

            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;

            ctx.scale(dpr, dpr);

            const img = images[currentFrame];
            if (!img || !img.width) return;

            const scale = Math.min(w / img.width, h / img.height);
            const x = w / 2 - (img.width / 2) * scale;
            const y = h / 2 - (img.height / 2) * scale;

            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        render();

        window.addEventListener("resize", render);
        return () => window.removeEventListener("resize", render);
    }, [loaded, currentFrame, images]);

    return (
        <div className="absolute inset-0 w-full h-full -z-10 bg-pagani-black overflow-hidden">
            {!loaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-pagani-gold font-orbitron">
                    <div className="w-12 h-12 border-2 border-pagani-gold border-t-transparent rounded-full animate-spin mb-4" />
                    <span className="tracking-[0.2em] text-sm animate-pulse uppercase">Igniting Engine...</span>
                </div>
            )}
            <canvas ref={canvasRef} className="w-full h-full opacity-100 block" />
        </div>
    );
}
