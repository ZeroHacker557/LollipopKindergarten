"use client";

import { ShieldCheck, GraduationCap, Utensils, Brain } from "lucide-react";
import MagicSparkles from "@/components/MagicSparkles";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function About() {
    const { language } = useLanguage();
    const t = translations[language].about;

    const features = [
        {
            icon: ShieldCheck,
            title: t.features.environment.title,
            description: t.features.environment.desc,
            bgColor: "bg-mint-50",
            iconColor: "text-mint-500",
            color: "from-mint-400 to-mint-500",
            shadowColor: "shadow-mint-200",
        },
        {
            icon: GraduationCap,
            title: t.features.programs.title,
            description: t.features.programs.desc,
            bgColor: "bg-blue-50",
            iconColor: "text-blue-500",
            color: "from-blue-400 to-blue-500",
            shadowColor: "shadow-blue-200",
        },
        {
            icon: Utensils,
            title: t.features.nutrition.title,
            description: t.features.nutrition.desc,
            bgColor: "bg-yellow-50",
            iconColor: "text-yellow-500",
            color: "from-yellow-400 to-yellow-500",
            shadowColor: "shadow-yellow-200",
        },
        {
            icon: Brain,
            title: t.features.teachers.title,
            description: t.features.teachers.desc,
            bgColor: "bg-lavender-50",
            iconColor: "text-lavender-500",
            color: "from-lavender-400 to-lavender-500",
            shadowColor: "shadow-lavender-200",
        },
    ];

    return (
        <section id="about" className="relative py-24 bg-white overflow-hidden">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-pink-100/50 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-blue-100/50 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-1.5 text-sm font-semibold text-pink-600 mb-4">
                        {t.badge}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
                        {t.title}{" "}
                        <span className="bg-gradient-to-r from-pink-500 to-lavender-500 bg-clip-text text-transparent">
                            {t.titleHighlight}
                        </span>
                    </h2>
                    <p className="text-lg text-gray-500 leading-relaxed">
                        {t.subtitle}
                    </p>
                </div>

                {/* Feature Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`group relative rounded-2xl bg-white p-8 shadow-lg ${feature.shadowColor}/30 border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
                        >
                            {/* Icon */}
                            <div
                                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.bgColor} transition-transform duration-300 group-hover:scale-110`}
                            >
                                <feature.icon className={`h-7 w-7 ${feature.iconColor}`} />
                            </div>

                            {/* Content */}
                            <h3 className="mb-3 text-xl font-bold text-gray-800">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Bottom accent line */}
                            <div className={`absolute bottom-0 left-6 right-6 h-1 rounded-full bg-gradient-to-r ${feature.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

                            {/* Magic Effect */}
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <MagicSparkles />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
