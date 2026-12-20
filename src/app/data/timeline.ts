export interface TimelineItem { 
    id: string; 
    year: string; 
    title: string; 
    institution: string; 
    type: 'education' | 'experience' | 'future'; 
    description: string; 
    skills: string[]; 
}

export const timelineData: TimelineItem[] = [ 
    { 
        id: 'future-engineering', 
        year: '2027 — 2030 (Objectif)', 
        title: 'Cycle Ingénieur en Informatique (Apprentissage)', 
        institution: 'École d’Ingénieurs visée', 
        type: 'future', 
        description: 'Poursuite d’études en alternance de 3 ans pour approfondir l’architecture logicielle, les systèmes distribués et le génie logiciel.', 
        skills: ['Architecture logicielle', 'Génie logiciel', 'Management de projet'], 
    }, 
    { 
        id: 'internship-2027', 
        year: 'Janv. 2027 — Mai 2027', 
        title: 'Stage de fin d’études BUT (4 mois)', 
        institution: 'Recherche active (Île-de-France / International)', 
        type: 'future', 
        description: 'Stage opérationnel de 4 mois visant la conception d’applications et le développement full-stack, servant de pré-embauche pour le cycle ingénieur.', 
        skills: ['Développement Full-Stack', 'Next.js', 'TypeScript', 'Java'], 
    }, 
    { 
        id: 'but-info', 
        year: '2023 — Présent', 
        title: 'BUT Informatique (3ᵉ année)', 
        institution: 'IUT d’Orsay — Université Paris-Saclay', 
        type: 'education', 
        description: 'Formation approfondie en conception logicielle, algorithmique, bases de données relationnelles et travail en équipe agile. Rôle de chef de projet sur l’application CIUP.', 
        skills: ['Java (POO/SOLID)', 'React / Next.js', 'PostgreSQL', 'Méthodes Agiles', 'Git'], 
    }, 
    { 
        id: 'exp-dev', 
        year: 'Expérience', 
        title: 'Développeur Web Full-Stack', 
        institution: 'Projets personnels & réalisations', 
        type: 'experience', 
        description: 'Conception d’outils web et applicatifs (Zync, Tennis Clash Deck, portfolios). Intégration de designs responsives, logique métier et optimisation.', 
        skills: ['TypeScript', 'Tailwind CSS', 'Analyse de données', 'UI/UX'], 
    }, 
    { 
        id: 'exp-polyvalent', 
        year: 'Expériences de terrain', 
        title: 'Vendeur polyvalent & Boulanger-pâtissier', 
        institution: 'Secteur du commerce et de l’artisanat', 
        type: 'experience', 
        description: 'Expériences professionnelles formatrices développant l’endurance, la gestion des priorités sous forte cadence, la rigueur opérationnelle et le sens du service client.', 
        skills: ['Rigueur', 'Sens du service', 'Gestion du stress', 'Travail en équipe'], 
    }, 
    { 
        id: 'bac-sti2d', 
        year: 'Obtention', 
        title: 'Baccalauréat STI2D', 
        institution: 'Lycée', 
        type: 'education', 
        description: 'Sciences et Technologies de l’Industrie et du Développement Durable. Solides bases scientifiques, modélisation logique et démarche d’ingénierie.', 
        skills: ['Logique scientifique', 'Systèmes d’information', 'Méthode d’ingénieur'], 
    }, 
];