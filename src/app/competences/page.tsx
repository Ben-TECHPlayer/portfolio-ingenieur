// app/competences/page.tsx
import Link from "next/link";
import NextLogo from "@/app/assets/next.svg";

type TechItem = {
    name: string;
    badge: string;
    role: string;
    description: string;
    badgeColor: string;
};

type SkillCategory = {
    title: string;
    description: string;
    skills: string[];
};

const idealTechStack: TechItem[] = [
    {
        name: "Next.js",
        // badge: "NX",
        badge: NextLogo,
        role: "Framework Full-Stack",
        description:
            "Rendu hybride (SSR/SSG), App Router, Server Actions et optimisation SEO pour des applications web rapides.",
        badgeColor: "bg-black text-white",
    },
    {
        name: "React",
        badge: "RE",
        role: "Bibliothèque UI",
        description:
            "Création d'interfaces dynamiques, modulaires et réutilisables avec une gestion claire de l'état.",
        badgeColor: "bg-sky-500 text-white",
    },
    {
        name: "TypeScript",
        badge: "TS",
        role: "Typage statique",
        description:
            "Code plus fiable, maintenable et sécurisé grâce au typage fort côté client comme côté serveur.",
        badgeColor: "bg-blue-600 text-white",
    },
    {
        name: "Tailwind CSS",
        badge: "TW",
        role: "Styling utilitaire",
        description:
            "Intégration rapide d'interfaces modernes, cohérentes et entièrement responsive sur tous les écrans.",
        badgeColor: "bg-cyan-500 text-white",
    },
    {
        name: "PostgreSQL",
        badge: "PG",
        role: "Base de données relationnelle",
        description:
            "Modélisation structurée, intégrité des données et requêtes SQL performantes pour des applications évolutives.",
        badgeColor: "bg-indigo-700 text-white",
    },
    {
        name: "Stripe",
        badge: "ST",
        role: "Paiements en ligne",
        description:
            "Intégration de paiements sécurisés, abonnements et webhooks pour des produits SaaS ou e-commerce.",
        badgeColor: "bg-violet-600 text-white",
    },
];

// Ajuste ou complète librement les tags ci-dessous selon tes projets exacts
const currentSkills: SkillCategory[] = [
    {
        title: "Développement web",
        description:
            "Conception de sites vitrines, e-commerce et applications web complètes, de l'interface jusqu'à la logique métier.",
        skills: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "PostgreSQL",
        ],
    },
    {
        title: "Design web",
        description:
            "Création d'interfaces claires, accessibles et pensées pour l'expérience utilisateur (UI/UX).",
        skills: [
            "UI/UX Design",
            "Responsive Design",
            "Maquettage",
            "Tailwind CSS",
        ],
    },
    {
        title: "Développement mobile",
        description:
            "Réalisation d'applications mobiles ergonomiques et orientées usages concrets.",
        skills: ["Conception mobile", "UI mobile", "Logique applicative"],
    },
    {
        title: "Gestion de projet & DevOps",
        description:
            "Organisation du travail, suivi de versions et mise en ligne de projets académiques et personnels.",
        skills: ["Git", "GitHub", "Gestion de projet", "Déploiement web"],
    },
];

export default function CompetencesPage() {
    return (
        <div className="min-h-screen bg-white text-neutral-900">
            <main className="mx-auto max-w-6xl px-6 pb-20 pt-8 md:px-10 md:pt-12">
                {/* Intro */}
                <section className="max-w-3xl">
                    <h1 className="text-4xl font-extrabold tracking-tight text-black md:text-5xl">
                        Compétences
                    </h1>
                    <p className="mt-3 text-xl font-semibold text-blue-600">
                        Tech Stack idéale & savoir-faire
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-neutral-700 md:text-lg">
                        Étudiant en troisième année de BUT Informatique, je
                        combine une stack moderne orientée produit avec des
                        bases solides acquises en développement web, design
                        UI/UX, mobile et gestion de projet.
                    </p>
                </section>

                {/* Section 1 : Ma Tech Stack idéale */}
                <section id="tech-stack" className="mt-16">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="text-3xl font-extrabold tracking-tight text-black">
                                Ma Tech Stack idéale
                            </h2>
                            <p className="mt-2 text-sm text-neutral-600 md:text-base">
                                Les technologies que je privilégie pour
                                concevoir des applications web robustes,
                                modernes et prêtes pour la production.
                            </p>
                        </div>
                        <Link
                            href="/projets"
                            className="rounded-lg border-2 border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                        >
                            Voir mes projets
                        </Link>
                    </div>

                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {idealTechStack.map((tech) => (
                            <article
                                key={tech.name}
                                className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-[#FEF3C7]/70 p-6 transition hover:-translate-y-0.5 hover:border-blue-600"
                            >
                                <div>
                                    <div className="flex items-center gap-3">
                                        <span
                                            className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-extrabold tracking-wide ${tech.badgeColor}`}
                                        >
                                            {tech.badge}
                                        </span>
                                        <div>
                                            <h3 className="text-lg font-bold text-black">
                                                {tech.name}
                                            </h3>
                                            <p className="text-xs font-semibold text-blue-600">
                                                {tech.role}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-4 text-sm leading-relaxed text-neutral-800">
                                        {tech.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Section 2 : Les compétences que j'ai */}
                <section id="mes-competences" className="mt-20">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="text-3xl font-extrabold tracking-tight text-black">
                                Les compétences que j&apos;ai
                            </h2>
                            <p className="mt-2 text-sm text-neutral-600 md:text-base">
                                Les domaines dans lesquels j&apos;interviens au
                                fil de mes projets académiques, personnels et
                                professionnels.
                            </p>
                        </div>
                        <Link
                            href="/parcours"
                            className="rounded-lg border-2 border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                        >
                            Voir mon parcours
                        </Link>
                    </div>

                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {currentSkills.map((category) => (
                            <article
                                key={category.title}
                                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:border-blue-600/50"
                            >
                                <h3 className="text-xl font-bold text-black">
                                    {category.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                                    {category.description}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* CTA de bas de page */}
                <section className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#FEF3C7]/80 p-8 md:flex-row md:items-center md:p-10">
                    <div>
                        <h2 className="text-2xl font-extrabold text-black">
                            Intéressé par mon profil ?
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
