import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nextera Web | Jasa Pembuatan Website Profesional",
  template: "%s | Nextera Web",
  description:
    "Solusi website modern, responsif, cepat, dan SEO friendly untuk bisnis Anda.",
  keywords: [
    "jasa pembuatan website",
    "website developer indonesia",
    "frontend developer",
    "bikin website murah",
    "jasa pembuatan website profesional",
    "nextera web",
    "wedding website",
    "company profile website",
    "tarvel & tour website",
    "website landing page",
    "portfolio website",
  ],
  authors: [{ name: "Fafirru Ilalloh" }],
  creator: "Fafirru Ilalloh",

  metadataBase: new URL("https://nextera-web.vercel.app"),
  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Nextera Web | Jasa Pembuatan Website Profesional",
    description:
      "Transformasi bisnis Anda ke ranah digital dengan website performa tinggi.",
    url: "https://nextera-web.vercel.app",
    siteName: "Nextera Web",
    // Taruh foto hasil kerjamu di folder public
    images: [
      {
        url: "/next.png", // Pastikan file ini ada di folder public
        width: 1200,
        height: 630,
        alt: "Layanan Jasa Website",
      },
    ],
    locale: "id_ID",
    type: "website",
  },

  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png", // Biar keren kalau di-save di iPhone
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
