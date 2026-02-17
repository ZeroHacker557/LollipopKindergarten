"use client";

import { MessageCircle, CheckCircle, Clock, ArrowRight, Smartphone } from "lucide-react";
import MagicSparkles from "@/components/MagicSparkles";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Queue() {
    const { language } = useLanguage();
    const t = translations[language].queue;

    const stepsList = [
        { icon: Smartphone, color: "bg-blue-100 text-blue-600" },
        { icon: MessageCircle, color: "bg-pink-100 text-pink-600" },
        { icon: Clock, color: "bg-yellow-100 text-yellow-600" },
        { icon: CheckCircle, color: "bg-mint-100 text-mint-600" },
    ];

    const steps = stepsList.map((step, index) => ({
        ...step,
        title: t.steps[index].title,
        description: t.steps[index].desc,
    }));

    return (
        <section id="queue" className="relative py-24 bg-white overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blue-50/50 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-pink-50/50 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-600 mb-4">
                        {t.badge}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
                        {t.title}{" "}
                        <span className="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent">
                            {t.titleHighlight}
                        </span>
                    </h2>
                    <p className="text-lg text-gray-500 leading-relaxed">
                        {t.subtitle}
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className="relative flex flex-col items-center text-center group p-4 rounded-xl transition-colors duration-300 hover:bg-white hover:shadow-lg hover:shadow-pink-100/50 overflow-hidden"
                        >
                            <div className="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none">
                                <MagicSparkles />
                            </div>
                            {/* Connector Line (Desktop only) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-100 -z-10">
                                    <div className="h-full bg-gradient-to-r from-blue-200 to-pink-200 w-0 transition-all duration-1000 group-hover:w-full" />
                                </div>
                            )}

                            <div
                                className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${step.color} shadow-lg shadow-gray-100 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2`}
                            >
                                <step.icon className="h-8 w-8" />
                            </div>

                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 text-gray-400 font-bold text-sm mb-4 border border-gray-100">
                                {index + 1}
                            </span>

                            <h3 className="text-xl font-bold text-gray-800 mb-2">
                                {step.title}
                            </h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Final CTA Action */}
                <div className="relative group max-w-3xl mx-auto text-center bg-gradient-to-br from-blue-500 to-pink-500 rounded-3xl p-8 sm:p-12 text-white shadow-2xl shadow-pink-200 overflow-hidden">
                    <div className="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none">
                        <MagicSparkles />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                        {t.ctaTitle}
                    </h3>
                    <p className="text-blue-50 mb-8 text-lg">
                        {t.ctaText}
                    </p>

                    <a
                        href="https://t.me/lollipop_kingergarten"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-blue-600 shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:bg-gray-50"
                    >
                        {t.ctaButton}
                        <ArrowRight className="w-5 h-5" />
                    </a>

                    <p className="mt-4 text-sm text-blue-100 opacity-80">
                        {t.ctaNote}
                    </p>
                </div>
            </div>
        </section>
    );
}
