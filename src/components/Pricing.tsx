"use client";

import {
    Check,
    Languages,
    Music,
    Palette,
    Swords,
    BookOpen,
    Brain,
    MessageCircle,
    Droplets,
    GraduationCap,
    Heart,
    Sun,
} from "lucide-react";
import MagicSparkles from "@/components/MagicSparkles";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Pricing() {
    const { language } = useLanguage();
    const t = translations[language].pricing;


    const subjectsList = [
        { icon: BookOpen }, // Tarbiyachi
        { icon: Languages }, // Arab tili
        { icon: Languages }, // Ingliz tili
        { icon: Swords }, // Taekvondo
        { icon: Music }, // Raqs
        { icon: Music }, // Musiqa
        { icon: Heart }, // Etika-Estetika
        { icon: MessageCircle }, // Logoped
        { icon: Brain }, // Psixolog
        { icon: Droplets }, // Gidro vanna
    ];

    const subjects = t.subjects.list.map((subject, index) => ({
        icon: subjectsList[index % subjectsList.length].icon,
        name: subject,
    }));

    return (
        <section
            id="pricing"
            className="relative py-24 bg-gradient-to-b from-pink-50/50 to-white overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 right-0 w-80 h-80 rounded-full bg-lavender-100/30 blur-3xl" />
                <div className="absolute bottom-20 left-0 w-80 h-80 rounded-full bg-yellow-100/30 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-1.5 text-sm font-semibold text-yellow-600 mb-4">
                        {t.badge}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
                        {t.title}{" "}
                        <span className="bg-gradient-to-r from-yellow-500 to-pink-500 bg-clip-text text-transparent">
                            {t.titleHighlight}
                        </span>
                    </h2>
                    <p className="text-lg text-gray-500 leading-relaxed">
                        {t.subtitle}
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Pricing Card */}
                    <div className="relative group rounded-3xl bg-white p-8 lg:p-10 shadow-2xl shadow-pink-200/50 border-2 border-pink-200 overflow-hidden">
                        <div className="opacity-100 transition-opacity duration-500">
                            <MagicSparkles />
                        </div>
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-1.5 text-sm font-bold text-pink-600 mb-4">
                                <GraduationCap className="w-4 h-4" />
                                {t.plans.fullDay.name}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                Oylik to&apos;lov
                            </h3>
                            <div className="flex flex-wrap items-baseline justify-center gap-1">
                                <span className="text-3xl xs:text-4xl sm:text-5xl font-extrabold text-pink-500">
                                    2 700 000
                                </span>
                                <span className="text-gray-400 text-sm sm:text-base font-medium">
                                    {t.perMonth}
                                </span>
                            </div>
                            <p className="text-sm text-gray-400 mt-2">
                                Haftada 5 kun • Shanba uchun +100 000 so&apos;m
                            </p>
                            <div className="mt-4 p-3 rounded-xl bg-pink-50 text-xs text-pink-600 text-left leading-relaxed">
                                ℹ️ {t.noteText}
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="h-px bg-gradient-to-r from-pink-400 to-lavender-400 opacity-20 mb-8" />

                        {/* Included features */}
                        <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4">
                            Narxga kiritilgan
                        </h4>
                        <ul className="space-y-3 mb-8">
                            {t.plans.fullDay.features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-pink-50">
                                        <Check className="h-3 w-3 text-pink-500" />
                                    </div>
                                    <span className="text-sm text-gray-600">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        {/* CTA Button */}
                        <a
                            href="#queue"
                            className="block w-full rounded-xl bg-gradient-to-r from-pink-400 to-pink-500 py-4 text-center text-base font-bold text-white shadow-lg shadow-pink-200 transition-all duration-300 hover:shadow-xl hover:shadow-pink-300 hover:scale-105"
                        >
                            {translations[language].hero.enrollButton}
                        </a>
                    </div>

                    {/* Subjects Card */}
                    <div className="relative group rounded-3xl bg-white p-8 lg:p-10 shadow-lg border border-gray-100 overflow-hidden">
                        <div className="opacity-100 transition-opacity duration-500">
                            <MagicSparkles />
                        </div>
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                {t.subjects.title}
                            </h3>
                            <p className="text-sm text-gray-400">
                                Haftada ikki martadan o&apos;tkaziladi
                            </p>
                        </div>

                        <div className="space-y-3">
                            {subjects.map((subject, index) => (
                                <div
                                    key={index}
                                    className="group flex items-center gap-4 rounded-xl p-3 transition-all duration-200 hover:bg-pink-50"
                                >
                                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-50 to-lavender-50 transition-transform duration-300 group-hover:scale-110">
                                        <subject.icon className="h-5 w-5 text-pink-400" />
                                    </div>
                                    <span className="text-sm font-semibold text-gray-700">
                                        {subject.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
