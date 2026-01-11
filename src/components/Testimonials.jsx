"use client";

import React from "react";

const deliverables = [
  {
    id: 1,
    title: "Landing Page Bisnis",
    desc: "Struktur landing page yang siap digunakan untuk promosi, iklan, dan konversi.",
    includes: [
      "Mobile First Design",
      "Fast Loading",
      "CTA Ready",
      "SEO Structure",
    ],
  },
  {
    id: 2,
    title: "Company Profile Website",
    desc: "Website profesional untuk meningkatkan kredibilitas bisnis.",
    includes: [
      "Desain Modern",
      "Profil Layanan",
      "Kontak & WhatsApp",
      "Optimasi Kecepatan",
    ],
  },
  {
    id: 3,
    title: "Travel & Tour Website",
    desc: "Website travel dengan struktur paket, form booking, dan konten SEO.",
    includes: [
      "Halaman Paket",
      "Form Booking",
      "SEO Ready",
      "Scalable Feature",
    ],
  },
  {
    id: 4,
    title: "Wedding Website",
    desc: "Website undangan pernikahan digital yang elegan, praktis, dan mudah dibagikan.",
    includes: [
      "Desain Elegan & Personal",
      "Mobile Friendly",
      "Galeri & Cerita Pasangan",
      "Lokasi & Jadwal Acara",
    ],
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-28 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Apa yang Akan Anda Dapatkan
          </h3>
          <p className="text-gray-400 text-lg">
            Setiap website dibuat dengan standar modern dan siap digunakan untuk
            kebutuhan bisnis.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deliverables.map((item) => (
              <div
                key={item.id}
                className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <h4 className="text-lg font-semibold text-white mb-3">
                  {item.title}
                </h4>

                <p className="text-gray-300 text-sm mb-4">{item.desc}</p>

                <ul className="space-y-2 text-sm text-gray-400">
                  {item.includes.map((inc, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-yellow-400">✓</span> {inc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
