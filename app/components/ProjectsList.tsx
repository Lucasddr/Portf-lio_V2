"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Projects, ProjectsListProps } from "../Types/Types";
import ProjectsCard from "./Projects";

const INTERVAL_MS = 3500;

export default function ProjectsList({ data }: ProjectsListProps) {
    return (
        <>
            <div className="md:hidden">
                <ProjectsCarousel data={data} />
            </div>

            <div className="hidden md:block">
                <ProjectsGrid data={data} />
            </div>
        </>
    );
}

/**
 * Vitrine em carrossel infinito no mobile, no padrão da vitrine do site de açaí:
 * o nome do projeto aparece gigante ao fundo, os cards deslizam à frente e o
 * autoplay pausa no toque, no hover e no foco. Setas, bolinhas e swipe sempre funcionam.
 *
 * Loop infinito: a faixa tem um clone do último card antes do primeiro e um clone
 * do primeiro depois do último. Ao chegar num clone, a faixa volta para o card real
 * correspondente sem animação, então o movimento nunca tem fim visível.
 */
function ProjectsCarousel({ data }: ProjectsListProps) {
    const reduce = useReducedMotion();
    const n = data.length;

    // pos: posição na faixa (0 = clone do último, 1..n = cards reais, n+1 = clone do primeiro)
    const [pos, setPos] = useState(1);
    const [instant, setInstant] = useState(false); // desliga a transição só no salto do loop
    const [paused, setPaused] = useState(false); // pausa manual (botão)
    const [hover, setHover] = useState(false);
    const touchX = useRef<number | null>(null);

    const playing = !paused && !hover && !reduce && n > 1;
    const activeIdx = ((pos - 1) % n + n) % n; // índice real do card atual

    // Não avança além do clone: enquanto o loop não volta, os cliques esperam
    const next = () => setPos((p) => (p >= n + 1 ? p : p + 1));
    const prev = () => setPos((p) => (p <= 0 ? p : p - 1));
    const goTo = (i: number) => setPos(i + 1);

    // Reativa a transição um frame depois do salto invisível
    useEffect(() => {
        if (!instant) return;
        const id = requestAnimationFrame(() => requestAnimationFrame(() => setInstant(false)));
        return () => cancelAnimationFrame(id);
    }, [instant]);

    // Quando a faixa para num clone, espera a animação terminar e volta ao card real, sem animação
    useEffect(() => {
        if (pos >= 1 && pos <= n) return;
        const real = ((((pos - 1) % n) + n) % n) + 1;
        const t = setTimeout(() => {
            setInstant(true);
            setPos(real);
        }, 750);
        return () => clearTimeout(t);
    }, [pos, n]);

    useEffect(() => {
        if (!playing) return;
        const t = setInterval(next, INTERVAL_MS);
        return () => clearInterval(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [playing, n]);

    const track = [data[n - 1], ...data, data[0]].filter(Boolean) as Projects[];
    const cur = data[activeIdx];
    if (!cur) return null;

    return (
        <section
            aria-roledescription="carrossel"
            aria-label="Projetos em destaque"
            className="relative overflow-hidden py-4"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onFocus={() => setHover(true)}
            onBlur={() => setHover(false)}
        >
            <div
                className="relative h-[30rem] [--g:1rem] [--w:min(76vw,19rem)]"
                onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
                onTouchEnd={(e) => {
                    if (touchX.current === null) return;
                    const dx = e.changedTouches[0].clientX - touchX.current;
                    touchX.current = null;
                    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
                }}
            >
                {/* Nome do projeto gigante ao fundo (decorativo) */}
                <p
                    key={cur.slug}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center font-display text-[clamp(3.5rem,18vw,6rem)] font-black uppercase leading-none tracking-tight text-(--foreground)/[0.07]"
                >
                    {cur.title}
                </p>

                <ul
                    className={`absolute bottom-0 left-1/2 top-0 flex items-stretch ease-[cubic-bezier(.22,1,.36,1)] ${
                        instant ? "transition-none" : "transition-transform duration-700 motion-reduce:transition-none"
                    }`}
                    style={{
                        gap: "var(--g)",
                        transform: `translateX(calc(var(--w) / -2 - ${pos} * (var(--w) + var(--g))))`,
                    }}
                >
                    {track.map((project: Projects, k) => {
                        const on = k === pos;
                        return (
                            <li
                                key={`${project.slug}-${k}`}
                                inert={!on}
                                onClick={() => !on && setPos(k)}
                                className={`h-full w-[var(--w)] shrink-0 ${
                                    instant ? "transition-none" : "transition duration-700 motion-reduce:transition-none"
                                } ${on ? "scale-100 opacity-100" : "scale-90 cursor-pointer opacity-40"}`}
                            >
                                <div className={`h-full ${on ? "" : "pointer-events-none"}`}>
                                    <ProjectsCard projects={project} />
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {n > 1 && (
                <div className="relative z-10 mt-5 flex items-center justify-center">
                    {/* Setas e bolinhas juntas, no centro */}
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={prev}
                            aria-label="Projeto anterior"
                            className="grid size-10 place-items-center rounded-full border border-(--border) transition hover:bg-(--foreground) hover:text-(--background)"
                        >
                            <ChevronLeft className="size-5" />
                        </button>
                        <ul className="flex items-center gap-1">
                            {data.map((project, i) => (
                                <li key={`${project.slug}-dot`}>
                                    <button
                                        type="button"
                                        onClick={() => goTo(i)}
                                        aria-label={`Ver ${project.title}`}
                                        aria-current={i === activeIdx}
                                        className="grid size-6 place-items-center"
                                    >
                                        <span
                                            className={`block h-2 rounded-full bg-(--foreground) transition-all ${
                                                i === activeIdx ? "w-6" : "w-2 opacity-35"
                                            }`}
                                        />
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <button
                            type="button"
                            onClick={next}
                            aria-label="Próximo projeto"
                            className="grid size-10 place-items-center rounded-full border border-(--border) transition hover:bg-(--foreground) hover:text-(--background)"
                        >
                            <ChevronRight className="size-5" />
                        </button>
                    </div>

                    {/* Pausa ao lado do seletor, fora do centro para não desalinhar as bolinhas */}
                    {!reduce && (
                        <button
                            type="button"
                            onClick={() => setPaused((p) => !p)}
                            aria-label={paused ? "Retomar rotação automática" : "Pausar rotação automática"}
                            className="absolute right-5 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-(--border) transition hover:bg-(--foreground) hover:text-(--background)"
                        >
                            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
                        </button>
                    )}
                </div>
            )}

            {/* Legenda do projeto atual */}
            <div className="relative z-10 mx-auto mt-4 px-5 text-center" aria-live={playing ? "off" : "polite"}>
                <p className="text-xl font-bold text-(--foreground)">{cur.title}</p>
                <p className="mt-1 text-sm text-(--muted)">{cur.projectType}</p>
            </div>
        </section>
    );
}

function ProjectsGrid({ data }: ProjectsListProps) {
    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {data.map((project: Projects) => (
                <div key={project.slug}>
                    <ProjectsCard projects={project} />
                </div>
            ))}
        </div>
    );
}
