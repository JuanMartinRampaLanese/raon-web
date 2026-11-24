import type { MetadataRoute } from "next";
import { reglasDeRobots } from "@/aplicacion/seo";

export default function robots(): MetadataRoute.Robots {
  return reglasDeRobots();
}
