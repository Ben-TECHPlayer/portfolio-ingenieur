import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
// import Link from "next/link";

const outfitSans = Outfit({
    variable: "--font-outfit-sans",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Mon portfolio ingénieur",
    description:
        "Portfolio de Ben-Ali Aboudou, étudiant en 3ᵉ année de BUT Informatique à l’IUT d’Orsay. Recherche de stage de 4 mois puis alternance en école d’ingénieurs.",
    keywords: [
        "Ben-Ali Aboudou",
        "Ingénieur Logiciel",
        "Développeur Full-Stack",
        "BUT Informatique",
        "IUT Orsay",
        "React",
        "TypeScript",
        "Next.js",
        "Java",
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="fr"
            className={`${outfitSans.variable} h-full antialiased scroll-smooth`}
        >
            <body className="min-h-full flex flex-col">
                {/* En-tête présent sur toutes les pages */}
                <Header />
                {/* Contenu dynamique de la page courante */}
                <main>{children}</main>

                <Footer />
            </body>
        </html>
    );
}
