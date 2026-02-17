"use client";

import { Phone, Mail, MapPin, Instagram, Facebook, Send } from "lucide-react";
import MagicSparkles from "@/components/MagicSparkles";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Contact() {
    const { language } = useLanguage();
    const t = translations[language].contact;

    const contactInfoList = [
        {
            icon: Phone,
            value: "+998 97 460 53 35",
            href: "tel:+998974605335",
            color: "bg-mint-100 text-mint-500",
            label: t.phone,
        },
        {
            icon: Send,
            value: "@lollipop_kingergarten",
            href: "https://t.me/lollipop_kingergarten",
            color: "bg-blue-100 text-blue-500",
            label: t.telegram,
        },
        {
            icon: MapPin,
            value: t.addressValue,
            href: "https://maps.google.com/?q=Olmazor+tumani,+Qamarniso+ko’chasi+5+A+uy",
            color: "bg-pink-100 text-pink-500",
            label: t.address,
        },
    ];

    const socialLinks = [
        {
            icon: Instagram,
            label: "Instagram",
            href: "https://www.instagram.com/lollipop_kindergarten/",
            color: "hover:bg-pink-100 hover:text-pink-500",
        },
        {
            icon: Send,
            label: "Telegram",
            href: "https://t.me/lollipop_kingergarten",
            color: "hover:bg-blue-100 hover:text-blue-500",
        },
    ];

    return (
        <section id="contact" className="relative py-24 bg-gradient-to-b from-white to-pink-50/50 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-lavender-100/30 blur-3xl" />
                <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-yellow-100/30 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 rounded-full bg-lavender-100 px-4 py-1.5 text-sm font-semibold text-lavender-600 mb-4">
                        {t.badge}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
                        {t.title}{" "}
                        <span className="bg-gradient-to-r from-lavender-500 to-pink-500 bg-clip-text text-transparent">
                            {t.titleHighlight}
                        </span>
                    </h2>
                    <p className="text-lg text-gray-500 leading-relaxed">
                        {t.subtitle}
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        {/* Contact Cards */}
                        {contactInfoList.map((info, index) => (
                            <a
                                key={index}
                                href={info.href}
                                className="group relative overflow-hidden flex items-center gap-5 rounded-2xl bg-white p-6 shadow-md border border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-pink-100"
                            >
                                <div className="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none">
                                    <MagicSparkles />
                                </div>
                                <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl ${info.color} transition-transform duration-300 group-hover:scale-110`}>
                                    <info.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-400 font-medium mb-1">
                                        {info.label}
                                    </div>
                                    <div className="text-base font-bold text-gray-800">
                                        {info.value}
                                    </div>
                                </div>
                            </a>
                        ))}

                        {/* Social Media */}
                        <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md border border-gray-100">
                            <div className="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none">
                                <MagicSparkles />
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 mb-4">
                                {t.followUs}
                            </h3>
                            <div className="flex gap-3">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition-all duration-300 ${social.color} hover:scale-110`}
                                        aria-label={social.label}
                                    >
                                        <social.icon className="h-5 w-5" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Google Maps */}
                    <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 min-h-[400px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.4140!2d69.192986!3d41.358986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDIxJzMyLjMiTiA2OcKwMTEnMzQuNyJF!5e0!3m2!1sen!2s!4v1739712000000!5m2!1sen!2s"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: "400px" }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lollipop Bog'cha joylashuvi"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
