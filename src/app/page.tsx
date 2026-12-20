"use client";
import Link from "next/link";
import Image from "next/image";
import nextLogo from "@/app/assets/gaming_fc_logo.svg";
import NextLogo from "@/app/assets/next.svg";
import ReactLogo from "@/app/assets/react.svg";
import PostgreSQLLogo from "@/app/assets/postgresql.svg";
import tsLogo from "@/app/assets/typescript.png";
import MainLogo from "@/app/assets/gaming_fc_logo.svg";
import reactLogo from "@/app/assets/react.svg";
import postgreSQLLogo from "@/app/assets/postgresql.svg";
import nodeJSLogo from "@/app/assets/nodejs.png";
import tailwindCSSLogo from "@/app/assets/tailwindcss.webp";
import osakaFirstBackground from "@/app/assets/naomi-osaka-1.jpg";
import osakaSecondBackground from "@/app/assets/naomi-osaka-2.jpg";

import Contact from "./components/Contact";

export default function Home() {
    return (
        <div className="min-h-screen bg-stone-50">
            {/* <Header/> */}
            <main className="p-20 max-w-7xl mx-auto">
                {/* Mon profil */}
                <div>
                    <div>
                        <div className="flex md:flex-row flex-col-reverse justify-between items-center">
                            <div className="md:text-left text-center">
                                <h1 className="text-5xl font-semibold mt-8">
                                    Ben-Ali ABOUDOU
                                </h1>
                                <h2 className="text-3xl font-medium text-blue-600 mt-8">
                                    Développeur web full-stack
                                </h2>
                            </div>
                            <div>
                                {/* <Image src={MainLogo} alt="Gaming FC" className="w-40 h-auto" /> */}
                                <MainLogo className="w-40 h-auto text-[#007BFF] hover:text-[#B2995A] transition-colors" />
                            </div>
                        </div>
                        <p className="text-2xl md:text-left text-center mt-8">
                            Étudiant en troisième année de BUT Informatique, je
                            conçois des applications web et mobiles de bout en
                            bout, de l’interface utilisateur à la logique métier
                            et aux données. Je recherche un stage de quatre mois
                            du 18 janvier au 14 mai 2027, en Île-de-France ou à
                            l’international, avant de poursuivre vers un cursus
                            ingénieur en apprentissage.
                        </p>
                        <p className="text-xl md:text-left text-center mt-8">
                            <strong>Spécialités : </strong>Full-Stack •
                            Web/Mobile • UI/UX • Product Development
                        </p>
                    </div>

                    {/* Tech Stack */}
                    {/* <TechStack/> */}
                    <div className="mt-8">
                        <h1 className="text-4xl font-semibold md:text-left text-center">
                            Ma Tech Stack
                        </h1>
                        <div className="flex md:flex-row flex-col gap-8 items-center justify-between mt-4">
                            <div className="flex flex-row gap-8">
                                <NextLogo className="w-10 h-auto text-[#007BFF] hover:text-[#B2995A] transition-colors" />
                                {/* <Image src={nextLogo} alt="Next" className="w-10 h-auto" /> */}
                                {/* <Image src={reactLogo} alt="React" className="w-10 h-auto" /> */}
                                <ReactLogo className="w-10 h-auto text-[#007BFF] hover:text-[#B2995A] transition-colors" />
                                <Image
                                    src={tailwindCSSLogo}
                                    alt="Tailwind CSS"
                                    className="w-10 h-auto"
                                />
                                <Image
                                    src={tsLogo}
                                    alt="TypeScript"
                                    className="w-10 h-auto"
                                />
                                <Image
                                    src={nodeJSLogo}
                                    alt="NodeJS"
                                    className="w-10 h-auto"
                                />
                                <PostgreSQLLogo className="w-10 h-auto text-[#007BFF] hover:text-[#B2995A] transition-colors" />
                                {/* <Image src={postgreSQLLogo} alt="PostgreSQL" className="w-10 h-auto" /> */}
                            </div>
                            <div>
                                <Link href="/competences#tech-stack">
                                    <button className="border-2 border-blue-600 rounded-lg px-4 py-2 text-blue-600 hover:text-white hover:bg-blue-600 font-medium transition-colors duration-300">
                                        Voir ma tech stack
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Parcours */}
                <div className="mt-8">
                    <div className="flex flex-row justify-between items-center">
                        <h1 className="text-4xl font-semibold md:text-left text-center">
                            Mon parcours
                        </h1>
                        <Link href="/parcours">
                            <button className="border-2 border-blue-600 rounded-lg px-4 py-2 text-blue-600 hover:text-white hover:bg-blue-600 font-medium transition-colors duration-300">
                                Voir mon parcours
                            </button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-8 mt-8">
                        {/* Ma dernière expérience */}
                        <div className="group relative flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
                            <div className="space-y-4">
                                {/* Arrière-plan du projet */}
                                <div className="flex">
                                    {/* <Image src={osakaFirstBackground} alt="Tailwind CSS" className="w-full h-auto" /> */}
                                    <Image
                                        src={osakaFirstBackground}
                                        alt="Tailwind CSS"
                                        className="w-full h-auto rounded-t-2xl"
                                    />
                                </div>

                                {/* Titre & Sous-Titre */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                                        Développeur full-stack
                                    </h3>
                                    {/* <p className="text-ms text-purple-400/90 font-medium mt-0.5">Automatisation des candidatures</p> */}
                                </div>
                            </div>
                        </div>

                        {/* Mon actuelle formation */}
                        <div className="group relative flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
                            <div className="space-y-4">
                                {/* Arrière-plan du projet */}
                                <div className="flex">
                                    {/* <Image src={osakaFirstBackground} alt="Tailwind CSS" className="w-full h-auto" /> */}
                                    <Image
                                        src={osakaSecondBackground}
                                        alt="Tailwind CSS"
                                        className="w-full h-auto rounded-t-2xl"
                                    />
                                </div>

                                {/* Titre & Sous-Titre */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                                        BUT Informatique
                                    </h3>
                                    {/* <p className="text-ms text-purple-400/90 font-medium mt-0.5">Automatisation des candidatures</p> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mes projets en vedette */}
                <div className="mt-8">
                    {/* Zync, Tennis Clash, Trips Games Paris */}
                    <div className="flex flex-row justify-between items-center">
                        <h1 className="text-4xl font-semibold md:text-left text-center">
                            Mes projets en vedette
                        </h1>
                        <Link href="/projets">
                            <button className="border-2 border-blue-600 rounded-lg px-4 py-2 text-blue-600 hover:text-white hover:bg-blue-600 font-medium transition-colors duration-300">
                                Voir mes projets
                            </button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-3 gap-8 mt-8">
                        {/* Zync */}
                        <div className="group relative flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
                            <div className="space-y-4">
                                {/* Arrière-plan du projet */}
                                <div className="flex">
                                    {/* <Image src={osakaFirstBackground} alt="Tailwind CSS" className="w-full h-auto" /> */}
                                    <Image
                                        src={osakaFirstBackground}
                                        alt="Tailwind CSS"
                                        className="w-full h-auto rounded-t-2xl"
                                    />
                                </div>

                                {/* Titre & Sous-Titre */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                                        Zync
                                    </h3>
                                    {/* <p className="text-ms text-purple-400/90 font-medium mt-0.5">
                                        Automatisation des candidatures
                                    </p> */}
                                </div>
                            </div>
                        </div>

                        {/* Tennis Clash */}
                        <div className="group relative flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
                            <div className="space-y-4">
                                {/* Arrière-plan du projet */}
                                <div className="flex">
                                    {/* <Image src={osakaFirstBackground} alt="Tailwind CSS" className="w-full h-auto" /> */}
                                    <Image
                                        src={osakaSecondBackground}
                                        alt="Tailwind CSS"
                                        className="w-full h-auto rounded-t-2xl"
                                    />
                                </div>

                                {/* Titre & Sous-Titre */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                                        Tennis Clash Deck
                                    </h3>
                                    {/* <p className="text-ms text-purple-400/90 font-medium mt-0.5">
                                        Générateur de compositions
                                    </p> */}
                                </div>
                            </div>
                        </div>

                        {/* Trips Games Paris */}
                        <div className="group relative flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
                            <div className="space-y-4">
                                {/* Arrière-plan du projet */}
                                <div className="flex">
                                    {/* <Image src={osakaFirstBackground} alt="Tailwind CSS" className="w-full h-auto" /> */}
                                    <Image
                                        src={osakaFirstBackground}
                                        alt="Tailwind CSS"
                                        className="w-full h-auto rounded-t-2xl"
                                    />
                                </div>

                                {/* Titre & Sous-Titre */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                                        Trips Games Paris
                                    </h3>
                                    {/* <p className="text-ms text-purple-400/90 font-medium mt-0.5">
                                        Automatisation des candidatures
                                    </p> */}
                                </div>
                            </div>
                        </div>

                        {/* NeoCore */}
                        {/* <div className='group relative flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10'>
                            <div className='space-y-4'>
                                <div className="flex">
                                    <Image src={osakaSecondBackground} alt="Tailwind CSS" className="w-full h-auto rounded-t-2xl" />
                                </div>

                                <div className='p-6'>
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">NeoCore</h3>
                                    <p className="text-ms text-purple-400/90 font-medium mt-0.5">Centralisation des clubs sportifs</p>
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>

                {/* Contact */}
                <Contact />
            </main>
            {/* <Footer/> */}
        </div>
    );
}
