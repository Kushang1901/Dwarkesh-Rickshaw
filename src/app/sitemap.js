import fs from "node:fs";
import path from "node:path";
import {
  DWARKA_DARSHAN,
  SOMNATH_DARSHAN,
  DWARKA_CENTRAL_SHRINES,
} from "@/data/toursData";
import { SITE_URL } from "@/utils/seoStructuredData";

const ROUTE_CONFIG = {
  "/": {
    changeFrequency: "daily",
    priority: 1.0,
    images: [
      `${SITE_URL}/og-image.jpg`,
      `${SITE_URL}/logo.webp`,
      `${SITE_URL}/hero-bg-sketch.webp`,
      `${SITE_URL}/hero-bg-2.webp`,
      ...DWARKA_CENTRAL_SHRINES.filter((p) => p.image).map(
        (p) => `${SITE_URL}${p.image}`
      ),
    ],
  },
  "/dwarka-darshan": {
    changeFrequency: "weekly",
    priority: 0.95,
    images: [
      `${SITE_URL}/og-image.jpg`,
      ...DWARKA_DARSHAN.places
        .filter((p) => p.image)
        .map((p) => `${SITE_URL}${p.image}`),
    ],
  },
  "/somnath-darshan": {
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      `${SITE_URL}/og-image.jpg`,
      ...SOMNATH_DARSHAN.places
        .filter((p) => p.image)
        .map((p) => `${SITE_URL}${p.image}`),
    ],
  },
  "/contact": {
    changeFrequency: "monthly",
    priority: 0.85,
    images: [`${SITE_URL}/og-image.jpg`, `${SITE_URL}/logo.webp`],
  },
};

function discoverAppRoutes(appDir) {
  const discovered = [];

  function walk(currentDir, routePrefix) {
    let entries = [];
    try {
      entries = fs.readdirSync(currentDir, { withFileTypes: true });
    } catch {
      return;
    }

    const pageFile = entries.find(
      (entry) =>
        entry.isFile() && /^page\.(js|jsx|ts|tsx)$/.test(entry.name)
    );

    if (pageFile) {
      let lastModified = new Date();
      try {
        const stats = fs.statSync(path.join(currentDir, pageFile.name));
        lastModified = stats.mtime;
      } catch {
        lastModified = new Date();
      }
      discovered.push({
        route: routePrefix || "/",
        lastModified,
      });
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      // Skip private folders, route groups, dynamic segments, and API routes
      if (
        entry.name.startsWith("_") ||
        entry.name.startsWith("(") ||
        entry.name.startsWith("[") ||
        entry.name === "api"
      ) {
        continue;
      }
      const nextPrefix = `${routePrefix === "/" ? "" : routePrefix}/${entry.name}`;
      walk(path.join(currentDir, entry.name), nextPrefix);
    }
  }

  walk(appDir, "");
  return discovered;
}

export default async function sitemap() {
  const appDir = path.join(process.cwd(), "src", "app");
  const discoveredRoutes = discoverAppRoutes(appDir);

  const routesToEmit =
    discoveredRoutes.length > 0
      ? discoveredRoutes
      : Object.keys(ROUTE_CONFIG).map((route) => ({
          route,
          lastModified: new Date(),
        }));

  // Sort by priority descending so the homepage and primary tour pages appear first
  routesToEmit.sort((a, b) => {
    const prioA = ROUTE_CONFIG[a.route]?.priority ?? 0.7;
    const prioB = ROUTE_CONFIG[b.route]?.priority ?? 0.7;
    return prioB - prioA;
  });

  return routesToEmit.map(({ route, lastModified }) => {
    const config = ROUTE_CONFIG[route] || {};
    const fullUrl = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;

    return {
      url: fullUrl,
      lastModified: lastModified.toISOString(),
      changeFrequency: config.changeFrequency || "weekly",
      priority: config.priority ?? 0.7,
      images: config.images || [`${SITE_URL}/og-image.jpg`],
      alternates: {
        languages: {
          en: fullUrl,
          hi: fullUrl,
          gu: fullUrl,
        },
      },
    };
  });
}
