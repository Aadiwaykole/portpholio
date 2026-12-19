// The public address of the site, used for SEO links (Open Graph, sitemap).
// On Vercel this is filled in automatically; locally it falls back to localhost.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
