"use client";

import React from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { whatsappNumber, whatsappMessage } from "../data/mock";
import Image from "next/image";

const Hero = () => {
  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
    window.open(url, "_blank");
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.webp"
          alt="Web Development"
          fill
          sizes="100vw"
          className="w-full h-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-slate-900/80"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-8xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
            <span className="text-yellow-400 text-sm font-medium">
              Website Profesional untuk Bisnis Anda
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Fast-Performance, SEO-Ready,
            <span className="block text-yellow-400 mt-2">
              Mobile-First & Responsive Website
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Website cepat, SEO-friendly, dan mobile-first untuk meningkatkan
            bisnis Anda. Desain modern dan profesional dengan performa maksimal.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={handleWhatsAppClick}
              className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold text-lg px-8.5 py-6.5 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              <MessageCircle className="mr-2" size={20} />
              Order Website Sekarang
            </Button>
            <Button
              onClick={() =>
                document
                  .getElementById("services")
                  .scrollIntoView({ behavior: "smooth" })
              }
              variant="outline"
              className="border-2 bg-transparent border-white text-white hover:bg-white hover:text-slate-900 font-semibold text-lg px-8 py-6 rounded-lg transition-all duration-300 w-full sm:w-auto"
            >
              Lihat Layanan
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
