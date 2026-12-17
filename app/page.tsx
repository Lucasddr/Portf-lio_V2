"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, ArrowRight, X, Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useState, useEffect } from "react";
import { MotionConfig, motion, type Variants } from "motion/react";
import CertificatesList from "./components/CertificatesList";
import ProjectsList from "./components/ProjectsList";
import NavMenu from "./components/NavMenu";
import Hero from "./components/Hero";
import { FloatingGlow, Reveal, ScrollProgress } from "./components/Motion";
import certificates from "@/app/Data/certificates.json";
import { featuredProjects, projects } from "./lib/projects";

const WHATSAPP_URL = "https://wa.me/5548999483625?text=Olá%2C%20vim%20pelo%20seu%20portfólio";

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#certificados", label: "Certificações" },
  { href: "#contato", label: "Contato" },
];

const container = "mx-auto w-full max-w-6xl px-6 md:px-8";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)";

const listStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const listItem: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [certificatesOpen, setCertificatesOpen] = useState(false);

  /* Trava o scroll com o menu aberto */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* Esconde o header ao descer e mostra ao subir */
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 0 || currentScrollY < lastScrollY) {
        setShowHeader(true);
      } else if (currentScrollY > lastScrollY) {
        setShowHeader(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />

      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-(--primary) focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-30 border-b border-(--border) bg-(--background)/80 backdrop-blur-md transition-transform duration-300 ${
          showHeader || isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className={`${container} flex h-16 items-center justify-between`}>
          <a href="#hero" className={`flex items-center gap-3 rounded-md ${focusRing}`} aria-label="Lucas Dutra, início">
            <Image src="/ld-logo-compact-d.svg" alt="" width={44} height={33} className="h-auto w-11" />
            <span className="font-display text-(length:--font-md) font-bold">Lucas Dutra</span>
          </a>

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-8 text-(length:--font-sm) text-(--muted)">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={`transition-colors hover:text-(--foreground) ${focusRing}`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className={`relative flex h-10 w-10 items-center justify-center rounded-lg border border-(--border) md:hidden ${focusRing}`}
            aria-label={isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu
              aria-hidden="true"
              className={`absolute h-5 w-5 transition-all duration-300 ${
                isOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              aria-hidden="true"
              className={`absolute h-5 w-5 transition-all duration-300 ${
                isOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
              }`}
            />
          </button>
        </div>
      </header>

      <NavMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />

      <main id="conteudo" className="pt-16">
        <Hero />

        {/* SOBRE */}
        <section id="sobre" className="scroll-mt-16 py-20 md:py-28">
          <div className={`${container} grid gap-12 md:grid-cols-2 md:gap-20`}>
            <Reveal className="flex flex-col gap-5">
              <SectionLabel>Sobre</SectionLabel>
              <h2 className="font-display text-(length:--font-2xl) font-bold leading-tight">
                Gosto de código que resolve problemas reais.
              </h2>
            </Reveal>

            <div className="flex flex-col gap-8">
              <Reveal delay={0.1}>
                <p className="text-(length:--font-md) leading-relaxed text-(--muted)">
                  Tenho mais de dois anos de experiência criando sites, landing pages e sistemas. Cuido do projeto de
                  ponta a ponta: entendo o negócio, modelo os dados, desenvolvo a interface e a API, e acompanho o
                  deploy.
                </p>
              </Reveal>

              <motion.ul
                variants={listStagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="flex flex-col gap-4 border-t border-(--border) pt-8 text-(length:--font-md) text-(--muted)"
              >
                {[
                  "Projetos completos, do front-end ao back-end",
                  "Interfaces responsivas, rápidas e acessíveis",
                  "Código organizado, testado e fácil de evoluir",
                  "Comunicação direta e combinados claros",
                ].map((item) => (
                  <motion.li key={item} variants={listItem} className="flex gap-3">
                    <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-(--primary)" />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="scroll-mt-16 border-t border-(--border) py-20 md:py-28">
          <div className={container}>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <Reveal className="flex flex-col gap-4">
                <SectionLabel>Projetos</SectionLabel>
                <h2 className="font-display text-(length:--font-2xl) font-bold leading-tight">Trabalhos recentes</h2>
                <p className="max-w-xl text-(length:--font-md) text-(--muted)">
                  Sistemas completos, lojas e sites para negócios reais. Os estudos de caso mostram o contexto e as
                  decisões técnicas de cada um.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <Link
                  href="/projetos"
                  className={`group inline-flex shrink-0 items-center gap-2 rounded-xl border border-(--border) px-5 py-3 text-(length:--font-sm) transition-colors hover:border-(--muted) ${focusRing}`}
                >
                  Todos os projetos
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="pt-12">
              <ProjectsList data={featuredProjects} />
            </Reveal>
          </div>
        </section>

        {/* CERTIFICADOS */}
        <section id="certificados" className="scroll-mt-16 border-t border-(--border) py-20 md:py-28">
          <div className={container}>
            <Reveal className="flex flex-col">
              <SectionLabel>Formação</SectionLabel>
              <h2 className="mt-4 font-display text-(length:--font-2xl) font-bold leading-tight">Certificações</h2>
            </Reveal>

            <div
              className={`relative mt-10 overflow-hidden transition-[max-height] duration-700 ease-in-out ${
                certificatesOpen ? "max-h-[3000px]" : "max-h-[26rem]"
              }`}
            >
              <CertificatesList data={certificates} />
              {!certificatesOpen && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-(--background) to-transparent"
                />
              )}
            </div>

            <div className="flex justify-center pt-6">
              <button
                type="button"
                aria-expanded={certificatesOpen}
                onClick={() => setCertificatesOpen(!certificatesOpen)}
                className={`rounded-xl border border-(--border) px-5 py-2.5 text-(length:--font-sm) transition-colors hover:border-(--muted) ${focusRing}`}
              >
                {certificatesOpen ? "Ver menos" : "Ver todas"}
              </button>
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="relative scroll-mt-16 overflow-hidden border-t border-(--border) py-20 md:py-28">
          <FloatingGlow className="-bottom-40 left-1/2 h-96 w-96 -translate-x-1/2 opacity-50" />
          <div className={`${container} relative flex flex-col items-center gap-8 text-center md:flex-row md:items-end md:justify-between md:text-left`}>
            <Reveal className="flex max-w-xl flex-col items-center gap-5 md:items-start">
              <SectionLabel>Contato</SectionLabel>
              <h2 className="font-display text-(length:--font-xl) font-bold leading-tight">Tem um projeto em mente?</h2>
              <p className="text-(length:--font-md) text-(--muted)">
                Estou disponível para projetos freelance e oportunidades de trabalho. Me conta o que você precisa.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="flex flex-col items-center gap-3 sm:flex-row">
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-(--primary) px-6 py-3.5 text-(length:--font-sm) font-medium shadow-[0_10px_30px_-10px_var(--primary)] transition-colors hover:bg-(--primary-dark) ${focusRing}`}
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                Falar no WhatsApp
              </motion.a>
              <motion.a
                href="mailto:lucas.word.dutra@gmail.com"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-(--border) px-6 py-3.5 text-(length:--font-sm) transition-colors hover:border-(--muted) ${focusRing}`}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Enviar e-mail
              </motion.a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-(--border)">
        <div className={`${container} grid gap-10 py-14 text-center md:grid-cols-[1.2fr_1fr_1fr] md:text-left`}>
          <div className="flex flex-col items-center gap-4 md:items-start">
            <span className="font-display text-(length:--font-md) font-bold">Lucas Dutra</span>
            <p className="max-w-xs text-(length:--font-sm) text-(--muted)">Desenvolvedor Full Stack.</p>
            <div className="flex justify-center gap-2 md:justify-start">
              {[
                { href: "https://github.com/Lucasddr/", label: "GitHub", Icon: FaGithub },
                { href: "https://www.linkedin.com/in/lucasdutradev", label: "LinkedIn", Icon: FaLinkedin },
                { href: "https://www.instagram.com/l.u_ddr", label: "Instagram", Icon: FaInstagram },
              ].map(({ href, label, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -2 }}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border border-(--border) text-(--muted) transition-colors hover:text-(--foreground) ${focusRing}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>

          <nav aria-label="Rodapé" className="flex flex-col items-center gap-3 text-(length:--font-sm) md:items-start">
            <span className="text-(--foreground)">Navegação</span>
            <a href="#hero" className="text-(--muted) transition-colors hover:text-(--foreground)">Início</a>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-(--muted) transition-colors hover:text-(--foreground)">
                {link.label}
              </a>
            ))}
            <Link href="/projetos" className="text-(--muted) transition-colors hover:text-(--foreground)">Todos os projetos</Link>
          </nav>

          <div className="flex flex-col items-center gap-3 text-(length:--font-sm) text-(--muted) md:items-start">
            <span className="text-(--foreground)">Contato</span>
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              lucas.word.dutra@gmail.com
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              (48) 99948-3625
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              Santa Catarina, Brasil
            </p>
          </div>
        </div>

        <div className="border-t border-(--border)">
          <p className={`${container} py-6 text-center text-(length:--font-xs) text-(--muted) md:text-left`}>
            © {new Date().getFullYear()} Lucas Dutra. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </MotionConfig>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-(length:--font-xs) uppercase tracking-widest text-(--primary-light)">{children}</p>;
}
