"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useScroll, type Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

/** Revela o conteúdo quando ele entra na tela (uma vez). */
export function Reveal({
    children,
    delay = 0,
    className,
    id,
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
    id?: string;
}) {
    return (
        <motion.div
            id={id}
            className={className}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay }}
        >
            {children}
        </motion.div>
    );
}

/** Conta de 0 até `to` quando entra na tela. */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });

    useEffect(() => {
        if (!inView || !ref.current) return;

        const node = ref.current;
        const controls = animate(0, to, {
            duration: 1.4,
            ease,
            onUpdate: (value) => {
                node.textContent = `${Math.round(value)}${suffix}`;
            },
        });

        return () => controls.stop();
    }, [inView, to, suffix]);

    return (
        <span ref={ref} aria-label={`${to}${suffix}`}>
            {`0${suffix}`}
        </span>
    );
}

/** Blob de luz suave que flutua atrás do conteúdo. */
export function FloatingGlow({ className }: { className?: string }) {
    return (
        <motion.div
            aria-hidden="true"
            className={`pointer-events-none absolute rounded-full bg-(--primary)/20 blur-3xl ${className ?? ""}`}
            animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.08, 0.96, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
    );
}

/** Barra de progresso de leitura no topo da página. */
export function ScrollProgress() {
    const { scrollYProgress } = useScroll();

    return (
        <motion.div
            aria-hidden="true"
            className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left bg-linear-to-r from-(--primary) to-(--accent)"
            style={{ scaleX: scrollYProgress }}
        />
    );
}
