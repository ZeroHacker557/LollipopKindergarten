"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Heart, Sparkles } from "lucide-react";

export default function MagicSparkles() {
    const [sparkles, setSparkles] = useState<any[]>([]);

    useEffect(() => {
        const newSparkles = Array.from({ length: 5 }).map((_, i) => ({
            id: i,
            top: Math.random() * 100,
            left: Math.random() * 100,
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 2,
            topMove: [Math.random() * 100, Math.random() * 100],
            leftMove: [Math.random() * 100, Math.random() * 100],
        }));
        setSparkles(newSparkles);
    }, []);

    if (sparkles.length === 0) return null;

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
            {sparkles.map((sparkle) => (
                <motion.div
                    key={sparkle.id}
                    className="absolute text-yellow-400 opacity-60"
                    initial={{
                        top: `${sparkle.top}%`,
                        left: `${sparkle.left}%`,
                        scale: 0,
                        opacity: 0,
                    }}
                    animate={{
                        top: [`${sparkle.topMove[0]}%`, `${sparkle.topMove[1]}%`],
                        left: [`${sparkle.leftMove[0]}%`, `${sparkle.leftMove[1]}%`],
                        scale: [0, 1, 0],
                        opacity: [0, 0.8, 0],
                        rotate: [0, 180],
                    }}
                    transition={{
                        duration: sparkle.duration,
                        repeat: Infinity,
                        repeatDelay: sparkle.delay,
                        ease: "easeInOut",
                    }}
                >
                    {sparkle.id % 3 === 0 ? (
                        <Star size={12} fill="currentColor" />
                    ) : sparkle.id % 3 === 1 ? (
                        <Heart size={12} fill="currentColor" className="text-pink-400" />
                    ) : (
                        <Sparkles size={12} className="text-blue-400" />
                    )}
                </motion.div>
            ))}
        </div>
    );
}
