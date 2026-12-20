// app/projets/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";

import osakaFirstBackground from "@/app/assets/naomi-osaka-1.jpg";
import osakaSecondBackground from "@/app/assets/naomi-osaka-2.jpg";
import Contact from "../components/Contact";

type SkillsFilter =
    | "all"
    | "web-dev"
    | "web-design"
    | "app-dev"
    | "game-dev"
    | "data"
    | "network"
    | "project-management";

type Project = {
    id: string;
    title: string;
    subtitle: string;
    href: string;
    image: StaticImageData;
    imageAlt: string;
    categories: Exclude<SkillsFilter, "all">[];
    tags: string[];
};

const filterButtons: { id: SkillsFilter; label: string }[] = [
    { id: "all", label: "Tous" },
    { id: "web-dev", label: "Développement web" },
    { id: "web-design", label: "Design web" },
    { id: "app-dev", label: "Développement mobile" },
    { id: "game-dev", label: "Jeux vidéo" },
    { id: "data", label: "Data" },
    { id: "network", label: "Réseaux" },
    { id: "project-management", label: "Gestion de projet" },
];

// Ajuste les catégories (tags de filtre) et sous-titres selon chaque projet
const projects: Project[] = [
    {
        id: "zync",
        title: "Zync",
        subtitle: "Automatisation des candidatures",
        href: "/projets/zync",
        image: osakaFirstBackground,
        imageAlt: "Aperçu du projet Zync",
        categories: ["web-dev", "web-design"],
        tags: ["Développement web", "Design web"],
    },
    {
        id: "tennis-clash",
        title: "Tennis Clash Deck",
        subtitle: "Générateur de compositions",
        href: "/projets/tennis-clash",
        image: osakaSecondBackground,
        imageAlt: "Aperçu du projet Tennis Clash Deck",
        categories: ["web-dev", "app-dev", "game-dev"],
        tags: ["Web", "Mobile", "Jeux vidéo"],
    },
    {
        id: "trips-games-paris",
        title: "Trips Games Paris",
        subtitle: "Découverte & parcours thématiques à Paris",
        href: "/projets/trips-games-paris",
        image: osakaFirstBackground,
        imageAlt: "Aperçu du projet Trips Games Paris",
        categories: ["web-dev", "web-design", "project-management"],
        tags: ["Développement web", "Gestion de projet"],
    },
    {
        id: "neocore",
        title: "NeoCore",
        subtitle: "Centralisation des clubs sportifs",
        href: "/projets/neocore",
        image: osakaSecondBackground,
        imageAlt: "Aperçu du projet NeoCore",
        categories: ["web-dev", "data", "project-management"],
        tags: ["Full-Stack", "Data", "Gestion de projet"],
    },
];

export default function ProjetsPage() {
    const [skillsFilter, setSkillsFilter] = useState<SkillsFilter>("all");

    const filteredProjects =
        skillsFilter === "all"
            ? projects
            : projects.filter((project) =>
                  project.categories.includes(skillsFilter),
              );

    return (
        <div className="min-h-screen bg-white text-neutral-900">
            <main className="mx-auto max-w-6xl px-6 pb-20 pt-8 md:px-10 md:pt-12">
                {/* Intro */}
                <section className="max-w-3xl">
                    <h1 className="text-4xl font-extrabold tracking-tight text-black md:text-5xl">
                        Mes projets
                    </h1>
                    <p className="mt-3 text-xl font-semibold text-blue-600">
                        Réalisations académiques &amp; personnelles
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-neutral-700 md:text-lg">
                        Une sélection de projets conçus en développement web,
                        design UI/UX, mobile et gestion de projet. Filtre par
                        domaine pour explorer les réalisations associées.
                    </p>
                </section>

                {/* Filtres par compétence */}
                <section aria-label="Filtrer les projets" className="mt-10">
                    <div className="flex flex-wrap gap-2.5">
                        {filterButtons.map((btn) => {
                            const isActive = skillsFilter === btn.id;
                            return (
                                <button
                                    key={btn.id}
                                    type="button"
                                    onClick={() => setSkillsFilter(btn.id)}
                                    className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition ${
                                        isActive
                                            ? "bg-blue-600 text-white shadow-sm"
                                            : "border border-neutral-300 bg-white text-neutral-700 hover:border-blue-600 hover:text-blue-600"
                                    }`}
                                >
                                    {btn.label}
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Grille des projets */}
                <section className="mt-10">
                    {filteredProjects.length > 0 ? (
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredProjects.map((project) => (
                                <Link
                                    key={project.id}
                                    href={project.href}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-md"
                                >
                                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FEF3C7]/60">
                                        <Image
                                            src={project.image}
                                            alt={project.imageAlt}
                                            fill
                                            className="object-cover transition duration-300 group-hover:scale-105"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between p-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-black transition group-hover:text-blue-600">
                                                {project.title}
                                            </h2>
                                            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                                                {project.subtitle}
                                            </p>
                                        </div>

                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-full border border-amber-200 bg-[#FEF3C7]/80 px-3 py-1 text-xs font-semibold text-neutral-800"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-amber-200/80 bg-[#FEF3C7]/60 p-10 text-center">
                            <p className="text-base font-semibold text-neutral-800">
                                Aucun projet n&apos;est encore rattaché à cette
                                catégorie.
                            </p>
                            <button
                                type="button"
                                onClick={() => setSkillsFilter("all")}
                                className="mt-4 cursor-pointer rounded-lg border-2 border-blue-600 bg-white px-5 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                            >
                                Afficher tous les projets
                            </button>
                        </div>
                    )}
                </section>

                {/* Ton composant Contact */}
                <section id="contact" className="mt-20">
                    <Contact />
                </section>
            </main>
        </div>
    );
}
