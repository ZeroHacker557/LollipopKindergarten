"use client";

import { Clock, Sun, BookOpen, Coffee, Moon, Utensils, Bus, Dumbbell, Cookie } from "lucide-react";
import MagicSparkles from "@/components/MagicSparkles";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Schedule() {
    const { language } = useLanguage();
    const t = translations[language].schedule;

    const dailyRoutineList = [
        { icon: Sun, color: "bg-yellow-100 text-yellow-600" },
        { icon: Dumbbell, color: "bg-mint-100 text-mint-600" },
        { icon: Coffee, color: "bg-peach-100 text-peach-400" },
        { icon: BookOpen, color: "bg-blue-100 text-blue-600" },
        { icon: Cookie, color: "bg-yellow-100 text-yellow-600" },
        { icon: Utensils, color: "bg-lavender-100 text-lavender-600" },
        { icon: Moon, color: "bg-blue-100 text-blue-600" },
        { icon: Sun, color: "bg-yellow-100 text-yellow-600" },
        { icon: Cookie, color: "bg-pink-100 text-pink-600" },
        { icon: Utensils, color: "bg-peach-100 text-peach-400" },
        { icon: Bus, color: "bg-mint-100 text-mint-600" },
    ];

    const dailyRoutine = dailyRoutineList.map((item, index) => ({
        ...item,
        time: t.timeline[index].time,
        activity: t.timeline[index].title,
        description: "", // Description is not in the updated approach or simplified
    }));

    return (
        <section id="schedule" className="relative py-24 bg-white overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 w-[800px] h-[800px] -translate-x-1/2 rounded-full bg-blue-50/50 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 rounded-full bg-mint-100 px-4 py-1.5 text-sm font-semibold text-mint-500 mb-4">
                        <Clock className="w-4 h-4" />
                        {t.badge}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
                        {t.title}{" "}
                        <span className="bg-gradient-to-r from-mint-500 to-blue-500 bg-clip-text text-transparent">
                            {t.titleHighlight}
                        </span>
                    </h2>
                    <p className="text-lg text-gray-500 leading-relaxed">
                        {t.subtitle}
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Working Hours Card */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-28 space-y-6">
                            <div className="relative group rounded-3xl bg-gradient-to-br from-pink-400 via-pink-500 to-lavender-500 p-8 text-white shadow-2xl shadow-pink-200/50 overflow-hidden">
                                <div className="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none">
                                    <MagicSparkles />
                                </div>
                                <h3 className="text-2xl font-bold mb-6">{t.workingHours}</h3>

                                <div className="space-y-4">
                                    <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-4">
                                        <div className="text-sm font-medium opacity-80">{t.weekdays}</div>
                                        <div className="text-xl font-bold">07:30 – 18:00</div>
                                    </div>
                                    <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-4">
                                        <div className="text-sm font-medium opacity-80">Shanba</div>
                                        <div className="text-xl font-bold">Qo&apos;shimcha kun</div>
                                        <div className="text-xs opacity-70 mt-1">+100 000 so&apos;m</div>
                                    </div>
                                    <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-4">
                                        <div className="text-sm font-medium opacity-80">Yakshanba</div>
                                        <div className="text-xl font-bold">Dam olish kuni</div>
                                    </div>
                                </div>
                            </div>

                            {/* Group info card */}
                            <div className="relative group rounded-3xl bg-gradient-to-br from-blue-400 to-blue-500 p-8 text-white shadow-2xl shadow-blue-200/50 overflow-hidden">
                                <div className="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none">
                                    <MagicSparkles />
                                </div>
                                <h3 className="text-lg font-bold mb-4">{t.groupsInfo.title}</h3>
                                <div className="space-y-3">
                                    <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-4">
                                        <div className="text-sm font-medium opacity-80">Kichik guruh</div>
                                        <div className="text-xl font-bold">15 ta bola</div>
                                    </div>
                                    <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-4">
                                        <div className="text-sm font-medium opacity-80">Katta guruhlar</div>
                                        <div className="text-xl font-bold">20 ta bola</div>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-white/20">
                                    <p className="text-sm opacity-80">
                                        ⭐ {language === 'uz' ? "Barcha darslar va muloqot 100% rus tilida olib boriladi" : "Все уроки и общение ведутся на 100% на русском языке"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Daily Routine Timeline */}
                    <div className="lg:col-span-2">
                        <div className="space-y-3">
                            {dailyRoutine.map((item, index) => (
                                <div
                                    key={index}
                                    className="group flex items-start gap-4 rounded-2xl bg-white p-5 border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-pink-100 hover:-translate-y-0.5"
                                >
                                    <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${item.color} transition-transform duration-300 group-hover:scale-110`}>
                                        <item.icon className="h-6 w-6" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mb-1">
                                            <span className="text-sm font-bold text-pink-500 whitespace-nowrap">
                                                {item.time}
                                            </span>
                                            <h4 className="text-base font-bold text-gray-800">
                                                {item.activity}
                                            </h4>
                                        </div>
                                        <p className="text-sm text-gray-500">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
