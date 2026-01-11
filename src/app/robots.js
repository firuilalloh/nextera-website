export default function robots() {
  // Mengambil URL dari env, jika tidak ada pakai localhost sebagai fallback
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  
  const isProduction = process.env.NODE_ENV === 'production';

  return {
    rules: [
      {
        userAgent: '*',
        // Kalau pro, kita blokir indexing selama masih tahap development
        allow: isProduction ? '/' : '',
        disallow: isProduction ? ['/api', '/admin'] : '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}