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

import Contact from "../components/Contact";

export default function ProjetsPage() {
    return (
        <div className="min-h-screen bg-stone-50">
            {/* <Header/> */}
            <main className="p-20 max-w-7xl mx-auto">
                {/* <h1>Mes projets</h1> */}
                <div className="flex sm:flex-row items-center justify-center gap-2.5">
                    <button className="bg-none border-none cursor-pointer rounded-xl p-4 text-xl no-underline font-semibold transition-colors duration-200 ease-in hover:text-[#007BFF]">
                        Développement web
                    </button>
                    <button className="bg-none border-none cursor-pointer rounded-xl p-4 text-xl no-underline font-semibold transition-colors duration-200 ease-in hover:text-[#007BFF]">
                        Design web
                    </button>
                    <button className="bg-none border-none cursor-pointer rounded-xl p-4 text-xl no-underline font-semibold transition-colors duration-200 ease-in hover:text-[#007BFF]">
                        Développement mobile
                    </button>
                    <button className="bg-none border-none cursor-pointer rounded-xl p-4 text-xl no-underline font-semibold transition-colors duration-200 ease-in hover:text-[#007BFF]">
                        Jeux vidéo
                    </button>
                    <button className="bg-none border-none cursor-pointer rounded-xl p-4 text-xl no-underline font-semibold transition-colors duration-200 ease-in hover:text-[#007BFF]">
                        Data
                    </button>
                    <button className="bg-none border-none cursor-pointer rounded-xl p-4 text-xl no-underline font-semibold transition-colors duration-200 ease-in hover:text-[#007BFF]">
                        Réseaux
                    </button>
                    <button className="bg-none border-none cursor-pointer rounded-xl p-4 text-xl no-underline font-semibold transition-colors duration-200 ease-in hover:text-[#007BFF]">
                        Gestion de projet
                    </button>
                </div>

                {/* Panel projets */}
                <div className="mt-8">
                    {/* Zync, Tennis Clash, Trips Games Paris */}
                    {/* <div className="flex flex-row justify-between items-center">
                        <h1 className="text-4xl font-semibold md:text-left text-center">
                            Mes projets en vedette
                        </h1>
                        <Link href="/projets">
                            <button className="border-2 border-blue-600 rounded-lg px-4 py-2 text-blue-600 hover:text-white hover:bg-blue-600 font-medium transition-colors duration-300">
                                Voir mes projets
                            </button>
                        </Link>
                    </div> */}

                    <div className="grid grid-cols-3 gap-8 mt-8">
                        {/* Zync */}
                        <Link
                            href="/projets/zync"
                            className="group relative cursor-pointer flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10"
                        >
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
                        </Link>

                        {/* Tennis Clash */}
                        <Link
                            href="/projets/tennis-clash"
                            className="group relative cursor-pointer flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10"
                        >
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
                        </Link>

                        {/* Trips Games Paris */}
                        <Link
                            href="/projets/trips-games-paris"
                            className="group relative cursor-poin flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10"
                        >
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
                                    {/* 
                                    <p className="text-ms text-purple-400/90 font-medium mt-0.5">
                                        Automatisation des candidatures
                                    </p> 
                                    */}
                                </div>
                            </div>
                        </Link>

                        {/* NeoCore */}

                        <Link
                            href="/projets/neocore"
                            className="group relative flex flex-col justify-between rounded-2xl bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10"
                        >
                            <div className="space-y-4">
                                <div className="flex">
                                    <Image
                                        src={osakaSecondBackground}
                                        alt="Tailwind CSS"
                                        className="w-full h-auto rounded-t-2xl"
                                    />
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                                        NeoCore
                                    </h3>
                                    <p className="text-ms text-purple-400/90 font-medium mt-0.5">
                                        Centralisation des clubs sportifs
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Contact */}
                <Contact />
            </main>
            {/* <Footer/> */}
        </div>
    );
}
