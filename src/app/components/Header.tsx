"use client";
import Link from "next/link";
// import zyncLogo from '../assets/zync_logo.svg';
// import ZyncLogo from '../assets/zync_logo.svg?react';
// import MainLogo from '../assets/gaming_fc_logo.svg?react';
import { useState } from "react";
// import { supabase } from '../lib/supabaseClient'; // Ajuste le chemin si nécessaire

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    // const [session, setSession] = useState<any>(null);
    // const navigate = useNavigate();

    // Écoute de l'état de connexion via Supabase
    // useEffect(() => {
    //     supabase.auth.getSession().then(({ data: { session } }) => {
    //         setSession(session);
    //     });

    //     const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
    //         setSession(session);
    //     });

    //     return () => subscription.unsubscribe();
    // }, []);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    // const handleLogout = async () => {
    //     await supabase.auth.signOut();
    //     navigate('/authentification');
    // };

    // const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    //     `font-medium transition-colors duration-300 ${
    //     isActive ? 'text-blue-600 font-semibold' : 'text-black hover:text-blue-600'
    // }`;

    // const navLinkContactClass = () =>
    //     `font-medium transition-colors duration-300 ${
    //     'border-2 border-blue-600 rounded-lg px-4 py-2 text-blue-600 hover:text-white hover:bg-blue-600'
    // }`;

    return (
        <header className="sticky top-0 z-50 backdrop-blur-sm w-full px-12 bg-white border-b border-black">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between px-6 py-4">
                <div className="flex-none flex items-center justify-between w-full sm:w-auto">
                    <Link href="/">
                        {/* <MainLogo className="w-16 h-auto text-[#007BFF] hover:text-blue-600 transition-colors" /> */}
                        {/* <ZyncLogo className="w-24 h-auto text-[#007BFF] hover:text-blue-600 transition-colors" /> */}
                        {/* <img src={zyncLogo} alt="Logo Zync" className="w-24 h-auto" /> */}
                        {/* <h1 className="text-2xl font-bold text-blue-600">Zync</h1> */}
                        <h1 className="text-2xl font-bold text-[#007BFF]">
                            Ben.
                        </h1>
                    </Link>
                    {/* Bouton hamburger : visible uniquement sur mobile (sm:hidden) */}
                    <button
                        className="sm:hidden text-2xl text-black hover:text-[#007BFF] cursor-pointer focus:outline-none"
                        aria-label="Ouvrir le menu"
                        onClick={toggleMenu}
                    >
                        &#9776;
                    </button>
                </div>

                {/* Menu dynamique */}
                <nav
                    className={`${
                        menuOpen ? "flex" : "hidden"
                    } sm:flex flex-col sm:flex-row items-end sm:items-center gap-4 sm:gap-8 w-full sm:w-auto mt-4 sm:mt-0`}
                >
                    <Link
                        href="/parcours"
                        className="transition-colors duration-300 font-semibold text-black hover:text-blue-600"
                    >
                        Parcours
                    </Link>
                    <Link
                        href="/competences"
                        className="transition-colors duration-300 font-semibold text-black hover:text-blue-600"
                    >
                        Compétences
                    </Link>
                    <Link
                        href="/projets"
                        className="transition-colors duration-300 font-semibold text-black hover:text-blue-600"
                    >
                        Projets
                    </Link>
                    <Link
                        href="#contact"
                        className="transition-colors duration-300 font-semibold border-2 border-blue-600 rounded-lg px-4 py-2 text-blue-600 hover:text-white hover:bg-blue-600"
                    >
                        Contact
                    </Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;
