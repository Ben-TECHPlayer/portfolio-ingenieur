// app/parcours/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

type Category = "formation" | "experience" | "objectif";
type Filter = "tout" | "formation" | "experience";

type TimelineEvent = {
    id: string;
    category: Category;
    categoryLabel: string;
    period: string;
    title: string;
    organization: string;
    location: string;
    description: string;
    tags?: string[];
};

// Les événements sont classés du plus futur / récent au plus ancien.
// Remplace les mentions « à compléter » par tes dates et établissements exacts.
const timelineEvents: TimelineEvent[] = [
    {
        id: "ingenieur-2027",
        category: "objectif",
        categoryLabel: "Objectif",
        period: "Rentrée 2027",
        title: "Cursus ingénieur en apprentissage",
        organization: "École d'ingénieurs",
        location: "France",
        description:
            "Poursuite d'études en alternance pour approfondir l'architecture logicielle, le développement produit et la gestion de projets complexes.",
        tags: ["Apprentissage", "Ingénierie"],
    },
    {
        id: "stage-2027",
        category: "objectif",
        categoryLabel: "Objectif",
        period: "18 janv. – 14 mai 2027",
        title: "Stage en informatique (4 mois)",
        organization: "À pourvoir",
        location: "En Île-de-France ou à l'international",
        description:
            "Recherche d'un stage de fin de BUT pour concevoir des applications web et mobiles de bout en bout au sein d'une équipe technique.",
        tags: ["Full-Stack", "Web / Mobile", "Stage"],
    },
    {
        id: "dev-fullstack",
        category: "experience",
        categoryLabel: "Expérience",
        period: "juin 2026 - août 2026",
        title: "Développeur full-stack",
        organization: "BOINA CHAMSOUDINE Entreprise",
        location: "Azé, Centre-Val de Loire, France",
        description:
            "Conception et développement d'applications web de l'interface utilisateur jusqu'à la logique métier et la gestion des données.",
        tags: ["Développement web", "Full-Stack", "UI/UX"],
    },
    {
        id: "vendeur",
        category: "experience",
        categoryLabel: "Expérience",
        period: "août 2025",
        title: "Vendeur polyvalent",
        organization: "PRIMARK Val d'Europe",
        location: "Serris, Île-de-France, France",
        description:
            "Accueil client, conseil, polyvalence et esprit d'équipe dans un environnement rythmé.",
    },
    {
        id: "but-info",
        category: "formation",
        categoryLabel: "Formation",
        period: "En cours · 3e année",
        title: "BUT Informatique",
        organization: "IUT d'Orsay",
        location: "Orsay, Île-de-France",
        description:
            "Formation universitaire technologique centrée sur le développement web, le design UI/UX, le développement mobile, les bases de données et la gestion de projet.",
        tags: ["Web", "Mobile", "Bases de données", "DevOps"],
    },
    {
        id: "bac-sti2d",
        category: "formation",
        categoryLabel: "Formation",
        period: "2021-2023",
        title: "BAC STI2D",
        organization: "Lycée Modeste Leroy",
        location: "Evreux, Normandie, France",
        description:
            "Baccalauréat Sciences et Technologies de l'Industrie et du Développement Durable, point de départ de mon parcours informatique.",
    },
    {
        id: "boulanger",
        category: "experience",
        categoryLabel: "Expérience",
        period: "déc. 2019",
        title: "Boulanger-pâtissier",
        organization: "La Royale",
        location: "Montreuil-sous-Bois, Île-de-France, France",
        description:
            "Développement de la rigueur, de l'organisation et du sens du travail soigné au quotidien.",
    },
];

const styleByCategory: Record<
    Category,
    { card: string; badge: string; dot: string }
> = {
    formation: {
        card: "border-amber-200/80 bg-[#FEF3C7]/75 hover:border-blue-600",
        badge: "bg-white text-amber-800 border border-amber-300",
        dot: "bg-amber-500",
    },
    experience: {
        card: "border-neutral-200 bg-white shadow-sm hover:border-blue-600",
        badge: "bg-neutral-100 text-neutral-800 border border-neutral-200",
        dot: "bg-neutral-900",
    },
    objectif: {
        card: "border-blue-200 bg-blue-50/80 hover:border-blue-600",
        badge: "bg-blue-600 text-white border border-blue-600",
        dot: "bg-blue-600",
    },
};

