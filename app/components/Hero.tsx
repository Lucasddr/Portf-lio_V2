"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Techs } from "./Techs";
import CodeCard from "./CodeCard";
import { Counter } from "./Motion";
import { projects } from "../lib/projects";

const WHATSAPP_URL = "https://wa.me/5548999483625?text=Olá%2C%20vim%20pelo%20seu%20portfólio";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)";
const ease = [0.22, 1, 0.36, 1] as const;

const rotatingWords = ["sites", "sistemas", "lojas online", "landing pages"];

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } },
};

const chips = [
  { label: "Next.js", pos: "-top-4 -left-4", delay: 0 },
  { label: "Spring Boot", pos: "top-1/3 -right-6", delay: 0.6 },
  { label: "PostgreSQL", pos: "bottom-16 -left-8", delay: 1.2 },
  { label: "Mercado Pago", pos: "-bottom-4 right-6", delay: 1.8 },
];

export default function Hero() {
  return (
    <section id="hero" className="relative isolate flex min-h-[calc(100svh-4rem)] scroll-mt-16 flex-col overflow-hidden">
      <AmbientGlow />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-6 py-20 md:grid-cols-[1.15fr_1fr] md:px-8">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-7">
          <motion.p variants={rise} className="inline-flex w-fit items-center gap-2 rounded-full border border-(--border) bg-(--surface-light)/60 px-3.5 py-1.5 text-(length:--font-xs) text-(--muted)">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Disponível para novos projetos
          </motion.p>

          <h1 className="font-display text-(length:--font-5xl) font-bold leading-[1.02] tracking-tight md:text-(length:--font-4xl) lg:text-[clamp(3rem,6.4vw,5.5rem)]">
            <motion.span variants={rise} className="block">
              Crio
            </motion.span>
            <motion.span variants={rise} className="block h-[1.2em] overflow-hidden">
              <RotatingWord />
            </motion.span>
            <motion.span variants={rise} className="block">
              que funcionam de verdade.
            </motion.span>
          </h1>

          <motion.p variants={rise} className="max-w-xl text-(length:--font-md) leading-relaxed text-(--muted)">
            Desenvolvo do planejamento à entrega: interface, API, banco de dados e deploy. Código limpo, rápido em
            qualquer tela e pensado para vender ou facilitar a rotina do seu negócio.
          </motion.p>

          <motion.div variants={rise} className="flex flex-col gap-3 sm:flex-row">
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-(--primary) px-6 py-3.5 text-(length:--font-sm) font-medium shadow-[0_12px_40px_-12px_var(--primary)] transition-colors hover:bg-(--primary-dark) ${focusRing}`}
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              Falar no WhatsApp
            </motion.a>
            <motion.a
              href="#projetos"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-(--border) px-6 py-3.5 text-(length:--font-sm) transition-colors hover:border-(--muted) ${focusRing}`}
            >
              Ver projetos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </motion.a>
          </motion.div>

          <motion.p variants={rise} className="text-(length:--font-sm) text-(--muted)">
            Mais de <Counter to={2} suffix="+" /> anos de experiência · <Counter to={projects.length} /> projetos no
            portfólio
          </motion.p>

          {/* No celular, os chips aparecem em linha, também animados */}
          <div className="flex flex-wrap gap-2 md:hidden">
            {chips.map((chip) => (
              <motion.span
                key={chip.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: [0, -5, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.9 + chip.delay },
                  y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: chip.delay },
                }}
                className="rounded-full border border-(--primary)/40 bg-(--surface-light)/70 px-3 py-1 text-(length:--font-xs) text-(--accent)"
              >
                {chip.label}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <div className="relative hidden md:block">
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            className="relative overflow-hidden rounded-2xl border border-(--border) bg-(--surface-light)/70 shadow-[0_30px_80px_-30px_rgba(139,92,246,0.45)]"
          >
            <CodeCard />
          </motion.div>

          {chips.map((chip) => (
            <motion.span
              key={chip.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.9 + chip.delay },
                scale: { duration: 0.5, delay: 0.9 + chip.delay },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: chip.delay },
              }}
              className={`absolute ${chip.pos} rounded-full border border-(--primary)/40 bg-(--background)/85 px-3.5 py-1.5 text-(length:--font-xs) text-(--accent) shadow-lg backdrop-blur`}
            >
              {chip.label}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="relative border-y border-(--border)">
        <div className="mx-auto w-full max-w-6xl px-6 py-8 md:px-8">
          <p className="mb-5 text-(length:--font-xs) uppercase tracking-widest text-(--muted)">Tecnologias</p>
          <div
            className="relative w-full overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            }}
          >
            <div className="tech-track flex w-max items-center gap-10 py-2">
              <Techs />
              <Techs />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

/** Palavra que troca sozinha, com subida suave. */
function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % rotatingWords.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <span className="sr-only">{rotatingWords[0]}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={rotatingWords[index]}
          aria-hidden="true"
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease }}
          className="inline-block text-shimmer whitespace-nowrap"
        >
          {rotatingWords[index]}
        </motion.span>
      </AnimatePresence>
    </>
  );
}

/** Duas luzes que percorrem a hero sozinhas, em trajetórias diferentes. Não dependem de mouse ou toque. */
function AmbientGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute top-[10%] left-[5%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28),transparent_65%)]"
        animate={{ x: ["0%", "60%", "10%", "0%"], y: ["0%", "25%", "60%", "0%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[30%] right-[0%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(196,181,253,0.18),transparent_65%)]"
        animate={{ x: ["0%", "-50%", "-10%", "0%"], y: ["0%", "-30%", "20%", "0%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
