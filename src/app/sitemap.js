export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  // Contoh: Halaman statis kamu
  const routes = ['', '/portfolio', '/kontak', '/layanan'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8, // Home page prioritas 1
  }));

  return [...routes];
}