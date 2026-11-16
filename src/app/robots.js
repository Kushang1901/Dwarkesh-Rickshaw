export default function robots() {
  const baseUrl = "https://dwarkadarshantour.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      // Explicitly allow Bing and search engine crawlers & AI search agents
      {
        userAgent: [
          "Bingbot",
          "msnbot",
          "BingPreview",
          "AdIdxBot",
          "Googlebot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "Amazonbot",
          "Applebot",
        ],
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
