/* Toutes les informations modifiables du portfolio sont centralisées ici. */
window.SITE_DATA = {
  identity: {
    brand: "NEEL",
    firstName: "Marie-Joel",
    lastName: "Allohan",
    displayName: "Marie-Joel Allohan",
    initials: "MJ",
    role: "Étudiant en développement web",
    headline: "Construire le web, avec <span class=\"gradient-text\">méthode et curiosité.</span>",
    introduction: "Étudiant en deuxième année de BTS SIO, option SLAM, à Paris. Je m’intéresse au développement d’applications web et à la création d’interfaces utiles, accessibles et soignées.",
    location: "Paris, France",
    availability: "Étudiant — recherche d’opportunités",
    language: "Français"
  },
  about: {
    title: "Développement web & apprentissage continu",
    paragraphs: [
      "Je suis actuellement en deuxième année de BTS Services Informatiques aux Organisations, option Solutions Logicielles et Applications Métiers (SLAM), à Aurlom BTS+ à Paris.",
      "Mon parcours comprend une expérience de stage en développement Full Stack chez Unlock Express Paris. J’y ai notamment travaillé sur des interfaces web responsives avec HTML5, CSS3 et JavaScript."
    ],
    facts: [
      { value: "BTS SIO", label: "Option SLAM — en cours" },
      { value: "Full Stack", label: "Stage en développement web" },
      { value: "HTML · CSS · JS", label: "Technologies utilisées en stage" },
      { value: "Paris", label: "Localisation" }
    ]
  },
  experience: [
    {
      period: "04 mai — 26 juin 2026",
      title: "Stagiaire Développement Full Stack",
      organization: "Unlock Express Paris",
      location: "Paris",
      description: "Participation à la réalisation d’interfaces web responsives et à l’ajout d’animations côté interface.",
      tags: ["HTML5", "CSS3", "JavaScript", "Astro", "Web3Forms"]
    },
    {
      period: "juin 2022 — juillet 2022",
      title: "Stagiaire Technicien Informatique & Électronique",
      organization: "ATS",
      location: "Cotonou, LI, Benin",
      description: `Conception et programmation de prototypes de contrôle automatisé à l'aide
                    de microcontrôleurs Arduino`,
      tags: ["Circuits imprimés", "Sertissage", "Cartes perforées", "Arduino"]
    }
  ],
  education: [
    {
      period: "28 septembre 2026 — en cours",
      title: "BTS Services Informatiques aux Organisations",
      organization: "Aurlom BTS+",
      location: "Paris",
      description: `Modules clés : Développement Fullstack, Systèmes de Gestion de Bases de Données,
Cybersécurité, Gestion de projet, Algorithmique & Programmation`
    },
    {
      period: "2024 — Diplôme obtenu",
      title: "Diplôme de Technicien en Installation et Maintenance en Informatique",
      organization: "EPS Saint Jean Bosco",
      location: "Cotonou, LI, Benin",
      description: `Modules clés : Maintenance Hardware, Systèmes et Réseaux, Architecture des
Ordinateurs, Optimisation de poste, Sauvegarde de données`
    }
  ],
  projects: [
    {
      name: "Todo Priority App",
      description: "Application de liste de tâches avec une organisation centrée sur les priorités.",
      url: "https://github.com/MJoel-Neel/todo-priority-app",
      tags: ["Productivité", "Gestion de tâches", "Priorités"]
    },
    {
      name: "Mini Quotable",
      description: "Mini-projet consacré aux citations et à leur consultation.",
      url: "https://github.com/MJoel-Neel/mini_quotable",
      tags: ["Citations", "Mini-projet"]
    },
    {
      name: "Neel Portfolio",
      description: "Portfolio personnel regroupant une présentation et des réalisations.",
      url: "https://github.com/MJoel-Neel/neelPortfolio",
      tags: ["Portfolio", "Site personnel"]
    },
    {
      name: "Mini Todo App",
      description: "Mini-application de gestion d’une liste de tâches.",
      url: "https://github.com/MJoel-Neel/mini_todo_app",
      tags: ["Productivité", "Gestion de tâches", "Mini-projet"]
    },
    {
      name: "Mini Convertor",
      description: "Mini-projet de conversion de valeurs.",
      url: "https://github.com/MJoel-Neel/mini_convertor",
      tags: ["Conversion", "Utilitaire"]
    },
    {
      name: "Mini Weather App",
      description: "Mini-application dédiée à la consultation de la météo.",
      url: "https://github.com/MJoel-Neel/mini_weather_app",
      tags: ["Météo", "Application"]
    },
    {
      name: "Tic Tac Toe",
      description: "Jeu de morpion interactif (tic-tac-toe).",
      url: "https://github.com/MJoel-Neel/tic-tac-toe",
      tags: ["Jeu", "Logique"]
    },
    {
      name: "Gallery",
      description: "Projet de galerie pour présenter des visuels dans une interface dédiée.",
      url: "https://github.com/MJoel-Neel/gallery",
      tags: ["Galerie", "Interface"]
    },
    {
      name: "Generator Password",
      description: "Outil de génération de mots de passe.",
      url: "https://github.com/MJoel-Neel/generator-password",
      tags: ["Utilitaire", "Mot de passe"]
    },
    {
      name: "Beginner Todolist",
      description: "Projet d’initiation autour d’une liste de tâches.",
      url: "https://github.com/MJoel-Neel/beginner_todolist",
      tags: ["Apprentissage", "Gestion de tâches"]
    },
    {
      name: "Beginner Gallery",
      description: "Projet d’initiation autour d’une galerie d’images.",
      url: "https://github.com/MJoel-Neel/beginner_gallery",
      tags: ["Apprentissage", "Galerie"]
    },
    {
      name: "XOXO Unarchived",
      description: "Projet de jeu autour du morpion (XOXO).",
      url: "https://github.com/MJoel-Neel/xoxo_unarchived",
      tags: ["Jeu", "XOXO"]
    }
  ],
  links: {
    github: "https://github.com/MJoel-Neel",
    linkedin: "https://www.linkedin.com/in/joel-allohan/"
  },
  contact: {
    email: "",
    phone: ""
  },
  seo: {
    title: "Marie-Joel Allohan — Développement web",
    description: "Portfolio de Marie-Joel Allohan, étudiant en deuxième année de BTS SIO option SLAM à Paris. Parcours, expérience en développement web et contact.",
    url: "https://kelly-nu-fawn.vercel.app/",
    image: "assets/images/social-preview.svg"
  },
  footer: {
    note: "Portfolio personnel — contenu modifiable depuis assets/js/site-data.js."
  }
};
