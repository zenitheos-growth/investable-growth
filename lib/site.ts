// Site origin for canonical URLs, the sitemap and social images.
// Domain is PLACEHOLDER (PLACEHOLDERS.md). Set NEXT_PUBLIC_SITE_URL once it is chosen;
// on Netlify the built-in URL variable is used until then.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.URL ??
  "http://localhost:3000"
).replace(/\/$/, "");

export const siteName = "Investable Growth";
