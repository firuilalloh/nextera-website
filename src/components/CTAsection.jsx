"use client";

import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { whatsappNumber, whatsappMessage } from '../data/mock';
import Image from 'next/image';

const CTASection = () => {
  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="cta" className="py-34 bg-slate-50 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-10">
        <Image
          src="cta.webp"
          alt="Business Success"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main CTA Card */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border border-slate-700">
            <div className="text-center">
              {/* Badge */}
              {/* <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
                <span className="text-yellow-400 text-sm font-medium">Promo Spesial Bulan Ini</span>
              </div> */}

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Website Cepat & Profesional
                <span className="block text-yellow-400 mt-2">Untuk Bisnis Kamu</span>
              </h2>

              {/* Description */}
              <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                Wujudkan website impian Anda dengan desain modern, performa maksimal, dan SEO-ready. 
                Hubungi kami sekarang untuk konsultasi gratis!
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                <Button
                  onClick={handleWhatsAppClick}
                  className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold text-lg px-10.5 py-7.5 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                >
                  <MessageCircle className="mr-2" size={22} />
                  Konsultasi Gratis
                </Button>
                <Button
                  onClick={handleWhatsAppClick}
                  variant="outline"
                  className="border-2 bg-transparent border-white text-white hover:bg-white hover:text-slate-900 font-semibold text-lg px-10 py-7 rounded-lg transition-all duration-300 w-full sm:w-auto"
                >
                  Order Sekarang
                  <ArrowRight className="ml-2" size={22} />
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="text-yellow-500 font-bold text-lg mb-2">Cepat & Responsif</div>
              <p className="text-gray-600 text-sm">
                Website loading cepat dengan desain responsif di semua perangkat
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="text-yellow-500 font-bold text-lg mb-2">SEO Friendly</div>
              <p className="text-gray-600 text-sm">
                Mudah ditemukan di Google dengan struktur SEO terbaik
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="text-yellow-500 font-bold text-lg mb-2">Support Penuh</div>
              <p className="text-gray-600 text-sm">
                Tim kami siap membantu Anda 24/7 untuk segala kebutuhan
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
