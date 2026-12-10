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
  education: "DEC in Computer Science, Institut Teccart",
  languages: "French (TCF Canada certified), English (IELTS certified), Arabic",
  certifications: "Google Prompting Essentials, Google / Coursera (2026)",
  certificationsUrl: "https://www.coursera.org/account/accomplishments/specialization/UJGXRSPRYKOG",
  interests: "Skateboarding, guitar, drawing, game dev",
  bio: [
    "I'm a young professional from Montreal who likes building solutions and solving problems. Whether it's software development, network configuration or troubleshooting, I care about work that is efficient, reliable and well done.",
    "I graduated in Computer Science from Institut Teccart and I'm looking to join a team where I can contribute and keep learning. People describe me as efficient, creative and positive, with a collaborative, results-oriented approach.",
    "Outside of tech I skate, play guitar and draw. I'm also building Grunge, a 3D skateboarding game, on my own in Unity and Blender.",
  ],
  cv: "ResumeMoad.pdf",
  strengths: [
    ["Self-taught", "I taught myself Unity, Blender, Krita, video editing and live streaming. When I don't know how to do something, I learn it."],
    ["Persistent", "My 3D game has gone through more than 150 versions. I don't drop a project halfway."],
    ["Creative", "Drawing, 3D, animation, guitar. I have ideas and I know how to give them shape."],
    ["Versatile", "Code, art, video, social media, web. I adapt quickly to new tools and new tasks."],
    ["Organized", "I run a big project alone from start to finish, breaking a large goal into small steps."],
  ],
  proof: "I built a 3D video game on my own: the models, the animations, the code and the promotion, with more than 150 updates. It shows I'm self-taught, creative, and that I finish what I start.",
  seeking: "An IT support / help desk role where I can help people, solve problems and keep learning. Later on, a creative or technical role in 3D or Unity.",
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

  /* ---- College projects: written from the actual code in each repo ---- */
  { id: "energetica", group: "College projects", status: "Finished", year: "2025",
    name: "Energetica", type: "Full-stack e-commerce · React + Node + MongoDB",
    thumb: "img/energetica-home.jpg", gallery: ["img/energetica-home.jpg", "img/energetica-filters.jpg"],
    desc: "A complete online store for energy drinks and powders: browse and filter the catalog, fill a cart, check out, and follow your orders, on a REST API backed by MongoDB.",
    highlights: [
      "Product catalog with search, sorting, and filters by type, price range and caffeine content (mg)",
      "Shopping cart that survives page reloads, checkout with shipping details, and subtotal, shipping and tax totals",
      "Order confirmation, order history and per-order details pages, with order statuses from pending to delivered",
      "Accounts with register, login and logout; sessions stored server-side in MongoDB",
      "REST API in Express (products, categories, auth, orders) with Mongoose schemas and validation",
      "Admin area and a seeding script that loads the product catalog",
    ],
    stack: ["React", "Vite", "JavaScript", "Node.js", "Express", "MongoDB", "Mongoose", "REST API"],
    tags: ["React", "Node.js", "MongoDB"],
    links: [["Source on GitHub", "https://github.com/zayclom/Project-Energetica"]] },

  { id: "mibr", group: "College projects", status: "Finished", year: "2024",
    name: "MIBR: AI image search", type: "Computer vision · Python",
    thumb: "img/mibr.svg",
    desc: "A content-based image retrieval engine: upload a picture and it finds the most visually similar images in a dataset, comparing classic texture analysis with a pretrained deep-learning model.",
    highlights: [
      "Two ways to describe an image: GLCM texture statistics (contrast, dissimilarity, homogeneity, energy, correlation) and deep features from a pretrained Vision Transformer (ViT-B/16)",
      "Four similarity measures to compare them: Euclidean, Manhattan, Chebyshev and Canberra distance",
      "Dataset features are computed once and stored, so each search only processes the uploaded image",
      "Interactive web UI in Streamlit: pick the descriptor, the distance and how many results to show",
    ],
    stack: ["Python", "OpenCV", "scikit-image", "PyTorch", "timm", "NumPy", "Streamlit", "Flask"],
    tags: ["Python", "Computer vision", "Deep learning"],
    links: [["Source on GitHub", "https://github.com/zayclom/ImageScanner_Via_Distances"]] },

  { id: "crops", group: "College projects", status: "Finished", year: "2025",
    name: "Crop monitoring app", type: "Android app · Kotlin",
    thumb: "img/crops.svg",
    desc: "An Android app for farmers to track their crops: each crop's planting date, condition, needs and ideal climate, its field location, and live temperature and humidity from the phone's own sensors.",
    highlights: [
      "Add, edit and delete crops, synced live across devices through Firebase Realtime Database",
      "Captures the field's GPS position and turns it into a street address (reverse geocoding)",
      "Reads the device's ambient temperature and humidity sensors and checks them against each crop's min/max range",
      "Form validation with clear error messages; MVVM architecture with ViewModel and LiveData",
      "Portrait and landscape layouts, French and English translations",
    ],
    stack: ["Kotlin", "Android SDK", "Firebase Realtime Database", "Google Play Location", "Sensors API", "MVVM", "LiveData", "RecyclerView"],
    tags: ["Kotlin", "Android", "Firebase"],
    links: [["Source on GitHub", "https://github.com/zayclom/Mobile2Project"]] },

  ...[
    ["Online Library Website", "Book management and lending system with a relational database and a clear interface.", ["PHP", "MySQL", "HTML/CSS"]],
    ["Android Delivery App", "Mobile delivery app with real-time tracking and database management.", ["Java", "Android", "Firebase"]],
    ["IoT Smart LED Control", "Real-time link between a Raspberry Pi, an interactive button and automated LED lighting.", ["Raspberry Pi", "Python", "IoT"]],
    ["Windows Calculator App", "Desktop calculator with a modern interface and advanced functions.", ["C#", "WPF", "Windows"]],
  ].map(([name, desc, tags], i) => ({ id: "college-" + (i + 1), group: "College projects", status: "Finished", name, type: "College project", desc, tags })),
];
const PROJECT_GROUPS = ["Featured", "College projects"];
