import rawProjects from "@/app/Data/projects.json";
import type { Projects } from "@/app/Types/Types";

export const projects = rawProjects as Projects[];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string) {
    return projects.find((project) => project.slug === slug);
}

export const statusLabel: Record<Projects["status"], string> = {
    producao: "Em produção",
    desenvolvimento: "Em desenvolvimento",
};
