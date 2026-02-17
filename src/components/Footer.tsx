"use client";

import { Heart } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Footer() {
    const { language } = useLanguage();
    const t = translations[language].footer;

    const quickLinks = [
        { href: "#about" },
        { href: "#gallery" },
        { href: "#pricing" },
        { href: "#schedule" },
        { href: "#contact" },
    ];

    const activities = [
        { href: "#pricing" },
        { href: "#pricing" },
        { href: "#pricing" },
        { href: "#pricing" },
        { href: "#pricing" },
        { href: "#pricing" },
    ];

    return (
        <footer className="relative bg-gray-900 text-white overflow-hidden">
            {/* Decorative top wave */}
            <div className="absolute top-0 left-0 right-0">
                <svg viewBox="0 0 1440 60" className="w-full h-auto fill-pink-50/50">
                    <path d="M0,48L60,42.7C120,37,240,27,360,26.7C480,27,600,37,720,42.7C840,48,960,48,1080,42.7C1200,37,1320,27,1380,21.3L1440,16L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" />
                </svg>
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-12">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <a href="#" className="flex items-center gap-2 mb-4">
                            <Image
                                src="/logo.png"
                                alt="Lollipop Logo"
                                width={200}
                                height={200}
                                className="w-auto h-24 object-contain"
                            />
                        </a>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            {t.desc}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
                            {t.quickLinksTitle}
                        </h3>
                        <ul className="space-y-3">
                            {t.quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={quickLinks[index].href}
                                        className="text-sm text-gray-400 transition-colors duration-200 hover:text-pink-400"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Activities */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
                            {t.activitiesTitle}
                        </h3>
                        <ul className="space-y-3">
                            {t.activities.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={activities[Math.min(index, activities.length - 1)].href}
                                        className="text-sm text-gray-400 transition-colors duration-200 hover:text-pink-400"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
                            {t.newsletterTitle}
                        </h3>
                        <p className="text-sm text-gray-400 mb-4">
                            {t.newsletterText}
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder={t.emailPlaceholder}
                                className="flex-1 rounded-xl bg-gray-800 border border-gray-700 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                            />
                            <button className="rounded-xl bg-gradient-to-r from-pink-400 to-pink-500 px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:shadow-lg hover:shadow-pink-400/25 hover:scale-105">
                                {t.subscribeButton}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                    <div className="space-y-2">
                        <p className="text-sm text-gray-500 flex flex-wrap items-center justify-center sm:justify-start gap-1">
                            <span>© {new Date().getFullYear()} Lollipop Kindergarten.</span>
                        </p>
                        <p className="text-xs text-gray-600">
                            <a
                                href="https://t.me/abubakr_a71"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-pink-400 transition-colors"
                            >
                                Abubakr.A tomonidan yaratildi
                            </a>
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-6">
                        <a href="#" className="text-sm text-gray-500 hover:text-pink-400 transition-colors">
                            {t.privacy}
                        </a>
                        <a href="#" className="text-sm text-gray-500 hover:text-pink-400 transition-colors">
                            {t.terms}
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
