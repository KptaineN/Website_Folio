const translations = {
  fr: {
    systemStatus: "PLAYER PROFILE",
    eyebrow: "42 Belval // Junior Developer",
    heroSubtitle: "Développeur junior en formation à l'école 42 de Belval, orienté systèmes, réseau, Unix, Docker et web.",
    zoneLabel: "Zone",
    classLabel: "Classe",
    classValue: "Développeur junior",
    buildLabel: "Build",
    navProfile: "Profil",
    navCursus: "Cursus 42",
    navMissions: "Missions",
    navSkills: "Skill tree",
    navContact: "Contact",
    profileTitle: "Qui suis-je ?",
    profileLead: "Développeur junior en formation à l'école 42 de Belval, je réalise des projets systèmes, réseau et web de façon rigoureuse et orientée vers une compréhension technique fine.",
    profileBody: "Je développe mes compétences autour du C, du C++, d'Unix, de Docker et du réseau. J'aime comprendre ce qui se passe derrière les outils, construire des projets concrets et progresser par la pratique.",
    peerTitle: "Peer-to-peer mindset",
    peerBody: "Le cursus 42 m'a appris à travailler en autonomie, à défendre mes choix techniques, à recevoir du feedback et à progresser grâce à l'évaluation entre pairs. Ce fonctionnement développe aussi des compétences utiles en entreprise : communication, rigueur, entraide, documentation et capacité à apprendre rapidement.",
    cursusTitle: "Formation à 42 Belval",
    cursusBody: "Le cursus 42 repose sur une pédagogie par projets, sans cours magistraux, où l'apprentissage se fait par la recherche, l'expérimentation et l'évaluation entre pairs. Cette méthode m'amène à développer une vraie autonomie technique et une capacité à résoudre des problèmes concrets.",
    timelineFoundationTitle: "Fondations C / Unix",
    timelineFoundationBody: "Compréhension de la mémoire, des pointeurs, des fichiers, des processus et des bases système.",
    timelineSystemTitle: "Projets système et réseau",
    timelineSystemBody: "Shell, pipes, sockets, serveur IRC, Docker et infrastructure multi-services.",
    timelineTeamTitle: "Travail collaboratif",
    timelineTeamBody: "Peer learning, revues de code, Git, communication technique et progression par feedback.",
    missionsTitle: "Projets 42",
    missionsBody: "Une sélection de projets réalisés dans le cadre du cursus 42, présentés comme des missions techniques.",
    libftDesc: "Bibliothèque C personnelle regroupant les bases réutilisables, avec ft_printf et get_next_line intégrés.",
    pipexDesc: "Reproduction simplifiée des pipes Unix pour comprendre les processus, redirections et exécutions.",
    pushDesc: "Algorithmes de tri optimisés avec contraintes fortes sur le nombre d'opérations.",
    solongDesc: "Petit jeu 2D pour pratiquer la gestion d'événements, le rendu graphique et la logique de jeu.",
    miniDesc: "Shell Unix simplifié : parsing, redirections, pipes, variables d'environnement et builtins.",
    inceptionDesc: "Infrastructure Docker multi-services autour de WordPress, NGINX, MariaDB et services bonus.",
    ircDesc: "Serveur IRC en C++98 : sockets, poll, clients multiples, parsing de commandes et canaux.",
    skillsTitle: "Compétences",
    skillsBody: "Un socle technique orienté bas niveau, système, conteneurisation et développement web simple.",
    softTitle: "Compétences professionnelles",
    softBody: "Autonomie, recherche de solutions, communication technique, revue de code, organisation, rigueur et adaptation.",
    methodTitle: "Méthode",
    methodBody: "Comprendre avant d'utiliser, tester progressivement, documenter les choix et améliorer par itérations.",
    contactTitle: "Démarrer une partie ?",
    contactBody: "Disponible pour échanger autour d'une opportunité, d'un projet ou d'une collaboration.",
    footerText: "Portfolio statique — prêt pour Netlify"
  },
  en: {
    systemStatus: "PLAYER PROFILE",
    eyebrow: "42 Belval // Junior Developer",
    heroSubtitle: "Junior developer training at 42 Belval, focused on systems, networking, Unix, Docker and web development.",
    zoneLabel: "Zone",
    classLabel: "Class",
    classValue: "Junior developer",
    buildLabel: "Build",
    navProfile: "Profile",
    navCursus: "42 Cursus",
    navMissions: "Missions",
    navSkills: "Skill tree",
    navContact: "Contact",
    profileTitle: "Who am I?",
    profileLead: "Junior developer training at 42 Belval, I build system, network and web projects with rigor and a strong focus on deep technical understanding.",
    profileBody: "I develop my skills around C, C++, Unix, Docker and networking. I like understanding what happens behind the tools, building concrete projects and improving through practice.",
    peerTitle: "Peer-to-peer mindset",
    peerBody: "The 42 cursus taught me to work autonomously, defend technical choices, receive feedback and improve through peer evaluation. This mindset also builds valuable workplace skills: communication, rigor, mutual support, documentation and the ability to learn quickly.",
    cursusTitle: "Training at 42 Belval",
    cursusBody: "42 is based on project-driven learning, without traditional lectures, where progress comes from research, experimentation and peer evaluation. This method helps me build real technical autonomy and a concrete problem-solving mindset.",
    timelineFoundationTitle: "C / Unix foundations",
    timelineFoundationBody: "Understanding memory, pointers, files, processes and system fundamentals.",
    timelineSystemTitle: "System and network projects",
    timelineSystemBody: "Shell, pipes, sockets, IRC server, Docker and multi-service infrastructure.",
    timelineTeamTitle: "Collaborative work",
    timelineTeamBody: "Peer learning, code reviews, Git, technical communication and progress through feedback.",
    missionsTitle: "42 Projects",
    missionsBody: "A selection of projects completed during the 42 cursus, presented as technical missions.",
    libftDesc: "Personal C library gathering reusable foundations, with ft_printf and get_next_line integrated.",
    pipexDesc: "Simplified reproduction of Unix pipes to understand processes, redirections and command execution.",
    pushDesc: "Optimized sorting algorithms under strong constraints on the number of operations.",
    solongDesc: "Small 2D game to practice event handling, graphical rendering and game logic.",
    miniDesc: "Simplified Unix shell: parsing, redirections, pipes, environment variables and builtins.",
    inceptionDesc: "Multi-service Docker infrastructure around WordPress, NGINX, MariaDB and bonus services.",
    ircDesc: "IRC server in C++98: sockets, poll, multiple clients, command parsing and channels.",
    skillsTitle: "Skills",
    skillsBody: "A technical foundation oriented toward low-level programming, systems, containerization and simple web development.",
    softTitle: "Professional skills",
    softBody: "Autonomy, solution research, technical communication, code review, organization, rigor and adaptability.",
    methodTitle: "Method",
    methodBody: "Understand before using, test progressively, document choices and improve through iterations.",
    contactTitle: "Start a new game?",
    contactBody: "Open to discussing an opportunity, a project or a collaboration.",
    footerText: "Static portfolio — ready for Netlify"
  }
};

const html = document.documentElement;
const langButtons = document.querySelectorAll(".lang-btn");
const i18nNodes = document.querySelectorAll("[data-i18n]");
const menuItems = document.querySelectorAll(".menu-item");
const sections = document.querySelectorAll(".section-panel");
const yearNode = document.getElementById("year");

yearNode.textContent = new Date().getFullYear();

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.fr;
  html.lang = lang;

  i18nNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  langButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === lang);
  });

  localStorage.setItem("portfolio-language", lang);
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    menuItems.forEach((link) => link.classList.remove("is-active"));
    item.classList.add("is-active");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const activeLink = document.querySelector(`.menu-item[href="#${entry.target.id}"]`);
    if (!activeLink) return;
    menuItems.forEach((link) => link.classList.remove("is-active"));
    activeLink.classList.add("is-active");
  });
}, { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 });

sections.forEach((section) => observer.observe(section));

setLanguage(localStorage.getItem("portfolio-language") || "fr");
