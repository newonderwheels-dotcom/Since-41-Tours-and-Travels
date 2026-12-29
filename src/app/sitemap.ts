import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { INTERNATIONAL_PACKAGES } from "@/data/packages";
import { GERMANY_OPPORTUNITIES } from "@/data/germany";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/packages",
    "/domestic-tours",
    "/visa-services",
    "/germany-opportunities",
    "/ticket-booking",
    "/other-services",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const packageRoutes = INTERNATIONAL_PACKAGES.map((pkg) => ({
    url: `${SITE.url}/packages/${pkg.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const germanyRoutes = GERMANY_OPPORTUNITIES.map((item) => ({
    url: `${SITE.url}/germany-opportunities/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...packageRoutes, ...germanyRoutes];
}
