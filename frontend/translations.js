// Language translations
const translations = {
    en: {
        // Navigation
        navHome: 'HOME',
        navWorks: 'WORKS',
        navSkills: 'SKILLS',
        navContact: 'CONTACT',

        // Hero
        heroName: 'MOAD\nELHOUSSAINI',
        heroSubtitle: 'Web Developer / IT Technician',
        btnDownload: 'Download CV',

        // About
        aboutTitle: 'ABOUT ME',
        aboutP1: "A young professional from Montreal, I'm passionate about creating solutions and solving problems. Whether it's software development, network configuration, or troubleshooting, I place great importance on efficient, reliable, and well-executed solutions.",
        aboutP2: "A graduate of Cegep de Montreal in Computer Science, I'm looking to join a team where I can contribute my skills while continuing to learn and grow. I'm described as efficient, creative, and positive, with a collaborative and results-oriented approach.",
        aboutP3: "Outside the digital world, I express myself through skateboarding, guitar, and photography. For me, creativity goes far beyond code: it's a way of thinking and approaching every project.",
        detailLocation: 'Montreal, QC',
        detailEducation: 'DEC - Computer Science, Cegep de Montreal',

        // Works
        worksTitle: 'WORKS',
        categoryCollege: 'College Projects',
        categoryPersonal: 'Personal Projects',

        // Skills
        skillsTitle: 'SKILLS',

        // Contact
        contactTitle: 'CONTACT',

        // Sidebar
        sidebarContact: 'For business inquiries, email me at',

        // Footer
        footerCopyright: '\u00A9 Moad Elhoussaini'
    },
    fr: {
        // Navigation
        navHome: 'ACCUEIL',
        navWorks: 'PROJETS',
        navSkills: 'COMP\u00C9TENCES',
        navContact: 'CONTACT',

        // Hero
        heroName: 'MOAD\nELHOUSSAINI',
        heroSubtitle: 'D\u00E9veloppeur Web / Technicien IT',
        btnDownload: 'T\u00E9l\u00E9charger CV',

        // About
        aboutTitle: '\u00C0 PROPOS',
        aboutP1: "Jeune professionnel de Montr\u00E9al, je suis passionn\u00E9 par la cr\u00E9ation de solutions et la r\u00E9solution de probl\u00E8mes. Que ce soit en d\u00E9veloppement logiciel, en configuration r\u00E9seau ou en d\u00E9pannage, j'accorde une grande importance \u00E0 des solutions efficaces, fiables et bien ex\u00E9cut\u00E9es.",
        aboutP2: "Dipl\u00F4m\u00E9 du C\u00E9gep de Montr\u00E9al en Techniques de l'informatique, je souhaite rejoindre une \u00E9quipe o\u00F9 je pourrai mettre mes comp\u00E9tences \u00E0 contribution tout en continuant \u00E0 apprendre et \u00E0 \u00E9voluer.",
        aboutP3: "En dehors du monde num\u00E9rique, je m'exprime \u00E0 travers le skate, la guitare et la photographie. Pour moi, la cr\u00E9ativit\u00E9 d\u00E9passe largement le code.",
        detailLocation: 'Montr\u00E9al, QC',
        detailEducation: "DEC - Techniques de l'informatique, C\u00E9gep de Montr\u00E9al",

        // Works
        worksTitle: 'PROJETS',
        categoryCollege: 'Projets Scolaires',
        categoryPersonal: 'Projets Personnels',

        // Skills
        skillsTitle: 'COMP\u00C9TENCES',

        // Contact
        contactTitle: 'CONTACT',

        // Sidebar
        sidebarContact: "Pour les demandes d'affaires, \u00E9crivez-moi \u00E0",

        // Footer
        footerCopyright: '\u00A9 Moad Elhoussaini'
    }
};

// Current language (default: English)
let currentLang = 'en';

// Function to change language
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('preferred-language', lang);

    const t = translations[lang];

    document.documentElement.lang = lang;

    // Navigation
    document.querySelector('[href="#home"].nav-link').textContent = t.navHome;
    document.querySelector('[href="#works"].nav-link').textContent = t.navWorks;
    document.querySelector('[href="#skills"].nav-link').textContent = t.navSkills;
    document.querySelector('[href="#contact"].nav-link').textContent = t.navContact;

    // Lang toggle
    document.querySelector('.lang-text').textContent = lang === 'en' ? 'FR' : 'EN';

    // Hero
    const heroName = document.querySelector('.hero-name');
    if (heroName) heroName.innerHTML = t.heroName.replace('\n', '<br>');
    const heroSub = document.querySelector('.hero-subtitle');
    if (heroSub) heroSub.textContent = t.heroSubtitle;

    // About
    const aboutHeading = document.querySelector('.home-right .section-heading');
    if (aboutHeading) aboutHeading.textContent = t.aboutTitle;
    const aboutPs = document.querySelectorAll('.about-text p');
    if (aboutPs[0]) aboutPs[0].textContent = t.aboutP1;
    if (aboutPs[1]) aboutPs[1].textContent = t.aboutP2;
    if (aboutPs[2]) aboutPs[2].textContent = t.aboutP3;

    // Details
    const detailValues = document.querySelectorAll('.detail-value');
    if (detailValues[0]) detailValues[0].textContent = t.detailLocation;
    if (detailValues[1]) detailValues[1].textContent = t.detailEducation;

    // Works
    const worksHeading = document.querySelector('.section-works .section-heading');
    if (worksHeading) worksHeading.textContent = t.worksTitle;
    const categoryLabels = document.querySelectorAll('.category-label');
    if (categoryLabels[0]) categoryLabels[0].textContent = t.categoryCollege;
    if (categoryLabels[1]) categoryLabels[1].textContent = t.categoryPersonal;

    // Skills
    const skillsHeading = document.querySelector('.section-skills .section-heading');
    if (skillsHeading) skillsHeading.textContent = t.skillsTitle;

    // Contact
    const contactHeading = document.querySelector('.section-contact .section-heading');
    if (contactHeading) contactHeading.textContent = t.contactTitle;

    // Sidebar contact
    const sidebarContact = document.querySelector('.sidebar-contact p');
    if (sidebarContact) sidebarContact.innerHTML = `${t.sidebarContact}<br><strong>moadelhoussaini2@gmail.com</strong>`;

    // Footer
    const footerP = document.querySelector('.footer p');
    if (footerP) footerP.textContent = t.footerCopyright;
}

// Language toggle listener
document.getElementById('lang-toggle').addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'fr' : 'en';
    changeLanguage(newLang);
});

// Restore saved language
const savedLang = localStorage.getItem('preferred-language');
if (savedLang && savedLang !== 'en') {
    changeLanguage(savedLang);
}

// Language toggle functionality
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved language preference
    const savedLang = localStorage.getItem('preferred-language') || 'en';
    if (savedLang === 'fr') {
        changeLanguage('fr');
    }
    
    // Toggle button event
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLang === 'en' ? 'fr' : 'en';
            changeLanguage(newLang);
        });
    }
});
