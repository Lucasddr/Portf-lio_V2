import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "../lib/projects";
import ProjectsFilter from "./ProjectsFilter";

export const metadata: Metadata = {
    title: "Projetos | Lucas Dutra",
    description:
        "Sites, landing pages e sistemas full stack desenvolvidos por Lucas Dutra, com estudos de caso detalhados.",
    alternates: {
        canonical: "/projetos",
    },
};

export default function ProjetosPage() {
    return (
        <main className="min-h-dvh">
            <div className="mx-auto w-full max-w-6xl px-6 py-10 md:px-8 md:py-16">
                <Link
                    href="/#projetos"
                    className="inline-flex items-center gap-2 text-(length:--font-sm) text-(--muted) transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-(--accent)"
                >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Voltar ao início
                </Link>

                <header className="mt-8 flex flex-col gap-4 border-b border-(--border) pb-10">
                    <p className="font-sans text-(length:--font-sm) font-medium uppercase tracking-widest text-(--accent)">
                        Portfólio
                    </p>
                    <h1 className="font-display text-(length:--font-4xl) font-bold leading-tight">
                        Todos os <span className="text-(--primary)">projetos</span>
                    </h1>
                    <p className="max-w-2xl text-(length:--font-md) text-(--muted)">
                        Sites, landing pages e sistemas que desenvolvi. Nos estudos de caso, conto o contexto, o desafio e as decisões técnicas de cada projeto.
                    </p>
                </header>

                <section className="pt-10" aria-label="Lista de projetos">
                    <ProjectsFilter data={projects} />
                </section>
            </div>
        </main>
    );
}
