import { projects } from "@/data/projects";
import { SITE_URL } from "@/data/personalData";

export default function sitemap() {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, priority: 1 },
    ...projects.map((p) => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      lastModified: now,
      priority: 0.8,
    })),
  ];
}
