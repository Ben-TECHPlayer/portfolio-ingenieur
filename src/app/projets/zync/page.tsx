// "use client";
import Link from "next/link";

export const metadata = {
    title: "Étude de cas : Zync | Ben-Ali Aboudou",
    description:
        "Automatisation et centralisation du suivi de candidatures pour supprimer la redondance de la saisie manuelle.",
};

export default function ZyncCaseStudy() {
    return (
        <div className="min-h-screen bg-[#d6feff] text-black">
            <main className="max-w-4xl mx-auto px-6 pt-28 pb-20 space-y-14">
                {/* En-tête du projet */}
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-[#007BFF] tracking-tight">
                        Zync
                    </h1>
                    <p className="text-xl text-black leading-relaxed font-medium">
                        Automatisation et centralisation du processus de
                        candidature pour éliminer la saisie manuelle redondante.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                        {[
                            "TypeScript",
                            "Node.js",
                            "React",
                            "Tailwind CSS",
                            "Automatisation",
                            "Productivité",
                        ].map((tag) => (
                            <span
                                key={tag}
                                className="text-xs font-medium px-3 py-1 rounded-md bg-white border border-[#007BFF] text-[#007BFF]"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* 1. Synthèse & Contexte */}
                <section className="space-y-4 border-t border-black/90 pt-8">
                    <h2 className="text-2xl font-bold text-[#007BFF] tracking-tight">
                        Contexte & Problématique
                    </h2>
                    <p className="text-black leading-relaxed">
                        La recherche d'emploi et de stage est une période
                        exigeante où les candidats passent un temps considérable
                        à répéter les mêmes actions : saisir manuellement leurs
                        informations sur de multiples plateformes de
                        recrutement, reformuler des lettres d'accompagnement et
                        tenter de maintenir un tableau de bord à jour.
                    </p>
                    <div className="p-5 rounded-xl bg-[#007BFF]">
                        <h3 className="text-base font-semibold text-white mb-1">
                            Objectif d'ingénierie
                        </h3>
                        <p className="text-sm text-white">
                            Concevoir une solution qui élimine les tâches
                            manuelles à faible valeur ajoutée, standardise le
                            stockage des données de candidature et offre un
                            suivi d'avancement clair en temps réel.
                        </p>
                    </div>
                </section>

                {/* 2. Architecture et Fonctionnalités Clés */}
                <section className="space-y-4 border-t border-black pt-8">
                    <h2 className="text-2xl font-bold text-[#007BFF] tracking-tight">
                        2. Architecture et Fonctionnalités
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-5 rounded-xl bg-[#007BFF] border border-black space-y-2">
                            <h3 className="font-semibold text-white">
                                Centralisation du profil candidat
                            </h3>
                            <p className="text-sm text-white">
                                Modélisation d'un référentiel unique
                                (coordonnées, parcours, compétences clés,
                                variantes de CV) pour alimenter les candidatures
                                sans ressaisie.
                            </p>
                        </div>
                        <div className="p-5 rounded-xl bg-[#007BFF] border border-black space-y-2">
                            <h3 className="font-semibold text-white">
                                Pipeline de suivi (Kanban)
                            </h3>
                            <p className="text-sm text-white">
                                Organisation visuelle des statuts (Envoyée,
                                Entretien RH, Test technique, Offre, Refus) avec
                                rappels de relance automatiques.
                            </p>
                        </div>
                        <div className="p-5 rounded-xl bg-[#007BFF] border border-black space-y-2">
                            <h3 className="font-semibold text-white">
                                Automatisation des workflows
                            </h3>
                            <p className="text-sm text-white">
                                Génération ciblée de synthèses de candidature
                                adaptées aux fiches de poste pour accélérer le
                                processus.
                            </p>
                        </div>
                        <div className="p-5 rounded-xl bg-[#007BFF] border border-black space-y-2">
                            <h3 className="font-semibold text-white">
                                Persistance & Typage strict
                            </h3>
                            <p className="text-sm text-white">
                                Utilisation de TypeScript pour garantir la
                                cohérence des modèles de données et minimiser
                                les erreurs d'exécution côté client.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 3. Choix Techniques & Démarche d'Ingénierie */}
                <section className="space-y-4 border-t border-black pt-8">
                    <h2 className="text-2xl font-bold text-[#007BFF] tracking-tight">
                        3. Choix Techniques
                    </h2>
                    <ul className="space-y-3 text-[#007BFF]">
                        <li className="flex items-start gap-3">
                            <span className="text-black font-bold">•</span>
                            <div>
                                <strong className="text-black">
                                    Next.js & React :
                                </strong>
                                Rendu performant, découpage en composants
                                autonomes et gestion fluide de la navigation.
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-black font-bold">•</span>
                            <div>
                                <strong className="text-black">
                                    TypeScript :
                                </strong>
                                Définition de contrats d'interfaces stricts pour
                                les données de candidature, assurant la
                                maintenabilité du code.
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-black-400 font-bold">•</span>
                            <div>
                                <strong className="text-black">
                                    Tailwind CSS :
                                </strong>
                                Conception d'une interface épurée, responsive et
                                axée sur l'efficacité d'utilisation.
                            </div>
                        </li>
                    </ul>
                </section>

                {/* 4. Prochaines Étapes */}
                <section className="space-y-4 border-t border-black pt-8">
                    <h2 className="text-2xl font-bold text-[#007BFF] tracking-tight">
                        4. Perspectives & Évolutions
                    </h2>
                    <p className="text-black leading-relaxed text-sm">
                        Le projet étant en cours de développement, les
                        prochaines itérations porteront sur l'interconnexion
                        avec des API de plateformes de recrutement, l'export de
                        métriques de conversion et l'intégration d'une
                        persistance sur base de données relationnelle sécurisée.
                    </p>
                </section>

                {/* Liens de bas de page */}
                <footer className="border-t border-slate-800 pt-8 flex items-center justify-between">
                    <Link
                        href="/"
                        className="text-sm text-black hover:text-white transition"
                    >
                        ← Revenir à l'accueil
                    </Link>
                    <a
                        href="mailto:aboudoubenali@gmail.com"
                        className="text-sm font-semibold text-black hover:underline"
                    >
                        Échanger à propos de ce projet →
                    </a>
                </footer>
            </main>
        </div>
    );
}
