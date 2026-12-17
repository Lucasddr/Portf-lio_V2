import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "motion/react";
import { ProjectsProps } from "../Types/Types";
import { statusLabel } from "../lib/projects";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)";

export default function ProjectsCard({ projects }: ProjectsProps) {
    const isLive = projects.status === "producao";

    return (
        <motion.article
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-(--border) bg-(--surface-light)/40 transition-colors duration-300 hover:border-(--primary)/50"
        >
            <Link
                href={`/projetos/${projects.slug}`}
                className={`relative block aspect-16/10 overflow-hidden bg-(--surface) ${focusRing}`}
                aria-label={`Ver estudo de caso: ${projects.title}`}
            >
                <Image
                    src={projects.img}
                    alt={projects.imgAlt ?? `Mockup ${projects.title}`}
                    fill
                    sizes="(min-width: 1280px) 384px, (min-width: 768px) 50vw, 90vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
            </Link>

            <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-(length:--font-lg) font-bold leading-tight">{projects.title}</h3>
                        <span className="shrink-0 text-(length:--font-xs) text-(--muted)">{projects.projectType}</span>
                    </div>
                    <p className="flex items-center gap-2 text-(length:--font-xs) text-(--muted)">
                        <span
                            aria-hidden="true"
                            className={`inline-block h-1.5 w-1.5 rounded-full ${isLive ? "bg-emerald-400" : "bg-amber-400"}`}
                        />
                        {statusLabel[projects.status]}
                    </p>
                </div>

                <p className="line-clamp-3 text-(length:--font-sm) leading-relaxed text-(--muted)">
                    {projects.description}
                </p>

                <ul className="flex flex-wrap gap-x-3 gap-y-1 text-(length:--font-xs) text-(--muted)">
                    {projects.bullets.map((bullet) => (
                        <li key={bullet} className="after:ml-3 after:content-['·'] last:after:content-none">
                            {bullet}
                        </li>
                    ))}
                </ul>

                <div className="mt-auto flex flex-col items-center gap-3 border-t border-(--border) pt-4 text-center text-(length:--font-sm)">
                    <Link
                        href={`/projetos/${projects.slug}`}
                        className={`inline-flex items-center gap-1 font-medium text-(--primary-light) transition-colors hover:text-(--accent) ${focusRing}`}
                    >
                        Estudo de caso
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                    {projects.link && (
                        <a
                            href={projects.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1 text-(--muted) transition-colors hover:text-(--foreground) ${focusRing}`}
                        >
                            Ver site
                        </a>
                    )}

                    {projects.github && (
                        <a
                            href={projects.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Código de ${projects.title} no GitHub`}
                            className={`inline-flex items-center gap-1.5 text-(--muted) transition-colors hover:text-(--foreground) ${focusRing}`}
                        >
                            <FaGithub className="h-4 w-4" aria-hidden="true" />
                            Código
                        </a>
                    )}
                    </div>
                </div>
            </div>
        </motion.article>
    );
}
