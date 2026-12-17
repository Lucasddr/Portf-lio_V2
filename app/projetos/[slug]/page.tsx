import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CircleCheckBig } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { getProjectBySlug, projects, statusLabel } from "../../lib/projects";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        return { title: "Projeto não encontrado | Lucas Dutra" };
    }

    return {
        title: `${project.title} | Lucas Dutra`,
        description: project.description,
        alternates: { canonical: `/projetos/${project.slug}` },
        openGraph: {
            title: `${project.title} | Lucas Dutra`,
            description: project.description,
            images: [project.img],
        },
    };
}

export default async function ProjetoPage({ params }: Props) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const { caseStudy } = project;
    const isLive = project.status === "producao";

    return (
        <main className="min-h-dvh">
            <div className="mx-auto w-full max-w-6xl px-6 py-10 md:px-8 md:py-16">
                <Link
                    href="/projetos"
                    className="inline-flex items-center gap-2 text-(length:--font-sm) text-(--muted) transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-(--accent)"
                >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Todos os projetos
                </Link>

                <header className="mt-8 grid gap-8 md:grid-cols-2 md:items-center">
                    <div className="flex flex-col gap-5">
                        <p className="font-sans text-(length:--font-sm) font-medium uppercase tracking-widest text-(--accent)">
                            {project.projectType}
                        </p>
                        <h1 className="font-display text-(length:--font-4xl) font-bold leading-tight">
                            {project.title}
                        </h1>
                        <p className="flex items-center gap-2 text-(length:--font-sm) text-(--muted)">
                            <span
                                aria-hidden="true"
                                className={`inline-block h-2 w-2 rounded-full ${isLive ? "bg-emerald-400" : "bg-amber-400"}`}
                            />
                            {statusLabel[project.status]}
                        </p>
                        <p className="text-(length:--font-md) text-(--muted)">{project.description}</p>

                        <ul className="flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
                            {project.bullets.map((bullet) => (
                                <li
                                    key={bullet}
                                    className="rounded-lg border border-(--muted)/40 bg-(--muted)/10 px-3 py-1 text-(length:--font-xs) text-(--muted)"
                                >
                                    {bullet}
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-3 pt-2">
                            {project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-2xl bg-(--primary) px-5 py-3 text-(length:--font-sm) font-medium transition-all hover:scale-105 hover:bg-(--primary-dark) focus-visible:outline-2 focus-visible:outline-(--accent)"
                                >
                                    Ver site
                                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </a>
                            )}
                            {project.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-2xl border border-(--muted)/40 px-5 py-3 text-(length:--font-sm) transition-colors hover:border-(--primary) hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-(--accent)"
                                >
                                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                                    Código no GitHub
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="relative aspect-16/10 overflow-hidden rounded-2xl border border-(--border) bg-(--surface-light)">
                        <Image
                            src={project.img}
                            alt={project.imgAlt ?? `Mockup ${project.title}`}
                            fill
                            priority
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover object-top"
                        />
                    </div>
                </header>

                {caseStudy ? (
                    <div className="mt-16 grid gap-10 border-t border-(--border) pt-12 md:grid-cols-[1fr_1.5fr]">
                        <aside className="flex flex-col gap-2">
                            <h2 className="font-display text-(length:--font-lg) font-bold">Meu papel</h2>
                            <p className="text-(length:--font-md) text-(--muted)">{caseStudy.role}</p>
                        </aside>

                        <div className="flex flex-col gap-10">
                            <section className="flex flex-col gap-3">
                                <h2 className="font-display text-(length:--font-lg) font-bold">Contexto</h2>
                                <p className="text-(length:--font-md) leading-relaxed text-(--muted)">{caseStudy.context}</p>
                            </section>

                            <section className="flex flex-col gap-3">
                                <h2 className="font-display text-(length:--font-lg) font-bold">Desafio</h2>
                                <p className="text-(length:--font-md) leading-relaxed text-(--muted)">{caseStudy.challenge}</p>
                            </section>

                            <section className="flex flex-col gap-3">
                                <h2 className="font-display text-(length:--font-lg) font-bold">Solução</h2>
                                <p className="text-(length:--font-md) leading-relaxed text-(--muted)">{caseStudy.solution}</p>
                            </section>

                            <section className="flex flex-col gap-4">
                                <h2 className="font-display text-(length:--font-lg) font-bold">Destaques</h2>
                                <ul className="flex flex-col gap-3">
                                    {caseStudy.highlights.map((item) => (
                                        <li key={item} className="flex gap-3 text-(length:--font-md) text-(--muted)">
                                            <CircleCheckBig className="mt-1 h-5 w-5 shrink-0 text-(--primary)" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>
                    </div>
                ) : (
                    <p className="mt-16 border-t border-(--border) pt-12 text-(length:--font-md) text-(--muted)">
                        Quer um site parecido com este?{" "}
                        <a
                            href="https://wa.me/5548999483625?text=Olá%2C%20vim%20pelo%20seu%20portfólio"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-(--primary) underline underline-offset-4 hover:text-(--accent)"
                        >
                            Vamos conversar
                        </a>
                        .
                    </p>
                )}
            </div>
        </main>
    );
}
