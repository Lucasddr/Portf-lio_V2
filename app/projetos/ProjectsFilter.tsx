"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProjectsCard from "../components/Projects";
import type { Projects, ProjectCategory } from "../Types/Types";

const filters: ("Todos" | ProjectCategory)[] = ["Todos", "Full Stack", "Landing Page"];

export default function ProjectsFilter({ data }: { data: Projects[] }) {
    const [active, setActive] = useState<(typeof filters)[number]>("Todos");

    const visible = useMemo(
        () => (active === "Todos" ? data : data.filter((project) => project.projectType === active)),
        [active, data],
    );

    return (
        <div className="flex flex-col gap-8">
            <div role="group" aria-label="Filtrar projetos por tipo" className="flex flex-wrap gap-2">
                {filters.map((filter) => {
                    const isActive = filter === active;
                    return (
                        <button
                            key={filter}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setActive(filter)}
                            className={`rounded-full border px-4 py-2 text-(length:--font-sm) transition-colors focus-visible:outline-2 focus-visible:outline-(--accent) ${
                                isActive
                                    ? "border-(--foreground) bg-(--foreground) text-(--background)"
                                    : "border-(--border) text-(--muted) hover:border-(--muted) hover:text-(--foreground)"
                            }`}
                        >
                            {filter}
                        </button>
                    );
                })}
            </div>

            <p className="text-(length:--font-sm) text-(--muted)" aria-live="polite">
                {visible.length} {visible.length === 1 ? "projeto" : "projetos"}
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                    {visible.map((project) => (
                        <motion.div
                            key={project.slug}
                            layout
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.35 }}
                        >
                            <ProjectsCard projects={project} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