export default function ParcoursPage() {
    const [filter, setFilter] = useState<Filter>("tout");

    const filteredEvents =
        filter === "tout"
            ? timelineEvents
            : timelineEvents.filter((event) => event.category === filter);

    return (
        <div className="min-h-screen bg-white text-neutral-900">
            <main className="mx-auto max-w-6xl px-6 pb-20 pt-8 md:px-10 md:pt-12">
                {/* Intro + boutons CV */}
                <section className="max-w-3xl">
                    <h1 className="text-4xl font-extrabold tracking-tight text-black md:text-5xl">
                        Mon parcours
                    </h1>
                    <p className="mt-3 text-xl font-semibold text-blue-600">
                        Frise chronologique : formations, expériences &amp;
                        objectifs
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-neutral-700 md:text-lg">
                        Du BAC STI2D jusqu&apos;à ma troisième année de BUT
                        Informatique à l&apos;IUT d&apos;Orsay, voici les étapes
                        clés qui construisent mon profil de développeur
                        full-stack.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href="/CV_ABOUDOU_Ben-Ali.pdf"
                            download
                            className="rounded-lg border-2 border-blue-600 bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Télécharger mon CV
                        </a>
                        <a
                            href="/CV_ABOUDOU_Ben-Ali.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border-2 border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                        >
                            Consulter mon CV
                        </a>
                    </div>
                </section>

                {/* Filtres de la frise */}
                <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                        {(
                            [
                                { id: "tout", label: "Tout afficher" },
                                { id: "formation", label: "Formations" },
                                { id: "experience", label: "Expériences" },
                            ] as const
                        ).map((btn) => (
                            <button
                                key={btn.id}
                                type="button"
                                onClick={() => setFilter(btn.id)}
                                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                                    filter === btn.id
                                        ? "bg-blue-600 text-white"
                                        : "border border-neutral-300 bg-white text-neutral-700 hover:border-blue-600 hover:text-blue-600"
                                }`}
                            >
                                {btn.label}
                            </button>
                        ))}
                    </div>

                    <Link
                        href="/competences"
                        className="text-sm font-semibold text-blue-600 underline-offset-4 hover:underline"
                    >
                        Voir mes compétences →
                    </Link>
                </div>

                {/* Frise chronologique */}
                <section
                    aria-label="Frise chronologique de mon parcours"
                    className="relative mt-12"
                >
                    {/* Ligne verticale centrale (desktop) / gauche (mobile) */}
                    <div
                        aria-hidden="true"
                        className="absolute left-4 top-0 h-full w-0.5 bg-blue-200 md:left-1/2 md:-translate-x-1/2"
                    />

                    <ol className="space-y-10">
                        {filteredEvents.map((event, index) => {
                            const isLeft = index % 2 === 0;
                            const styles = styleByCategory[event.category];

                            return (
                                <li
                                    key={event.id}
                                    className="relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0"
                                >
                                    {/* Point sur l'axe */}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute left-[9px] top-7 h-4 w-4 rounded-full border-4 border-white shadow-sm md:left-1/2 md:-translate-x-1/2 ${styles.dot}`}
                                    />

                                    {/* Colonne de contenu alternée gauche / droite */}
                                    <div
                                        className={
                                            isLeft
                                                ? "md:col-start-1 md:pr-8"
                                                : "md:col-start-2 md:pl-8"
                                        }
                                    >
                                        <article
                                            className={`rounded-2xl border p-6 transition ${styles.card}`}
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-bold ${styles.badge}`}
                                                >
                                                    {event.categoryLabel}
                                                </span>
                                                <span className="text-xs font-semibold text-neutral-600">
                                                    {event.period}
                                                </span>
                                            </div>

                                            <h2 className="mt-3 text-xl font-bold text-black">
                                                {event.title}
                                            </h2>
                                            <p className="mt-1 text-sm font-semibold text-blue-600">
                                                {event.organization} ·{" "}
                                                {event.location}
                                            </p>

                                            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                                                {event.description}
                                            </p>

                                            {event.tags && (
                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    {event.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-700 ring-1 ring-neutral-200"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </article>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </section>

                {/* CTA de bas de page */}
                <section className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#FEF3C7]/80 p-8 md:flex-row md:items-center md:p-10">
                    <div>
                        <h2 className="text-2xl font-extrabold text-black">
                            Envie de collaborer ensemble ?
                        </h2>
                        <p className="mt-2 text-sm text-neutral-800 md:text-base">
                            Je suis disponible pour un stage de quatre mois du
                            18 janvier au 14 mai 2027, en Île-de-France ou à
                            l&apos;international.
                        </p>
                    </div>
                    <Link
                        href="/#contact"
                        className="shrink-0 rounded-lg border-2 border-blue-600 bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                    >
                        Me contacter
                    </Link>
                </section>
            </main>
        </div>
    );
}
