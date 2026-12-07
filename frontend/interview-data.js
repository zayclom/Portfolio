/* =====================================================================
   INTERVIEW PRACTICE question bank (used by the owner-only Interview tab).
   Only the questions live here. My answers are saved in my private
   database row "interview-practice", never in this file.

   Each question:
     id     unique, never change it (answers are stored under it)
     cat    category id (see INTERVIEW_CATS)
     type   "behavioral" (answer with STAR), "technical" (steps), "general"
     q      the question
     why    what the interviewer is really checking
     points key ideas a strong answer covers. kw = words that show you said it
            (lowercase, accents removed, EN + FR, a word stem is enough)
     tip    how to build the answer (honest: only real experience)
   ===================================================================== */
window.INTERVIEW_CATS = [
  { id: "intro", label: "About you" },
  { id: "behavioral", label: "Behavioral (STAR)" },
  { id: "service", label: "Customer service" },
  { id: "helpdesk", label: "Help desk troubleshooting" },
  { id: "windows", label: "Windows, AD & M365" },
  { id: "network", label: "Networking" },
  { id: "security", label: "Security" },
  { id: "sysadmin", label: "Sysadmin / bank branch" },
  { id: "closing", label: "Closing & salary" },
];

window.INTERVIEW_QUESTIONS = [
  /* ---------------- ABOUT YOU ---------------- */
  { id: "tell-me", cat: "intro", type: "general", q: "Tell me about yourself.",
    why: "A 1–2 minute pitch: who you are professionally, what you bring, why you're here today.",
    points: [
      { label: "Your training (DEC / IT technician)", kw: ["dec", "teccart", "diploma", "diplome", "technician", "technicien", "college"] },
      { label: "Relevant experience or projects", kw: ["experience", "subtech", "project", "projet", "lab", "npower", "portfolio"] },
      { label: "Key strengths (customer service, troubleshooting…)", kw: ["customer", "client", "troubleshoot", "depann", "service", "problem", "probleme"] },
      { label: "Languages (FR / EN / AR)", kw: ["bilingual", "bilingue", "french", "francais", "english", "anglais", "arabic", "arabe", "trilingual", "trilingue"] },
      { label: "Why this role / where you're heading", kw: ["looking for", "this role", "ce poste", "why i applied", "goal", "objectif", "grow", "career", "carriere", "interested", "interesse"] },
    ],
    tip: "Present → past → future. Today: IT technician, DEC from Teccart, finishing NPower Carrière Express. Past: customer-facing sales at Subtech (about 10 clients a day). Future: why this role fits. Stop under 2 minutes." },

  { id: "why-company", cat: "intro", type: "general", q: "Why do you want to work here?",
    why: "Did you research them, and is your reason about them (not just 'I need a job')?",
    points: [
      { label: "Something specific about the company", kw: ["your company", "votre entreprise", "mission", "values", "valeurs", "reputation", "clients", "known for", "reconnu", "growth", "culture"] },
      { label: "Link to your skills / goals", kw: ["my skills", "mes competences", "fit", "match", "correspond", "experience", "learn", "apprendre"] },
      { label: "What you'll contribute", kw: ["contribute", "contribuer", "bring", "apporter", "help", "aider", "support", "value"] },
    ],
    tip: "One fact you found on their site or the posting + how it matches you + what you'll give them. Avoid salary or 'it's close to home' as the main reason." },

  { id: "why-it", cat: "intro", type: "general", q: "Why did you choose IT / tech support?",
    why: "Real motivation predicts that you'll stay and keep learning.",
    points: [
      { label: "Genuine interest (a moment or story)", kw: ["always", "toujours", "since", "depuis", "passion", "curious", "curieux", "fix", "reparer", "computer", "ordinateur"] },
      { label: "You like helping people", kw: ["help", "aider", "people", "gens", "users", "utilisateurs", "customer", "client"] },
      { label: "You keep learning", kw: ["learn", "apprendre", "certif", "course", "cours", "lab", "project", "projet", "self-taught"] },
    ],
    tip: "A short real story (building PCs, making your own game, your portfolio site) + the satisfaction of solving someone's problem." },

  { id: "strengths", cat: "intro", type: "general", q: "What are your greatest strengths?",
    why: "Strengths that matter for the job, backed by proof.",
    points: [
      { label: "A strength relevant to the job", kw: ["patient", "communicat", "troubleshoot", "depann", "calm", "calme", "organized", "organise", "learn", "apprend", "listen", "ecoute"] },
      { label: "Proof / an example", kw: ["for example", "par exemple", "when i", "quand j", "at subtech", "chez subtech", "once", "une fois"] },
      { label: "How it helps them", kw: ["users", "utilisateurs", "team", "equipe", "customers", "clients", "help", "aide"] },
    ],
    tip: "Pick 2 (e.g. calm communication + fast learner), give one quick example each, tie them to the role." },

  { id: "weakness", cat: "intro", type: "general", q: "What is your greatest weakness?",
    why: "Self-awareness and what you do about it. Not a fake strength.",
    points: [
      { label: "A real, non-critical weakness", kw: ["weakness", "faiblesse", "struggle", "difficult", "sometimes", "parfois", "used to", "j'avais tendance", "tend to"] },
      { label: "What you're doing to improve", kw: ["working on", "improve", "ameliorer", "now i", "maintenant", "learned", "appris", "started", "commence", "practice", "pratique", "course", "cours"] },
      { label: "Progress / result", kw: ["better", "mieux", "now", "maintenant", "result", "progress", "progres"] },
    ],
    tip: "Example: limited hands-on work experience in IT → you're closing the gap with NPower, labs, certifications. Avoid 'I'm a perfectionist'." },

  { id: "five-years", cat: "intro", type: "general", q: "Where do you see yourself in 5 years?",
    why: "Ambition that fits the company, and that you won't leave in 3 months.",
    points: [
      { label: "Growth inside IT (L2, sysadmin, cloud…)", kw: ["level 2", "niveau 2", "l2", "sysadmin", "administrat", "cloud", "network", "reseau", "security", "securite", "senior"] },
      { label: "Certifications / learning plan", kw: ["certif", "a+", "network+", "comptia", "azure", "az-900", "ccna", "md-102", "learn"] },
      { label: "Growing with this company", kw: ["here", "ici", "with you", "avec vous", "company", "entreprise", "team", "equipe"] },
    ],
    tip: "Mastered the role → more responsibility (L2 / systems) → a few certifications. Show you'd like to grow there." },

  { id: "experience-gap", cat: "intro", type: "general", q: "You don't have much IT work experience. Why should we hire you?",
    why: "They're testing how you handle a weak spot. Stay honest and positive.",
    points: [
      { label: "Honest about it", kw: ["true", "c'est vrai", "honest", "it's true", "not yet", "pas encore", "entry", "debut"] },
      { label: "What you DO have (training, labs, projects)", kw: ["dec", "lab", "project", "projet", "npower", "training", "formation", "certif"] },
      { label: "Transferable skills (customer service)", kw: ["customer", "client", "sales", "vente", "subtech", "communicat"] },
      { label: "Learn fast / motivated", kw: ["learn", "apprend", "quick", "rapide", "motivat", "eager"] },
    ],
    tip: "Never pretend. 'You're right, I'm early in my career. Here's what I bring instead…' and list training, projects, customer skills." },

  { id: "salary", cat: "closing", type: "general", q: "What are your salary expectations?",
    why: "Whether you're in their budget, and whether you researched the market.",
    points: [
      { label: "A researched number or range", kw: ["000", "range", "fourchette", "around", "environ", "between", "entre", "per year", "par an", "annual"] },
      { label: "Flexible / open to the full package", kw: ["flexible", "open", "ouvert", "package", "benefits", "avantages", "discuss", "discuter"] },
    ],
    tip: "Give your researched range with confidence ('Based on my research for this role in Montreal, around X to Y'), then say you're open depending on the full package." },

  /* ---------------- BEHAVIORAL (STAR) ---------------- */
  { id: "difficult-customer", cat: "behavioral", type: "behavioral", q: "Tell me about a time you dealt with a difficult or angry customer.",
    why: "Calm under pressure, empathy, and that you solved it.",
    points: [
      { label: "Situation (where, who, what was wrong)", kw: ["customer", "client", "was upset", "etait fache", "angry", "frustr", "at subtech", "chez subtech", "once", "une fois"] },
      { label: "You listened / showed empathy", kw: ["listen", "ecout", "understand", "comprend", "calm", "calme", "apolog", "excus", "empath"] },
      { label: "What you did, step by step", kw: ["i explained", "j'ai explique", "i offered", "j'ai propose", "i checked", "j'ai verifie", "solution", "i found", "j'ai trouve"] },
      { label: "Result (how it ended)", kw: ["result", "resultat", "in the end", "finalement", "satisfied", "satisfait", "came back", "revenu", "thanked", "remerci", "bought", "achete"] },
    ],
    tip: "Use a real Subtech moment. Situation → what you needed to do → what YOU did → result. End positive." },

  { id: "pressure", cat: "behavioral", type: "behavioral", q: "Tell me about a time you worked under pressure or with many requests at once.",
    why: "Prioritizing and staying organized.",
    points: [
      { label: "The busy situation", kw: ["busy", "rush", "achalande", "many", "plusieurs", "deadline", "at the same time", "en meme temps", "pressure", "pression"] },
      { label: "How you prioritized", kw: ["priorit", "urgent", "first", "d'abord", "impact", "order", "ordre"] },
      { label: "How you stayed organized / communicated", kw: ["list", "liste", "note", "communicat", "told", "inform", "update", "calm"] },
      { label: "Result", kw: ["result", "resultat", "done", "termine", "on time", "a temps", "finished", "all"] },
    ],
    tip: "Busy day at Subtech or the end of a DEC term. Show HOW you decided what came first (urgency × impact)." },

  { id: "mistake", cat: "behavioral", type: "behavioral", q: "Tell me about a mistake you made and what you learned.",
    why: "Honesty, accountability, learning.",
    points: [
      { label: "A real mistake you owned", kw: ["mistake", "erreur", "i forgot", "j'ai oublie", "i should have", "j'aurais du", "my fault", "ma faute", "wrong"] },
      { label: "How you fixed it", kw: ["fixed", "corrige", "i told", "j'ai dit", "informed", "fix", "solved", "regle"] },
      { label: "What you learned / do differently now", kw: ["learned", "appris", "now i", "maintenant", "since then", "depuis", "always", "toujours", "lesson"] },
    ],
    tip: "Small but real (e.g. forgot to back up before a change in a lab). Spend most of the time on the fix and the lesson." },

  { id: "learn-fast", cat: "behavioral", type: "behavioral", q: "Tell me about a time you had to learn something new quickly.",
    why: "Help desk changes constantly: can you teach yourself?",
    points: [
      { label: "What you had to learn and why", kw: ["had to learn", "devais apprendre", "new", "nouveau", "never", "jamais", "first time", "premiere fois"] },
      { label: "How you learned it (docs, labs, videos)", kw: ["documentation", "doc", "tutorial", "video", "practice", "pratique", "lab", "tested", "teste", "course"] },
      { label: "Result / what you built", kw: ["result", "able to", "capable", "built", "construit", "working", "fonctionn", "deployed", "launched"] },
    ],
    tip: "Real examples: Unity + Blender for your game, Supabase for your portfolio's sign-in and database, Google Prompting Essentials." },

  { id: "teamwork", cat: "behavioral", type: "behavioral", q: "Tell me about a time you worked in a team. What was your role?",
    why: "Collaboration and communication.",
    points: [
      { label: "The team and the goal", kw: ["team", "equipe", "group", "groupe", "project", "projet", "classmates"] },
      { label: "Your specific role / actions", kw: ["my role", "mon role", "i was responsible", "j'etais responsable", "i did", "j'ai fait", "i handled"] },
      { label: "Communication / handling disagreement", kw: ["communicat", "meeting", "reunion", "agree", "disagree", "discuss", "discut", "shared", "partage"] },
      { label: "Result", kw: ["result", "resultat", "grade", "note", "finished", "termine", "success", "reussi", "delivered"] },
    ],
    tip: "A DEC team project or NPower group work. Say 'I' for your part, not just 'we'." },

  { id: "conflict", cat: "behavioral", type: "behavioral", q: "Tell me about a disagreement with a coworker or classmate. How did you handle it?",
    why: "Maturity: you talk it out, you don't escalate drama.",
    points: [
      { label: "The disagreement (briefly, no blame)", kw: ["disagree", "pas d'accord", "conflict", "conflit", "different", "opinion"] },
      { label: "You talked privately / listened", kw: ["talked", "parle", "listen", "ecout", "private", "prive", "understand", "comprend"] },
      { label: "Compromise / solution", kw: ["compromis", "compromise", "agreed", "entente", "solution", "together", "ensemble"] },
      { label: "Result / relationship after", kw: ["result", "after", "apres", "better", "mieux", "relationship", "relation", "worked"] },
    ],
    tip: "Keep the other person neutral. Focus on how you listened and found a middle ground." },

  { id: "above-beyond", cat: "behavioral", type: "behavioral", q: "Tell me about a time you went above and beyond for someone.",
    why: "Service mindset and initiative.",
    points: [
      { label: "The situation", kw: ["customer", "client", "friend", "ami", "family", "famille", "someone", "quelqu'un"] },
      { label: "The extra effort you made", kw: ["extra", "stayed", "reste", "followed up", "suivi", "called back", "rappele", "showed", "montre", "set up", "configure"] },
      { label: "Impact", kw: ["happy", "content", "thanked", "remerci", "came back", "revenu", "result", "saved"] },
    ],
    tip: "E.g. helping a Subtech customer set up and transfer data on a new phone even after the sale was done." },

  { id: "no-answer", cat: "behavioral", type: "behavioral", q: "Tell me about a time you didn't know the answer. What did you do?",
    why: "Honesty + resourcefulness. Never guess on a production system.",
    points: [
      { label: "You admitted you didn't know", kw: ["didn't know", "ne savais pas", "honest", "admit", "told them", "je lui ai dit"] },
      { label: "How you found the answer", kw: ["research", "recherche", "documentation", "knowledge base", "base de connaissances", "asked", "demande", "colleague", "collegue", "google"] },
      { label: "You followed up / escalated", kw: ["follow up", "suivi", "escalat", "called back", "rappele", "got back", "revenu"] },
    ],
    tip: "'I'm not sure, let me check and come back to you' + where you looked + you followed up within the time you promised." },

  /* ---------------- CUSTOMER SERVICE ---------------- */
  { id: "non-tech-explain", cat: "service", type: "technical", q: "How would you explain a technical problem to a non-technical user?",
    why: "Communication: no jargon, check they understood.",
    points: [
      { label: "Simple words, no jargon", kw: ["simple", "jargon", "plain", "termes simples", "everyday"] },
      { label: "An analogy / example", kw: ["analogy", "analogie", "like a", "comme un", "example", "exemple", "compare"] },
      { label: "Check understanding / be patient", kw: ["check", "verif", "understand", "comprend", "question", "patient", "repeat"] },
    ],
    tip: "Demonstrate: explain DNS or 'the server is down' to a grandparent in 2 sentences, then say you confirm they're comfortable." },

  { id: "vip-urgent", cat: "service", type: "technical", q: "A manager says their issue is urgent, but you're already helping someone else. What do you do?",
    why: "Prioritization by impact and following the process, while staying polite.",
    points: [
      { label: "Acknowledge them politely", kw: ["acknowledge", "polite", "poli", "understand", "comprend", "reassure", "rassur"] },
      { label: "Assess impact / urgency (priority matrix)", kw: ["impact", "urgency", "urgence", "priority", "priorit", "how many users", "combien", "business"] },
      { label: "Follow the ticket process / SLA", kw: ["ticket", "sla", "process", "processus", "queue", "file"] },
      { label: "Escalate or tell them when you'll get to it", kw: ["escalat", "colleague", "collegue", "supervisor", "superviseur", "minutes", "eta", "inform"] },
    ],
    tip: "Priority = impact × urgency, not job title. Log it, give a realistic time, escalate if it's really critical." },

  { id: "repeat-caller", cat: "service", type: "technical", q: "A user calls for the third time about the same problem. How do you handle it?",
    why: "Empathy + root-cause thinking instead of quick fixes.",
    points: [
      { label: "Empathy / apology", kw: ["sorry", "desole", "understand", "comprend", "frustrat", "empath"] },
      { label: "Review ticket history", kw: ["history", "historique", "previous", "precedent", "ticket", "notes"] },
      { label: "Find the root cause, not a workaround", kw: ["root cause", "cause", "underlying", "permanent", "fix it for good"] },
      { label: "Escalate / follow up", kw: ["escalat", "level 2", "niveau 2", "follow up", "suivi", "check back"] },
    ],
    tip: "Read the ticket history first so they don't repeat themselves, then aim for the root cause or escalate it with full notes." },

  { id: "good-service", cat: "service", type: "general", q: "What does excellent customer service mean to you?",
    why: "Your service values.",
    points: [
      { label: "Listening / understanding the need", kw: ["listen", "ecout", "understand", "comprend", "need", "besoin"] },
      { label: "Solving it (not just being nice)", kw: ["solve", "resoudre", "solution", "fix", "regl"] },
      { label: "Clear communication + follow-up", kw: ["communicat", "inform", "follow", "suivi", "update", "clear", "clair"] },
      { label: "Respect / patience", kw: ["respect", "patient", "courtois", "polite", "kind"] },
    ],
    tip: "Listen, solve, keep them informed, follow up. One example from Subtech makes it real." },

  /* ---------------- HELP DESK TROUBLESHOOTING ---------------- */
  { id: "troubleshoot-method", cat: "helpdesk", type: "technical", q: "Walk me through how you troubleshoot a problem.",
    why: "A method (CompTIA 6 steps), not random clicking.",
    points: [
      { label: "Identify: ask questions, reproduce", kw: ["identify", "identifier", "question", "reproduc", "what changed", "qu'est-ce qui a change", "gather", "information"] },
      { label: "Theory of probable cause (simple first)", kw: ["theory", "theorie", "cause", "simple", "obvious", "evident"] },
      { label: "Test the theory", kw: ["test", "verif", "confirm"] },
      { label: "Plan and implement the fix", kw: ["plan", "implement", "fix", "corrig", "apply", "appliqu"] },
      { label: "Verify it works for the user", kw: ["verify", "verif", "works", "fonctionne", "user confirm", "test again"] },
      { label: "Document it", kw: ["document", "ticket", "notes", "knowledge base"] },
    ],
    tip: "The CompTIA method: identify → theory → test → plan/implement → verify full functionality → document. Add 'escalate if needed'." },

  { id: "no-internet", cat: "helpdesk", type: "technical", q: "A user says 'the internet isn't working'. What do you do?",
    why: "Classic: do you go layer by layer?",
    points: [
      { label: "Scope: just them or everyone?", kw: ["everyone", "tout le monde", "others", "autres", "just them", "only", "seulement", "scope"] },
      { label: "Physical: cable / Wi-Fi / airplane mode", kw: ["cable", "wi-fi", "wifi", "airplane", "avion", "plugged", "branche", "link light"] },
      { label: "ipconfig: IP address (169.254 = DHCP problem)", kw: ["ipconfig", "ip address", "adresse ip", "169.254", "apipa", "dhcp"] },
      { label: "ping gateway / ping 8.8.8.8", kw: ["ping", "gateway", "passerelle", "8.8.8.8"] },
      { label: "DNS test (nslookup / ping a name)", kw: ["dns", "nslookup", "flushdns"] },
      { label: "Browser / proxy / VPN", kw: ["browser", "navigateur", "proxy", "vpn", "another site", "autre site"] },
    ],
    tip: "Is it only them? → cable/Wi-Fi → ipconfig → ping gateway → ping 8.8.8.8 → ping google.com (DNS) → browser/proxy. Fix, verify, document." },

  { id: "slow-pc", cat: "helpdesk", type: "technical", q: "A user's computer is very slow. How do you troubleshoot it?",
    why: "Systematic checks of resources and causes.",
    points: [
      { label: "Ask: since when, what changed, all the time?", kw: ["since when", "depuis quand", "changed", "change", "always", "toujours", "when"] },
      { label: "Task Manager: CPU / RAM / disk", kw: ["task manager", "gestionnaire des taches", "cpu", "ram", "memory", "memoire", "disk", "disque"] },
      { label: "Startup programs", kw: ["startup", "demarrage"] },
      { label: "Disk space / disk health", kw: ["disk space", "espace", "full", "plein", "cleanup", "nettoyage", "ssd", "chkdsk", "smart"] },
      { label: "Malware scan", kw: ["malware", "virus", "defender", "scan", "antivirus"] },
      { label: "Updates / restart", kw: ["update", "mise a jour", "restart", "redemarr", "reboot", "driver", "pilote"] },
    ],
    tip: "Questions first, then Task Manager, startup apps, disk space, malware scan, updates/drivers. Hardware (RAM/SSD) last." },

  { id: "printer", cat: "helpdesk", type: "technical", q: "A user can't print. Walk me through it.",
    why: "Methodical checks from the simple to the complex.",
    points: [
      { label: "Printer side: on, paper, errors, jams", kw: ["paper", "papier", "jam", "bourrage", "toner", "error", "erreur", "on", "allume", "display"] },
      { label: "Only this user or everyone?", kw: ["everyone", "tout le monde", "others", "only", "seulement", "other users"] },
      { label: "Right printer / default / queue", kw: ["default", "par defaut", "queue", "file d'attente", "selected", "right printer"] },
      { label: "Restart print spooler", kw: ["spooler", "spouleur", "print spooler", "services.msc"] },
      { label: "Network / driver", kw: ["driver", "pilote", "network", "reseau", "ip", "ping", "reinstall", "reinstaller"] },
    ],
    tip: "Physical → scope (one user or all) → print queue/default printer → restart Print Spooler → driver/network → document." },

  { id: "bsod", cat: "helpdesk", type: "technical", q: "A computer shows a blue screen (BSOD). What do you do?",
    why: "Can you collect info and narrow it to driver / hardware / software?",
    points: [
      { label: "Write down the stop code", kw: ["stop code", "code d'arret", "error code", "code", "qr"] },
      { label: "What changed recently (driver, update, hardware)", kw: ["recent", "recemment", "changed", "update", "mise a jour", "driver", "pilote", "installed"] },
      { label: "Event Viewer / minidump", kw: ["event viewer", "observateur", "minidump", "dump", "log", "journal"] },
      { label: "Safe Mode / rollback / System Restore", kw: ["safe mode", "mode sans echec", "rollback", "restaur", "system restore", "uninstall"] },
      { label: "Hardware tests (RAM, disk)", kw: ["memory diagnostic", "memtest", "ram", "chkdsk", "disk", "sfc", "hardware", "materiel"] },
    ],
    tip: "Stop code → what changed → Event Viewer → Safe Mode and roll back → sfc /scannow, memory and disk tests → escalate/replace hardware." },

  { id: "escalate", cat: "helpdesk", type: "technical", q: "When do you escalate a ticket to Level 2?",
    why: "Knowing your limits and the process.",
    points: [
      { label: "Outside your access / skills", kw: ["access", "acces", "permission", "skill", "beyond", "outside", "hors"] },
      { label: "Time limit / SLA reached", kw: ["sla", "time", "temps", "minutes", "too long"] },
      { label: "Many users / critical impact", kw: ["many users", "plusieurs utilisateurs", "outage", "panne", "critical", "critique", "server", "serveur", "security"] },
      { label: "Clear notes when you escalate", kw: ["notes", "document", "steps", "etapes", "tried", "essaye", "details"] },
      { label: "Keep the user informed", kw: ["inform", "user", "utilisateur", "update", "tell"] },
    ],
    tip: "Escalate when it's beyond your access/skill, past the time limit, or high impact. Hand over clear notes of what you tried and keep the user updated." },

  { id: "ticketing", cat: "helpdesk", type: "technical", q: "What makes a good ticket? What do you write in it?",
    why: "Documentation habits.",
    points: [
      { label: "User, contact, device", kw: ["user", "utilisateur", "contact", "device", "appareil", "asset", "computer name"] },
      { label: "Clear problem description + error message", kw: ["description", "error", "erreur", "message", "symptom"] },
      { label: "Steps tried / troubleshooting done", kw: ["steps", "etapes", "tried", "essaye", "done", "troubleshoot"] },
      { label: "Priority / category", kw: ["priority", "priorit", "category", "categorie", "impact", "urgency"] },
      { label: "Resolution / follow-up", kw: ["resolution", "solution", "resolved", "resolu", "follow", "suivi", "closed", "ferme"] },
    ],
    tip: "Someone else should be able to pick it up without calling the user again. Mention tools like ServiceNow, Jira, Zendesk, Freshservice." },

  { id: "remote-tools", cat: "helpdesk", type: "technical", q: "How would you support a user remotely?",
    why: "Tools and etiquette for remote sessions.",
    points: [
      { label: "Remote tools (Quick Assist, RDP, TeamViewer…)", kw: ["quick assist", "assistance rapide", "rdp", "remote desktop", "teamviewer", "anydesk", "bomgar", "beyondtrust", "intune"] },
      { label: "Verify identity / ask permission", kw: ["permission", "consent", "identity", "identite", "verify", "verif"] },
      { label: "Explain what you're doing", kw: ["explain", "expliqu", "tell", "walk", "guide"] },
      { label: "Phone / chat / email communication", kw: ["phone", "telephone", "chat", "email", "courriel", "teams"] },
    ],
    tip: "Verify who they are, ask permission, connect with the company tool, explain each step, confirm it works, document." },

  /* ---------------- WINDOWS, AD & M365 ---------------- */
  { id: "password-reset", cat: "windows", type: "technical", q: "A user is locked out / forgot their password. What do you do?",
    why: "Security first: verify identity before resetting.",
    points: [
      { label: "Verify identity first", kw: ["verify", "verif", "identity", "identite", "employee id", "security question", "manager", "callback"] },
      { label: "Unlock / reset in Active Directory (ADUC)", kw: ["active directory", "ad", "aduc", "users and computers", "unlock", "deverrouill", "reset", "reinitialis"] },
      { label: "Force change at next logon", kw: ["next logon", "prochaine ouverture", "must change", "temporary", "temporaire"] },
      { label: "Check why it locked (cached credentials, phone)", kw: ["why", "pourquoi", "cached", "phone", "telephone", "mapped drive", "lockout"] },
      { label: "Self-service (SSPR) / MFA", kw: ["self-service", "sspr", "mfa", "authenticator", "entra"] },
    ],
    tip: "Never reset before verifying identity. Then unlock/reset in ADUC (or Entra), tick 'must change at next logon', and look for what's locking it." },

  { id: "ad-what", cat: "windows", type: "technical", q: "What is Active Directory and what do you use it for?",
    why: "Core knowledge for any Windows shop.",
    points: [
      { label: "Directory service for users, computers, groups", kw: ["directory", "annuaire", "users", "utilisateurs", "computers", "ordinateurs", "groups", "groupes"] },
      { label: "Authentication / domain controller", kw: ["authentication", "authentification", "login", "domain controller", "controleur de domaine", "kerberos", "domain", "domaine"] },
      { label: "OUs and Group Policy", kw: ["ou", "organizational unit", "unite d'organisation", "group policy", "gpo", "strategie de groupe"] },
      { label: "Help desk tasks (reset, unlock, groups)", kw: ["reset", "unlock", "deverrouill", "create", "creer", "disable", "desactiv", "add to group"] },
    ],
    tip: "One sentence definition + domain controllers + OUs/GPOs + the daily help desk tasks you'd do in ADUC." },

  { id: "gpo", cat: "windows", type: "technical", q: "What is a Group Policy (GPO) and how do you force it to apply?",
    why: "Basic AD admin knowledge.",
    points: [
      { label: "Central settings for users/computers", kw: ["settings", "parametres", "central", "policy", "strategie", "users", "computers"] },
      { label: "Linked to OUs / domain", kw: ["ou", "linked", "lie", "domain", "domaine", "site"] },
      { label: "gpupdate /force", kw: ["gpupdate"] },
      { label: "Check with gpresult / rsop", kw: ["gpresult", "rsop"] },
    ],
    tip: "Example GPOs: password policy, mapped drives, wallpaper, USB block. Force with gpupdate /force, check with gpresult /r." },

  { id: "onboarding", cat: "windows", type: "technical", q: "A new employee starts Monday. What do you set up?",
    why: "Process thinking for onboarding.",
    points: [
      { label: "Account (AD / Entra) + groups based on role", kw: ["account", "compte", "active directory", "entra", "groups", "groupes", "role"] },
      { label: "Email / Microsoft 365 license", kw: ["email", "courriel", "license", "licence", "m365", "office 365", "outlook", "mailbox"] },
      { label: "Laptop imaged / Intune / Autopilot", kw: ["laptop", "portable", "image", "intune", "autopilot", "computer", "poste"] },
      { label: "Access: shared drives, apps, printers, VPN", kw: ["drive", "lecteur", "share", "partage", "app", "printer", "imprimante", "vpn", "access", "acces"] },
      { label: "MFA + welcome / first-day help", kw: ["mfa", "authenticator", "welcome", "first day", "premier jour", "orientation", "train"] },
    ],
    tip: "Account → license/email → device → access by role (least privilege) → MFA → be there the first morning. Offboarding is the reverse." },

  { id: "outlook", cat: "windows", type: "technical", q: "Outlook won't open or keeps crashing. What do you try?",
    why: "Common M365 ticket.",
    points: [
      { label: "Safe mode (outlook.exe /safe) / add-ins", kw: ["safe", "/safe", "add-in", "complement"] },
      { label: "Repair Office", kw: ["repair", "reparer", "quick repair", "online repair"] },
      { label: "New profile / OST rebuild", kw: ["profile", "profil", "ost", "pst", "new profile"] },
      { label: "Check web access (OWA) / service health", kw: ["owa", "outlook web", "web", "service health", "outage", "panne"] },
      { label: "Updates", kw: ["update", "mise a jour"] },
    ],
    tip: "Does Outlook on the web work? (account vs app) → safe mode/add-ins → repair Office → new profile → escalate." },

  { id: "m365-tools", cat: "windows", type: "technical", q: "What Microsoft 365 admin tasks would you do in help desk?",
    why: "Familiarity with the M365 admin center / Entra / Intune.",
    points: [
      { label: "Users and licenses (M365 admin center)", kw: ["admin center", "centre d'administration", "license", "licence", "users", "utilisateurs"] },
      { label: "Entra ID (Azure AD): MFA, password, groups", kw: ["entra", "azure ad", "azure active directory", "mfa", "groups", "groupes"] },
      { label: "Exchange: mailbox, shared mailbox, permissions", kw: ["exchange", "shared mailbox", "boite partagee", "mailbox", "permission", "distribution"] },
      { label: "Teams / SharePoint / OneDrive", kw: ["teams", "sharepoint", "onedrive"] },
      { label: "Intune: devices", kw: ["intune", "device", "appareil", "autopilot", "compliance"] },
    ],
    tip: "Name the portals: M365 admin center, Entra ID, Exchange admin, Intune. Give 1 task for each." },

  { id: "cmd-tools", cat: "windows", type: "technical", q: "Which Windows commands do you use most for troubleshooting?",
    why: "Quick check of your toolbox.",
    points: [
      { label: "ipconfig (/all, /release, /renew, /flushdns)", kw: ["ipconfig"] },
      { label: "ping / tracert", kw: ["ping", "tracert", "pathping"] },
      { label: "nslookup", kw: ["nslookup"] },
      { label: "sfc / DISM / chkdsk", kw: ["sfc", "dism", "chkdsk"] },
      { label: "gpupdate / gpresult", kw: ["gpupdate", "gpresult"] },
      { label: "netstat / tasklist / PowerShell", kw: ["netstat", "tasklist", "taskkill", "powershell", "get-"] },
    ],
    tip: "Say what each one is FOR, not just its name. Bonus: one PowerShell command (Get-ADUser, Test-NetConnection)." },

  /* ---------------- NETWORKING ---------------- */
  { id: "dns", cat: "network", type: "technical", q: "What is DNS? How would you troubleshoot a DNS problem?",
    why: "The #1 networking question.",
    points: [
      { label: "Translates names to IP addresses", kw: ["name", "nom", "ip", "translate", "tradui", "resolve", "resou", "phone book", "annuaire"] },
      { label: "Symptom: IP works but names don't", kw: ["8.8.8.8", "by ip", "par ip", "names don't", "noms ne"] },
      { label: "nslookup", kw: ["nslookup"] },
      { label: "ipconfig /flushdns", kw: ["flushdns", "flush"] },
      { label: "Check DNS server settings", kw: ["dns server", "serveur dns", "settings", "parametres", "ipconfig /all"] },
    ],
    tip: "'DNS is the phone book of the internet.' Test: ping 8.8.8.8 works but ping google.com fails → DNS → nslookup, flushdns, check DNS server." },

  { id: "dhcp", cat: "network", type: "technical", q: "What is DHCP? What does a 169.254.x.x address mean?",
    why: "Basic networking.",
    points: [
      { label: "Automatically gives IP settings", kw: ["automatic", "automatique", "assign", "attribu", "ip address", "adresse ip", "lease", "bail"] },
      { label: "Gives gateway + DNS too", kw: ["gateway", "passerelle", "dns", "subnet", "masque"] },
      { label: "DORA process", kw: ["dora", "discover", "offer", "request", "acknowledge"] },
      { label: "169.254 = APIPA = no DHCP server reached", kw: ["apipa", "169.254", "no dhcp", "couldn't reach", "pas de dhcp", "self-assigned"] },
      { label: "Fix: ipconfig /release /renew, check cable/server", kw: ["release", "renew", "cable", "server", "serveur"] },
    ],
    tip: "DHCP hands out IP, mask, gateway, DNS (DORA). 169.254 = APIPA: it couldn't reach DHCP → check cable/Wi-Fi, ipconfig /renew, DHCP server." },

  { id: "osi", cat: "network", type: "technical", q: "Can you explain the OSI model?",
    why: "Theory you'll use to troubleshoot layer by layer.",
    points: [
      { label: "7 layers named", kw: ["physical", "physique", "data link", "liaison", "network", "reseau", "transport", "session", "presentation", "application"] },
      { label: "Examples per layer (cable, switch/MAC, router/IP, TCP/UDP)", kw: ["mac", "switch", "commutateur", "router", "routeur", "ip", "tcp", "udp", "http"] },
      { label: "Used for troubleshooting bottom-up", kw: ["troubleshoot", "depann", "bottom", "layer by layer", "couche par couche", "start at"] },
    ],
    tip: "List 7 layers with one example each and say you troubleshoot from layer 1 (cable) up. Mnemonic: Please Do Not Throw Sausage Pizza Away." },

  { id: "tcp-udp", cat: "network", type: "technical", q: "What's the difference between TCP and UDP? Name some common ports.",
    why: "Fundamentals.",
    points: [
      { label: "TCP: connection, reliable", kw: ["reliable", "fiable", "connection", "connexion", "handshake", "acknowledg"] },
      { label: "UDP: fast, no guarantee", kw: ["fast", "rapide", "no guarantee", "sans garantie", "connectionless", "streaming", "video", "voip", "game"] },
      { label: "Ports: 80/443 HTTP(S)", kw: ["80", "443", "http"] },
      { label: "Ports: 53 DNS, 67/68 DHCP", kw: ["53", "67", "68"] },
      { label: "Ports: 3389 RDP, 22 SSH, 25/587 SMTP", kw: ["3389", "22", "25", "587", "smtp", "ssh", "rdp"] },
    ],
    tip: "TCP = registered mail (confirmed), UDP = shouting across the room (fast). Ports: 20/21 FTP, 22 SSH, 25 SMTP, 53 DNS, 80, 443, 3389 RDP." },

  { id: "switch-router", cat: "network", type: "technical", q: "What's the difference between a switch, a router and a firewall?",
    why: "Fundamentals.",
    points: [
      { label: "Switch: connects devices in a LAN (MAC)", kw: ["switch", "commutateur", "lan", "mac", "local"] },
      { label: "Router: connects networks (IP), to the internet", kw: ["router", "routeur", "networks", "reseaux", "ip", "internet", "wan"] },
      { label: "Firewall: filters traffic by rules", kw: ["firewall", "pare-feu", "filter", "filtr", "rules", "regles", "block", "bloqu"] },
    ],
    tip: "Switch = inside the building (MAC), router = between networks (IP), firewall = the security guard deciding what's allowed." },

  { id: "vpn", cat: "network", type: "technical", q: "A remote user can't connect to the VPN. What do you check?",
    why: "Remote work is everywhere.",
    points: [
      { label: "Their internet works first", kw: ["internet", "home network", "reseau maison", "other sites"] },
      { label: "Credentials / MFA / account locked", kw: ["password", "mot de passe", "credentials", "mfa", "locked", "verrouill", "expired", "expire"] },
      { label: "Exact error message", kw: ["error", "erreur", "message", "code"] },
      { label: "VPN client version / reinstall / certificate", kw: ["client", "version", "reinstall", "reinstaller", "certificate", "certificat", "update"] },
      { label: "Is it everyone? Server status", kw: ["everyone", "tout le monde", "server", "serveur", "outage", "panne", "others"] },
    ],
    tip: "Internet OK? → error message → account/password/MFA → client/cert → is the VPN down for everyone? → escalate to network team." },

  /* ---------------- SECURITY ---------------- */
  { id: "phishing", cat: "security", type: "technical", q: "A user clicked on a phishing link. What do you do?",
    why: "Incident response basics, speed, no blame.",
    points: [
      { label: "Disconnect / isolate the device", kw: ["disconnect", "deconnect", "isolate", "isoler", "network", "reseau", "unplug"] },
      { label: "Reset password + revoke sessions / MFA check", kw: ["reset", "password", "mot de passe", "session", "revoke", "mfa"] },
      { label: "Report to security team / escalate", kw: ["security team", "equipe de securite", "report", "signal", "escalat", "soc"] },
      { label: "Scan the device", kw: ["scan", "antivirus", "defender", "malware"] },
      { label: "Find out what they entered / no blame / awareness", kw: ["what they entered", "credentials", "blame", "blamer", "awareness", "sensibilis", "training", "formation"] },
    ],
    tip: "Act fast: isolate, reset password and kill sessions, report to security, scan, then educate without blaming. Follow the company incident process." },

  { id: "phishing-signs", cat: "security", type: "general", q: "How do you recognize a phishing email?",
    why: "Security awareness, very important in banks.",
    points: [
      { label: "Suspicious sender / domain", kw: ["sender", "expediteur", "domain", "domaine", "address", "adresse", "spoof"] },
      { label: "Urgency / threats", kw: ["urgent", "urgence", "pressure", "threat", "menace", "immediately"] },
      { label: "Links / attachments (hover to check)", kw: ["link", "lien", "hover", "survol", "attachment", "piece jointe", "url"] },
      { label: "Asks for passwords / money / info", kw: ["password", "mot de passe", "credentials", "money", "argent", "information", "gift card"] },
      { label: "Report it (Report button)", kw: ["report", "signal", "security", "securite"] },
    ],
    tip: "Sender, urgency, links (hover), requests for info, spelling/greeting. Never click: report it." },

  { id: "least-privilege", cat: "security", type: "general", q: "What is the principle of least privilege?",
    why: "Core security concept for access management.",
    points: [
      { label: "Only the access needed to do the job", kw: ["only", "seulement", "minimum", "need", "besoin", "necessary", "necessaire"] },
      { label: "Why: limits damage / risk", kw: ["risk", "risque", "damage", "dommage", "breach", "limit", "attack"] },
      { label: "How: groups/roles, no daily admin rights, review access", kw: ["group", "groupe", "role", "admin", "review", "revision", "remove", "retire"] },
    ],
    tip: "Example: a teller doesn't need admin on their PC. Give access by role/group, remove it when they change jobs." },

  { id: "mfa", cat: "security", type: "general", q: "What is MFA and why is it important?",
    why: "Basic security knowledge.",
    points: [
      { label: "Two or more factors", kw: ["two", "deux", "multiple", "factor", "facteur", "2fa"] },
      { label: "Know / have / are (examples)", kw: ["password", "mot de passe", "phone", "telephone", "app", "authenticator", "fingerprint", "empreinte", "token", "code"] },
      { label: "Protects even if the password is stolen", kw: ["stolen", "vole", "leaked", "even if", "meme si", "phish", "protect", "proteg"] },
    ],
    tip: "Something you know + have + are. Stops most account takeovers even when the password leaked." },

  { id: "backup", cat: "security", type: "general", q: "What is the 3-2-1 backup rule?",
    why: "Data protection basics.",
    points: [
      { label: "3 copies of the data", kw: ["3 copies", "three copies", "trois copies", "3 copie"] },
      { label: "2 different types of media", kw: ["2 different", "two different", "deux", "media", "support"] },
      { label: "1 offsite / cloud", kw: ["offsite", "hors site", "cloud", "1 off", "one off", "remote", "ailleurs"] },
      { label: "Test restores", kw: ["test", "restore", "restaur"] },
    ],
    tip: "3 copies, 2 media, 1 offsite. Bonus: a backup you never tested restoring isn't a backup." },

  /* ---------------- SYSADMIN / BANK BRANCH ---------------- */
  { id: "branch-sysadmin", cat: "sysadmin", type: "general", q: "What do you think a branch systems administrator does day to day?",
    why: "Do you understand the job (ScotiaMcLeod branch role)?",
    points: [
      { label: "Support the branch's users (advisors, staff)", kw: ["users", "utilisateurs", "advisors", "conseillers", "staff", "employes", "support"] },
      { label: "Workstations, printers, phones, AV/meeting rooms", kw: ["workstation", "poste", "printer", "imprimante", "phone", "telephone", "meeting", "monitor", "ecran"] },
      { label: "Accounts and access", kw: ["account", "compte", "access", "acces", "permission", "active directory"] },
      { label: "Work with central IT / vendors, escalate", kw: ["central", "head office", "siege", "vendor", "fournisseur", "escalat", "ticket"] },
      { label: "Security / compliance / inventory", kw: ["security", "securite", "compliance", "conformite", "inventory", "inventaire", "asset", "patch"] },
    ],
    tip: "On-site IT person for the branch: users, devices, access, working with head-office IT, keeping things secure and documented." },

  { id: "bank-security", cat: "sysadmin", type: "general", q: "Why is security and confidentiality so important in a bank / wealth management firm?",
    why: "Trust, regulations, client data.",
    points: [
      { label: "Client financial and personal data", kw: ["client", "data", "donnees", "personal", "personnel", "financial", "financ", "confidential"] },
      { label: "Regulations / compliance", kw: ["regulation", "reglement", "compliance", "conformite", "law", "loi", "audit", "osfi", "privacy"] },
      { label: "Trust / reputation", kw: ["trust", "confiance", "reputation"] },
      { label: "Your behavior: follow procedures, lock screen, report", kw: ["procedure", "lock", "verrouill", "report", "signal", "policy", "politique", "never share"] },
    ],
    tip: "Client money and data = trust. Mention you follow procedures exactly, verify identity, lock your screen, and report anything suspicious." },

  { id: "change-mgmt", cat: "sysadmin", type: "general", q: "Before making a change on a system, what do you do?",
    why: "Change management: no cowboy changes in a bank.",
    points: [
      { label: "Approval / change ticket", kw: ["approval", "approbation", "change request", "demande de changement", "ticket", "cab"] },
      { label: "Backup / rollback plan", kw: ["backup", "sauvegarde", "rollback", "retour arriere", "snapshot"] },
      { label: "Test first", kw: ["test", "lab", "pilot", "pilote"] },
      { label: "Schedule outside business hours / tell users", kw: ["schedule", "planifi", "after hours", "hors des heures", "maintenance window", "inform", "users"] },
      { label: "Document", kw: ["document"] },
    ],
    tip: "Request/approval → backup + rollback plan → test → maintenance window + notify users → do it → verify → document." },

  { id: "hardware-swap", cat: "sysadmin", type: "technical", q: "How would you set up / replace a workstation for an advisor?",
    why: "Hands-on deployment process.",
    points: [
      { label: "Back up / migrate user data", kw: ["backup", "sauvegarde", "data", "donnees", "migrat", "onedrive", "profile"] },
      { label: "Image / Autopilot / join domain", kw: ["image", "autopilot", "intune", "domain", "domaine", "join", "joindre"] },
      { label: "Apps, printers, peripherals (multiple monitors)", kw: ["app", "software", "logiciel", "printer", "imprimante", "monitor", "ecran", "dock"] },
      { label: "Test with the user", kw: ["test", "user", "utilisateur", "verify", "verif", "confirm"] },
      { label: "Asset inventory / wipe old device", kw: ["asset", "inventory", "inventaire", "wipe", "effacer", "dispose", "tag"] },
    ],
    tip: "Backup → image/Autopilot → apps and peripherals → test with them → update inventory and securely wipe the old one." },

  /* ---------------- CLOSING ---------------- */
  { id: "questions-for-us", cat: "closing", type: "general", q: "Do you have any questions for us?",
    why: "Always have 2–3. It shows interest.",
    points: [
      { label: "About the role / a typical day", kw: ["typical day", "journee type", "day to day", "role", "poste"] },
      { label: "About the team / tools", kw: ["team", "equipe", "tools", "outils", "ticketing", "how many"] },
      { label: "About training / growth", kw: ["training", "formation", "growth", "evolution", "certif", "learn"] },
      { label: "About success / next steps", kw: ["success", "succes", "first 90", "90 days", "next step", "prochaine etape"] },
    ],
    tip: "Write the 3 questions you'd really ask. Never say 'No, I'm good.' Don't open with salary or vacation." },

  { id: "availability", cat: "closing", type: "general", q: "When can you start? Are you available for on-site / evening / on-call work?",
    why: "Logistics and flexibility.",
    points: [
      { label: "Start date (immediately)", kw: ["immediately", "immediatement", "now", "right away", "tout de suite", "available", "disponible"] },
      { label: "Flexibility on schedule / on-site", kw: ["flexible", "evening", "soir", "on-site", "sur place", "on-call", "garde", "weekend"] },
      { label: "Work authorization / no sponsorship needed", kw: ["permit", "permis", "pgwp", "sponsor", "authorized", "autorise", "citizen", "resident"] },
    ],
    tip: "Give a clear start date, your work authorization (and that you need no sponsorship if that's true), and be honest about schedule and transport limits." },
];
