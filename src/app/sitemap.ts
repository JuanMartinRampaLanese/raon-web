import type { MetadataRoute } from "next";
import { entradasDelSitemap } from "@/aplicacion/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return entradasDelSitemap(new Date());
}
