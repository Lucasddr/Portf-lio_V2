import type { MetadataRoute } from "next";
import { projects } from "./lib/projects";

const siteUrl = "https://lucasdutra.dev";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    return [
        { url: siteUrl, lastModified: now },
        { url: `${siteUrl}/projetos`, lastModified: now },
        ...projects.map((project) => ({
            url: `${siteUrl}/projetos/${project.slug}`,
            lastModified: now,
        })),
    ];
}
