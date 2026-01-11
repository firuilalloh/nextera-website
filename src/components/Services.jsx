"use client";

import React, { useState } from "react";
import { Check, MessageCircle, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { services, whatsappNumber } from "../data/mock";

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);

  const handleOrderClick = (packageName, categoryName) => {
    const message = `Halo Nextera Web! Saya tertarik dengan ${packageName} untuk ${categoryName}. Mohon info lebih lanjut.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleWeddingClick = () => {
    const message =
      "Halo Nextera Web! Saya tertarik dengan Wedding Website. Mohon info dan contoh desainnya.";
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section id="services" className="py-25 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Layanan <span className="text-yellow-500">Website</span>
          </h2>
          <p className="text-lg text-gray-600">
            Solusi website profesional untuk berbagai kebutuhan bisnis dan
            personal
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {services.map((service, index) => (
            <button
              key={service.id}
              onClick={() => setSelectedCategory(index)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedCategory === index
                  ? "bg-yellow-500 text-slate-900 shadow-lg"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {service.category}
            </button>
          ))}
        </div>

        {/* Description */}
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          {services[selectedCategory].description}
        </p>

        {/* Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services[selectedCategory].packages.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative border-2 rounded-2xl p-8 transition-all hover:-translate-y-2 hover:shadow-xl ${
                index === 1 ? "border-yellow-500 scale-105" : "border-gray-200"
              }`}
            >
              {index === 1 && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-slate-900 px-5 py-1 rounded-full text-sm font-bold">
                  TERPOPULER
                </span>
              )}

              <h3 className="text-2xl font-bold mb-4">{pkg.name}</h3>
              <div className="text-4xl font-bold text-yellow-600 mb-6">
                {pkg.price}
              </div>

              <ul className="space-y-3 mb-6">
                {pkg.features.map((f, i) => (
                  <li key={i} className="flex gap-3">
                    <Check className="text-green-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mb-6 bg-slate-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">Cocok untuk:</p>
                {pkg.suitable.map((s, i) => (
                  <p key={i} className="text-sm text-gray-600">
                    • {s}
                  </p>
                ))}
              </div>

              <Button
                onClick={() =>
                  handleOrderClick(
                    pkg.name,
                    services[selectedCategory].category
                  )
                }
                className={`w-full py-6 text-lg font-semibold ${
                  index === 1
                    ? "bg-yellow-500 hover:bg-yellow-600 text-slate-900"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                <MessageCircle className="mr-2" />
                Order Sekarang
              </Button>
            </div>
          ))}
        </div>

        {/* WEDDING WEBSITE */}
        <div className="mt-24 max-w-5xl mx-auto">
          <div className="hover:scale-102 hover:shadow-xl transition-all relative bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/20 rounded-3xl p-10 text-center">
            <span className="inline-flex items-center gap-2 bg-pink-500/20 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Heart className="text-pink-500" size={16} />
              Special Service
            </span>

            <h3 className="text-3xl font-bold mb-4">Wedding Website</h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Website undangan pernikahan digital dengan desain elegan,
              mobile-friendly, dan mudah dibagikan ke keluarga serta tamu
              undangan.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center max-w-3xl mx-auto mb-10">
              <p>✅ Desain eksklusif & elegan</p>
              <p>✅ Mobile-first & responsif</p>
              <p>✅ Galeri foto & cerita pasangan</p>
              <p>✅ Lokasi, jadwal & RSVP</p>
            </div>

            <Button
              onClick={handleWeddingClick}
              className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-6 text-lg font-semibold"
            >
              <MessageCircle className="mr-2" />
              Konsultasi Wedding Website
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
