"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useAnimationControls } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import MagicSparkles from "@/components/MagicSparkles";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

// Import all 11 local images
import img1 from "@/assets/image-1.jpg";
import img2 from "@/assets/image-2.jpg";
import img3 from "@/assets/image-3.jpg";
import img4 from "@/assets/image-4.jpg";
import img5 from "@/assets/image-5.jpg";
import img6 from "@/assets/image-6.jpg";
import img7 from "@/assets/image-7.jpg";
import img8 from "@/assets/image-8.jpg";
import img9 from "@/assets/image-9.jpg";
import img10 from "@/assets/image-10.jpg";
import img11 from "@/assets/image-11.jpg";

const rawImages = [
    img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11
];

export default function Gallery() {
    const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
    const [isPaused, setIsPaused] = useState(false);
    const carouselControls = useAnimationControls();
    const { language } = useLanguage();
    const t = translations[language].gallery;

    const images = rawImages.map((src, index) => ({
        src,
        title: t.titles[index] || ""
    }));

    // Double the list for seamless infinite carousel
    const extendedImages = [...images, ...images];

    // Auto-scroll animation logic
    useEffect(() => {
        if (!isPaused && selectedIdx === null) {
            carouselControls.start({
                x: "-50%",
                transition: {
                    duration: 50,
                    ease: "linear",
                    repeat: Infinity,
                },
            });
        } else {
            carouselControls.stop();
        }
    }, [isPaused, selectedIdx, carouselControls]);

    const handleNext = () => {
        if (selectedIdx !== null) {
            setSelectedIdx((selectedIdx + 1) % images.length);
        }
    };

    const handlePrev = () => {
        if (selectedIdx !== null) {
            setSelectedIdx((selectedIdx - 1 + images.length) % images.length);
        }
    };

    return (
        <section id="gallery" className="relative py-24 bg-gradient-to-b from-white to-pink-50/50 overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-16">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-600 mb-4">
                        {t.badge}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
                        {t.title}{" "}
                        <span className="bg-gradient-to-r from-blue-500 to-lavender-500 bg-clip-text text-transparent">
                            {t.titleHighlight}
                        </span>
                    </h2>
                    <p className="text-lg text-gray-500 leading-relaxed">
                        {t.subtitle}
                    </p>
                </div>
            </div>

            {/* Marquee Carousel Container */}
            <div
                className="relative cursor-grab active:cursor-grabbing"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <motion.div
                    className="flex gap-4 px-4 whitespace-nowrap"
                    animate={carouselControls}
                    drag="x"
                    dragConstraints={{ left: -2000, right: 0 }} // Simple constraints
                    style={{ width: "fit-content" }}
                >
                    {extendedImages.map((image, index) => (
                        <motion.div
                            key={index}
                            className="relative w-[300px] h-[400px] flex-shrink-0 group overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
                            whileHover={{ scale: 0.98 }}
                            onClick={() => setSelectedIdx(index % images.length)}
                        >
                            <Image
                                src={image.src}
                                alt={image.title}
                                fill
                                className="object-cover"
                                sizes="300px"
                            />
                            {/* Magic Effect */}
                            <div className="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none z-10">
                                <MagicSparkles />
                            </div>
                            {/* Overlay with icon */}
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="bg-white/90 p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <Maximize2 className="w-6 h-6 text-blue-500" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Lightbox / Full-screen View */}
            <AnimatePresence>
                {selectedIdx !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8"
                    >
                        {/* Close button */}
                        <button
                            onClick={() => setSelectedIdx(null)}
                            className="absolute top-6 right-6 z-[60] p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all"
                        >
                            <X className="w-8 h-8" />
                        </button>

                        {/* Navigation Buttons */}
                        <button
                            onClick={handlePrev}
                            className="absolute left-4 sm:left-6 z-[60] p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all"
                        >
                            <ChevronLeft className="w-10 h-10" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="absolute right-4 sm:right-6 z-[60] p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all"
                        >
                            <ChevronRight className="w-10 h-10" />
                        </button>

                        {/* Selected Image */}
                        <motion.div
                            key={selectedIdx}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-5xl h-[70vh] sm:h-[80vh]"
                        >
                            <Image
                                src={images[selectedIdx].src}
                                alt={images[selectedIdx].title}
                                fill
                                className="object-contain"
                                priority
                            />
                            <div className="absolute -bottom-12 left-0 right-0 text-center">
                                <h3 className="text-xl font-bold text-white tracking-wide">
                                    {images[selectedIdx].title}
                                </h3>
                                <p className="text-white/50 text-sm mt-1">
                                    {selectedIdx + 1} / {images.length}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
