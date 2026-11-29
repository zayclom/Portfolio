/* =====================================================================
   PUBLIC CONTENT: what every visitor sees. Only finished work goes here.
   (My private assets are NOT in this repo: they load from my database
   after I sign in, in the "My hub" tab.)
   ===================================================================== */
const ABOUT = {
  name: "Moad Elhoussaini",
  handle: "zayc",
  title: "Computer Science Technician",
  tagline: "Web apps, IT support and networks by day. Skate games, guitar and drawing the rest of the time.",
  location: "Montreal, QC",
  education: "DEC in Computer Science, Cégep de Montréal",
  languages: "French, English, Arabic",
  interests: "Skateboarding, guitar, drawing, game dev",
  bio: [
    "I'm a young professional from Montreal who likes building solutions and solving problems. Whether it's software development, network configuration or troubleshooting, I care about work that is efficient, reliable and well done.",
    "I graduated in Computer Science from Cégep de Montréal and I'm looking to join a team where I can contribute and keep learning. People describe me as efficient, creative and positive, with a collaborative, results-oriented approach.",
    "Outside of tech I skate, play guitar and draw. I'm also building Grunge, a 3D skateboarding game, on my own in Unity and Blender.",
  ],
  cv: "ResumeMoad.pdf",
  email: "moadelhoussaini2@gmail.com",
  links: [["LinkedIn", "https://www.linkedin.com/in/moad-elhoussaini"], ["GitHub", "https://github.com/zayclom"]],
  skills: {
    "IT & Networking": ["Windows Server", "Ubuntu Linux", "macOS", "TCP/IP", "DNS & DHCP", "VPN", "Firewalls", "Active Directory", "Office 365", "VMware", "Hyper-V", "ServiceNow", "Jira", "PowerShell", "Bash", "MFA", "Azure", "Google Workspace"],
    "Programming & Web": ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React", "Node.js", "Python", "Responsive design", "OOP", "Git/GitHub"],
    "Databases": ["MySQL", "SQLite", "MongoDB", "SQL Server", "Firebase", "Supabase (Postgres)"],
    "APIs & Frameworks": ["REST API", "ASP.NET", "Flask", "AWS"],
    "Game dev & 3D": ["Unity 6", "C#", "Blender: modelling, UVs, rigging, animation"],
    "Creative": ["Krita", "Photoshop", "Premiere Pro", "DaVinci Resolve", "Cakewalk", "Guitar"],
  },
};

/* status: "Finished" or "Work in progress". group decides the section. */
const PROJECTS = [
  { id: "kitchen", group: "Featured", status: "Finished", name: "Kitchen & Health Tracker", type: "Web app",
    thumb: "img/kitchen-tracker.jpg",
    desc: "Log the meals you cook and watch a 0–100 health bar fill up. Meal builder with live nutrition, recipe suggestions based on what your day still needs, targets from your profile (Mifflin-St Jeor) and a 14-day history.",
    tags: ["JavaScript", "HTML/CSS", "Supabase"], try: "#health", tryLabel: "Try it here" },
  { id: "this-site", group: "Featured", status: "Finished", name: "This portfolio + productivity hub", type: "Web app",
    thumb: "img/this-site.jpg",
    desc: "A static GitHub Pages site with real accounts: a to-do list with sub-tasks, the health tracker and a theme editor, saved per user in Supabase with row-level security (or in your browser as a guest). A private asset hub only I can open.",
    tags: ["JavaScript", "Supabase", "Auth", "RLS"], try: "#todo", tryLabel: "Use the to-do list" },
  { id: "grunge", group: "Featured", status: "Work in progress", name: "Grunge", type: "3D game · Unity 6",
    thumb: "img/grunge-gameplay.jpg", gallery: ["img/grunge-pitch.jpg", "img/grunge-mo.jpg", "img/grunge-governor.jpg", "img/grunge-weapons.jpg"],
    desc: "A skateboarding game where Mo fights a corrupt governor's agents with tricks, combos and board weapons, set in an open-world Montreal. Everything is mine: C# gameplay, Blender models, rigs and animations, Krita concept art and the guitar soundtrack.",
    tags: ["Unity 6", "C#", "Blender", "Krita"] },
  ...[
    ["MIBR Auto-Detection (AI Images)", "Automated image recognition tool using AI for object detection and classification.", ["Python", "Flask", "AI/ML"]],
    ["Online Library Website", "Book management and lending system with a relational database and a clear interface.", ["PHP", "MySQL", "HTML/CSS"]],
    ["Android Delivery App", "Mobile delivery app with real-time tracking and database management.", ["Java", "Android", "Firebase"]],
    ["IoT Smart LED Control", "Real-time link between a Raspberry Pi, an interactive button and automated LED lighting.", ["Raspberry Pi", "Python", "IoT"]],
    ["Energy Drinks E-commerce", "Online ordering platform for energy drinks with integrated payment.", ["React", "MongoDB", "Node.js"]],
    ["Windows Calculator App", "Desktop calculator with a modern interface and advanced functions.", ["C#", "WPF", "Windows"]],
  ].map(([name, desc, tags], i) => ({ id: "college-" + (i + 1), group: "College projects", status: "Finished", name, type: "College project", desc, tags })),
];
const PROJECT_GROUPS = ["Featured", "College projects"];
