"use client";

import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";
import MagicSparkles from "@/components/MagicSparkles";
import heroImg from "@/assets/hero-img.jpg";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Hero() {
    const { language } = useLanguage();
    const t = translations[language].hero;

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-blue-50">
            {/* Decorative floating shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-yellow-200/40 animate-bounce" style={{ animationDuration: "3s" }} />
                <div className="absolute top-40 right-20 w-16 h-16 rounded-full bg-pink-200/40 animate-bounce" style={{ animationDuration: "4s", animationDelay: "1s" }} />
                <div className="absolute bottom-32 left-1/4 w-12 h-12 rounded-full bg-blue-200/40 animate-bounce" style={{ animationDuration: "3.5s", animationDelay: "0.5s" }} />
                <div className="absolute top-60 left-1/3 w-8 h-8 rounded-full bg-mint-200/40 animate-bounce" style={{ animationDuration: "2.5s", animationDelay: "1.5s" }} />
                <div className="absolute bottom-48 right-1/3 w-14 h-14 rounded-full bg-lavender-200/40 animate-bounce" style={{ animationDuration: "3.2s", animationDelay: "0.8s" }} />

                {/* Stars */}
                <div className="absolute top-32 right-1/4 text-yellow-300/50 animate-pulse">
                    <Sparkles className="w-6 h-6" />
                </div>
                <div className="absolute bottom-40 left-16 text-pink-300/50 animate-pulse" style={{ animationDelay: "1s" }}>
                    <Sparkles className="w-5 h-5" />
                </div>
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 lg:py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="text-center lg:text-left space-y-8">
                        <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-600">
                            <Sparkles className="w-4 h-4" />
                            {t.welcomeBadge}
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                            <span className="text-gray-800">{t.titleStart}</span>
                            <br />
                            <span className="bg-gradient-to-r from-pink-500 via-lavender-500 to-blue-500 bg-clip-text text-transparent">
                                {t.titleBrand}
                            </span>
                            {t.titleEnd && (
                                <>
                                    <br />
                                    <span className="text-gray-800">{t.titleEnd}</span>
                                </>
                            )}
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            {t.subtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <div className="flex flex-col gap-2">
                                <a
                                    href="#queue"
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-pink-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-pink-200 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-300 hover:scale-105 hover:from-pink-500 hover:to-lavender-500"
                                >
                                    {t.enrollButton}
                                    <ArrowRight className="w-5 h-5" />
                                </a>

                            </div>
                            <a
                                href="#pricing"
                                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-pink-200 bg-white px-8 py-4 text-base font-bold text-pink-500 transition-all duration-300 hover:bg-pink-50 hover:border-pink-300 hover:scale-105"
                            >
                                {t.viewServices}
                            </a>
                        </div>

                        {/* Statistics */}
                        <div className="flex gap-8 justify-center lg:justify-start pt-4">
                            <div className="text-center">
                                <div className="text-3xl font-extrabold text-pink-500">200</div>
                                <div className="text-sm text-gray-400 font-medium">{t.stats.kids}</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-extrabold text-blue-500">5</div>
                                <div className="text-sm text-gray-400 font-medium">{t.stats.experience}</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-extrabold text-lavender-500">10+</div>
                                <div className="text-sm text-gray-400 font-medium">{t.stats.teachers}</div>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="relative flex justify-center lg:justify-end">
                        <div className="relative w-full max-w-lg">
                            {/* Background decoration */}
                            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-pink-200/50 via-lavender-200/50 to-blue-200/50 blur-2xl" />
                            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-pink-200/50">
                                <Image
                                    src={heroImg}
                                    alt="Lollipop Bog'chasida o'ynayotgan baxtli bolalar"
                                    className="w-full h-auto object-cover"
                                    priority
                                    placeholder="blur"
                                />
                            </div>

                            {/* Floating card */}
                            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white p-4 shadow-xl shadow-pink-100 relative group overflow-hidden">
                                <div className="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none">
                                    <MagicSparkles />
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100">
                                        <span className="text-2xl">⭐</span>
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-gray-800">{t.floatingCard.rating}</div>
                                        <div className="text-xs text-gray-400">{t.floatingCard.best}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
