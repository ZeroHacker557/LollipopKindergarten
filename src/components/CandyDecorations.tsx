"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Candy, Cookie, Lollipop } from "lucide-react";

const candies = [
    { icon: Lollipop, color: "text-pink-300" },
    { icon: Candy, color: "text-blue-300" },
    { icon: Cookie, color: "text-yellow-300" },
    { icon: Lollipop, color: "text-mint-300" }, // Mint color roughly
    { icon: Candy, color: "text-lavender-300" }, // Lavender color roughly
];

export default function CandyDecorations() {
    const [elements, setElements] = useState<any[]>([]);

    useEffect(() => {
        // Generate random positions on client-side only to avoid hydration mismatch
        const newElements = Array.from({ length: 15 }).map((_, i) => {
            const randomCandy = candies[Math.floor(Math.random() * candies.length)];
            return {
                id: i,
                Icon: randomCandy.icon,
                color: randomCandy.color,
                left: Math.random() * 100, // %
                top: Math.random() * 100, // %
                scale: 0.5 + Math.random() * 1, // 0.5 to 1.5
                duration: 10 + Math.random() * 20, // 10s to 30s
                delay: Math.random() * 5,
            };
        });
        setElements(newElements);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {elements.map((el) => (
                <motion.div
                    key={el.id}
                    className={`absolute ${el.color} opacity-20`}
                    initial={{
                        x: 0,
                        y: 0,
                        rotate: 0,
                        scale: el.scale,
                    }}
                    animate={{
                        y: [0, -50, 0, 50, 0],
                        x: [0, 30, 0, -30, 0],
                        rotate: [0, 45, 0, -45, 0],
                    }}
                    transition={{
                        duration: el.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: el.delay,
                    }}
                    style={{
                        left: `${el.left}%`,
                        top: `${el.top}%`,
                    }}
                >
                    <el.Icon size={48} />
                </motion.div>
            ))}
        </div>
    );
}
