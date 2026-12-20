"use client";

import { motion } from "framer-motion";
import { timelineData, TimelineItem } from "@/app/data/timeline";

export default function Timeline() {
    return (
        <section id="parcours" className="scroll-mt-24 space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">
                    Parcours & Expériences
                </h2>
                <p className="text-slate-400 mt-1">
                    De la rigueur du terrain à la conception logicielle et au
                    cursus ingénieur.
                </p>
            </div>
            <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 space-y-10 py-2"></div>
        </section>
    );
}
