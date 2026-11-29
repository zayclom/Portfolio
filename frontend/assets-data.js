/* =====================================================================
   CREATIVE WORK: my public asset library (the Creative page).
   Generated from my private hub, without file paths or notes.
   Portraits of friends, a collaborator's songs and the gameplay-clip library
   are left out on purpose (other people in them).
   ===================================================================== */
const ASSET_CATEGORIES = [
 {
  "id": "game",
  "name": "Game dev",
  "blurb": "Grunge: a skate-combat game in Unity 6, plus the tools and docs behind it."
 },
 {
  "id": "3d",
  "name": "3D & characters",
  "blurb": "Blender models, rigs and textures."
 },
 {
  "id": "art",
  "name": "2D art",
  "blurb": "Krita character design, graffiti, scenery and fan art."
 },
 {
  "id": "anim",
  "name": "2D animation",
  "blurb": "Frame-by-frame Krita animations."
 },
 {
  "id": "audio",
  "name": "Audio & music",
  "blurb": "Original songs, guitar takes and voice memos."
 },
 {
  "id": "video",
  "name": "Video & devlog",
  "blurb": "Guitar covers, gameplay clips and the devlog / YouTube pipeline."
 },
 {
  "id": "write",
  "name": "Writing & plans",
  "blurb": "Scripts, song lyrics, story notes and project plans."
 }
];
const ASSETS = [
 {
  "id": "grunge",
  "cat": "game",
  "name": "Grunge",
  "type": "Unity 6 game project",
  "desc": "My main game: a skateboarding game where Mo fights the corrupt Governor's agents with skate tricks, combos and board weapons, set in a big open-world Montreal. Solo-built in Unity 6 with Blender and Krita art; versioned in git since 2026-11-19 (0.0.147 and counting).",
  "tags": [
   "Unity 6",
   "C#",
   "Solo dev"
  ],
  "thumb": "img/assets/grunge.jpg"
 },
 {
  "id": "grunge-footage-first",
  "cat": "game",
  "name": "First Grunge footage",
  "type": "Gameplay clip (MP4)",
  "desc": "The earliest real Grunge footage: Mo in the white test level, one day after the first commit. Good 'before' shot for devlogs.",
  "tags": [
   "Before/after"
  ],
  "thumb": "img/assets/grunge-footage-first.jpg",
  "media": {
   "type": "video",
   "src": "media/grunge-footage-first.mp4"
  }
 },
 {
  "id": "grunge-footage-latest",
  "cat": "game",
  "name": "Grunge gameplay (Nov 27)",
  "type": "Gameplay clip (MP4)",
  "desc": "A later Grunge capture from the Unity editor, a week into development.",
  "tags": [],
  "thumb": "img/assets/grunge-footage-latest.jpg",
  "media": {
   "type": "video",
   "src": "media/grunge-footage-latest.mp4"
  }
 },
 {
  "id": "grunge-scripts",
  "cat": "game",
  "name": "Gameplay scripts",
  "type": "C# (33 scripts)",
  "desc": "PlayerMovement, SkateTricks, SkateCrash, the combat set (FootCombat, TargetLock, Health, HitFeedback, TrickPowers), SkateWeapon, MoFace, SwayBones, LocomotionAnimator and CinematicCam (F1-F10 devlog camera).",
  "tags": [
   "C#"
  ]
 },
 {
  "id": "grunge-world-tools",
  "cat": "game",
  "name": "Montreal open-world tools",
  "type": "Unity editor tools",
  "desc": "Editor tools I wrote for the Montreal open world: a Greybox Tool that builds streets, alleys, plex rows, plazas, stairs, ledges and rails with grind edges, and an importer that sets up Blender models by name (rails, colliders, enemy spawns).",
  "tags": [
   "Tools",
   "Level design"
  ],
  "thumb": "img/assets/grunge-world-tools.jpg"
 },
 {
  "id": "grunge-anims",
  "cat": "game",
  "name": "Player animation set",
  "type": "40 FBX clips + Animator",
  "desc": "Idle, push, ollie/kickflip/heelflip/shuv pops, powerslides, brake, board drop/pickup, run and strafe, fight stance and a 3-hit lunge attack combo, wired in PlayerAnimator.controller with an upper-body mask. Mostly hand-keyed in Blender, some Mixamo.",
  "tags": [
   "Animation",
   "Blender",
   "Mixamo"
  ]
 },
 {
  "id": "grunge-park",
  "cat": "game",
  "name": "Skatepark pieces",
  "type": "Unity meshes (14)",
  "desc": "Kickers (15/25/35), quarter pipes, banks, funboxes, hubbas, curved ledge, stair ramp and hills for the test park.",
  "tags": [
   "Level design"
  ]
 },
 {
  "id": "grunge-agent",
  "cat": "game",
  "name": "Government agent enemy",
  "type": "Prefab + FBX + Animator",
  "desc": "The Governor's agents: the first enemy, with its own animator, baton weapon and spawner.",
  "tags": [
   "Enemy AI"
  ],
  "thumb": "img/assets/grunge-agent.jpg"
 },
 {
  "id": "grunge-weapons",
  "cat": "game",
  "name": "Weapon ideas sheet",
  "type": "Krita (.kra) concept",
  "desc": "Concept sheet for board-based weapons (the GreatSkate and friends). Updated PNG export sits beside it.",
  "tags": [
   "Concept art"
  ],
  "thumb": "img/assets/grunge-weapons.jpg"
 },
 {
  "id": "grunge-docs",
  "cat": "game",
  "name": "Design doc & changelog",
  "type": "Markdown docs",
  "desc": "The game design doc (skate + combat + parkour, a big Montreal map, skill tree, quests; cast: Mo, Meel, The Governor), the changelog, the devlog workflow and the world-building guide.",
  "tags": [
   "Docs"
  ],
  "thumb": "img/assets/grunge-docs.jpg"
 },
 {
  "id": "mo-v2",
  "cat": "3d",
  "name": "Mo v2 (player character)",
  "type": "Blender 5.2 (.blend)",
  "desc": "The remodelled hero: one merged mesh with a 4x2 hand-drawn face atlas for expressions, a Unity-humanoid rig with IK controls, sway bones for his fur and a dangling belt chain.",
  "tags": [
   "Modelling",
   "Rigging",
   "UVs"
  ],
  "thumb": "img/assets/mo-v2.jpg"
 },
 {
  "id": "mo-fbx",
  "cat": "3d",
  "name": "Mo.fbx (in-game model)",
  "type": "FBX export",
  "desc": "The model the game actually uses, with his skateboard in hand, exported from Blender as a Unity humanoid.",
  "tags": [
   "Unity"
  ],
  "thumb": "img/assets/mo-fbx.jpg"
 },
 {
  "id": "mo-rigfixed",
  "cat": "3d",
  "name": "Mo (Rigify, fixed rig)",
  "type": "Blender (.blend)",
  "desc": "The first rigged Mo. I repaired the Rigify rig with Python scripts (pelvis parenting, deform flags, weights) so it works as a Unity humanoid. One of 20+ saves, from a cube to the final model.",
  "tags": [
   "Rigify",
   "Python"
  ],
  "thumb": "img/assets/mo-rigfixed.jpg"
 },
 {
  "id": "mo-faces",
  "cat": "3d",
  "name": "Mo face atlas",
  "type": "Krita (.kra) texture",
  "desc": "Hand-drawn eyes and mouths packed into one atlas; the MoFace script swaps tiles in game.",
  "tags": [
   "Texture painting"
  ],
  "thumb": "img/assets/mo-faces.jpg"
 },
 {
  "id": "greatskate",
  "cat": "3d",
  "name": "GreatSkate",
  "type": "Blender model + texture",
  "desc": "Mo's big skateboard weapon, UV-unwrapped and hand-textured. In game as Models/Weapons/GreatSkate.fbx.",
  "tags": [
   "Prop",
   "Weapon"
  ],
  "thumb": "img/assets/greatskate.jpg"
 },
 {
  "id": "agent1",
  "cat": "3d",
  "name": "Agent 1",
  "type": "Blender (.blend), rigged",
  "desc": "The government agent enemy, modelled, UV'd and rigged.",
  "tags": [
   "Character"
  ],
  "thumb": "img/assets/agent1.jpg"
 },
 {
  "id": "ahuntsic",
  "cat": "3d",
  "name": "Ahuntsic",
  "type": "Blender (.blend) environment",
  "desc": "Environment blockout based on the Ahuntsic area of Montreal, the start of the open-world map.",
  "tags": [
   "Environment"
  ],
  "thumb": "img/assets/ahuntsic.jpg"
 },
 {
  "id": "skateboard",
  "cat": "3d",
  "name": "Skateboard model",
  "type": "Blender (.blend)",
  "desc": "The regular board, modelled from top/side/underside reference photos.",
  "tags": [
   "Prop"
  ]
 },
 {
  "id": "old-3d",
  "cat": "3d",
  "name": "Old experiments",
  "type": "6 Blender files",
  "desc": "Early learning files: character head, first skateboard, IMPROV and more.",
  "tags": [
   "Learning"
  ]
 },
 {
  "id": "mo-turnaround",
  "cat": "art",
  "name": "Mo turnaround",
  "type": "Krita (.kra)",
  "desc": "Front, side and back views of Mo used as Blender modelling references (PNG views in Art/Mo characters).",
  "tags": [
   "Character design"
  ],
  "thumb": "img/assets/mo-turnaround.jpg"
 },
 {
  "id": "mo-personality",
  "cat": "art",
  "name": "Mo personality card",
  "type": "Krita (.kra)",
  "desc": "Mo's story card: an introvert who wants to make the city better while the Governor corrupts it.",
  "tags": [
   "Character design"
  ],
  "thumb": "img/assets/mo-personality.jpg"
 },
 {
  "id": "meel",
  "cat": "art",
  "name": "Meel",
  "type": "Krita (.kra)",
  "desc": "Character card for Meel, the deuteragonist who teaches Mo the basics of skating.",
  "tags": [
   "Character design"
  ],
  "thumb": "img/assets/meel.jpg"
 },
 {
  "id": "governor",
  "cat": "art",
  "name": "The Governor",
  "type": "Krita (.kra)",
  "desc": "Character card for the antagonist: corrupt, lives only for his own good.",
  "tags": [
   "Character design"
  ],
  "thumb": "img/assets/governor.jpg"
 },
 {
  "id": "mo-sketches",
  "cat": "art",
  "name": "Mo sketches",
  "type": "Krita (11 files)",
  "desc": "Mo skating, story page, early turnarounds (Mo del, Moside, moback) and versions 2-3.",
  "tags": [
   "Sketches"
  ],
  "thumb": "img/assets/mo-sketches.jpg"
 },
 {
  "id": "graffiti",
  "cat": "art",
  "name": "Graffiti tags",
  "type": "Krita (4 files)",
  "desc": "My zayc tag plus coccyy pieces: lettering practice that feeds Grunge's graffiti mechanic.",
  "tags": [
   "Lettering"
  ],
  "thumb": "img/assets/graffiti.jpg"
 },
 {
  "id": "scenery",
  "cat": "art",
  "name": "Scenery & perspective",
  "type": "Krita (8 files)",
  "desc": "Desert sunset painting, Van Horne street scene, and perspective studies.",
  "tags": [
   "Environment",
   "Perspective"
  ],
  "thumb": "img/assets/scenery.jpg"
 },
 {
  "id": "fanart",
  "cat": "art",
  "name": "Fan art",
  "type": "PNG / PSD",
  "desc": "Zelda (Link and Zelda) and Kirby pieces.",
  "tags": [
   "Fan art"
  ],
  "thumb": "img/assets/fanart.jpg"
 },
 {
  "id": "font",
  "cat": "art",
  "name": "zayc custom font",
  "type": "Handwriting template (PNG)",
  "desc": "My own handwriting font in progress, for reel captions and the brand kit.",
  "tags": [
   "Typography",
   "Brand"
  ],
  "thumb": "img/assets/font.jpg"
 },
 {
  "id": "logo",
  "cat": "art",
  "name": "Logo & background",
  "type": "Krita (.kra)",
  "desc": "Logo and background art for socials.",
  "tags": [
   "Brand"
  ],
  "thumb": "img/assets/logo.jpg"
 },
 {
  "id": "notes-art",
  "cat": "art",
  "name": "Illustrated notes",
  "type": "Krita (6 files)",
  "desc": "FlowState self-talk tip, story-writing tips, a 'Moad Projects / areas for improvement' mind map and hand-drawn to-do lists.",
  "tags": [
   "Notes"
  ],
  "thumb": "img/assets/notes-art.jpg"
 },
 {
  "id": "anim-solace",
  "cat": "anim",
  "name": "solace diet",
  "type": "Krita animation",
  "desc": "My biggest frame animation so far.",
  "tags": [
   "Frame-by-frame"
  ],
  "thumb": "img/assets/anim-solace.jpg"
 },
 {
  "id": "anim-kickflip",
  "cat": "anim",
  "name": "Kickflip & ollie",
  "type": "Krita animations",
  "desc": "Skate trick studies (kickflip.kra, ollie.kra, skating.kra) that double as reference for Mo's 3D tricks.",
  "tags": [
   "Skate"
  ],
  "thumb": "img/assets/anim-kickflip.jpg"
 },
 {
  "id": "anim-talking",
  "cat": "anim",
  "name": "Me talking",
  "type": "Krita animation",
  "desc": "Self-portrait talking animation for videos.",
  "tags": [
   "Lip sync"
  ],
  "thumb": "img/assets/anim-talking.jpg"
 },
 {
  "id": "anim-tete",
  "cat": "anim",
  "name": "tete",
  "type": "Krita animation + frames",
  "desc": "Head animation, with exported frames in 'tete frames' and the Animations Project folder.",
  "tags": [],
  "thumb": "img/assets/anim-tete.jpg"
 },
 {
  "id": "anim-songintro",
  "cat": "anim",
  "name": "Song intro",
  "type": "Krita animation",
  "desc": "Animated intro for a song video.",
  "tags": [
   "Music video"
  ],
  "thumb": "img/assets/anim-songintro.jpg"
 },
 {
  "id": "anim-practice",
  "cat": "anim",
  "name": "Practice animations",
  "type": "Krita (25 files)",
  "desc": "Bouncing balls, curves, walk drift, explosions, omelette, heart, 'hey' wave and other quick tests.",
  "tags": [
   "Practice"
  ],
  "thumb": "img/assets/anim-practice.jpg"
 },
 {
  "id": "thin-rope",
  "cat": "audio",
  "name": "thin rope",
  "type": "Original song (Cakewalk, 138 stems)",
  "desc": "My original grunge song at 120 BPM, recorded in Cakewalk with AmpliTube 5. The mix is still in progress.",
  "tags": [
   "Original",
   "Guitar"
  ],
  "media": {
   "type": "audio",
   "src": "media/thin-rope.mp3"
  }
 },
 {
  "id": "simple-beat",
  "cat": "audio",
  "name": "simple beat (reel music)",
  "type": "Cakewalk project + WAV",
  "desc": "A short loop made for reels.",
  "tags": [
   "Original",
   "Loop"
  ],
  "media": {
   "type": "audio",
   "src": "media/simple-beat.mp3"
  }
 },
 {
  "id": "takes-bohemian",
  "cat": "audio",
  "name": "Bohemian solo take",
  "type": "Guitar take (WAV)",
  "desc": "Solo take; more takes in the same folder (gerudo, 'very nice war', 'perfect clip').",
  "tags": [
   "Guitar",
   "Cover"
  ],
  "media": {
   "type": "audio",
   "src": "media/takes-bohemian.mp3"
  }
 },
 {
  "id": "takes-gerudo",
  "cat": "audio",
  "name": "Gerudo take",
  "type": "Guitar take (WAV)",
  "desc": "Gerudo Valley on guitar.",
  "tags": [
   "Guitar",
   "Cover"
  ],
  "media": {
   "type": "audio",
   "src": "media/takes-gerudo.mp3"
  }
 },
 {
  "id": "voice-memos",
  "cat": "audio",
  "name": "Voice memos",
  "type": "32 WAV recordings",
  "desc": "Voice-line takes for my videos and for game characters.",
  "tags": [
   "Voice"
  ]
 },
 {
  "id": "rock-set",
  "cat": "audio",
  "name": "6-song rock set",
  "type": "Project plan (.docx)",
  "desc": "Plan for a 6-song rock set / first album.",
  "tags": [
   "Plan"
  ]
 },
 {
  "id": "cover-nem",
  "cat": "video",
  "name": "Nothing Else Matters (cover)",
  "type": "Guitar cover video (MOV)",
  "desc": "Guitar cover with coloured room lighting.",
  "tags": [
   "Guitar"
  ],
  "thumb": "img/assets/cover-nem.jpg",
  "media": {
   "type": "video",
   "src": "media/cover-nem.mp4"
  }
 },
 {
  "id": "cover-nutshell",
  "cat": "video",
  "name": "Nutshell (cover)",
  "type": "Guitar cover video (MOV)",
  "desc": "Alice in Chains cover.",
  "tags": [
   "Guitar"
  ],
  "thumb": "img/assets/cover-nutshell.jpg",
  "media": {
   "type": "video",
   "src": "media/cover-nutshell.mp4"
  }
 },
 {
  "id": "cover-creep",
  "cat": "video",
  "name": "Creep (cover)",
  "type": "Guitar cover video (MOV)",
  "desc": "Stone Temple Pilots cover.",
  "tags": [
   "Guitar"
  ],
  "thumb": "img/assets/cover-creep.jpg",
  "media": {
   "type": "video",
   "src": "media/cover-creep.mp4"
  }
 },
 {
  "id": "cover-gerudo",
  "cat": "video",
  "name": "Gerudo Valley (cover)",
  "type": "Guitar cover video (MOV)",
  "desc": "Zelda's Gerudo Valley on guitar.",
  "tags": [
   "Guitar"
  ],
  "thumb": "img/assets/cover-gerudo.jpg",
  "media": {
   "type": "video",
   "src": "media/cover-gerudo.mp4"
  }
 },
 {
  "id": "covers-all",
  "cat": "video",
  "name": "All guitar videos",
  "type": "9 MOV clips",
  "desc": "Covers and practice: Man of War, 'awesome', 'nice one moad', guitar practice and a timeline edit.",
  "tags": [
   "Guitar"
  ],
  "thumb": "img/assets/covers-all.jpg",
  "media": {
   "type": "video",
   "src": "media/covers-all.mp4"
  }
 },
 {
  "id": "reel-28",
  "cat": "video",
  "name": "Reel #28: 30 hobbies, 1 game",
  "type": "Reel draft (MP4) + blueprint",
  "desc": "First devlog reel, built from a shot list and blueprint with my own build script. Waiting on new Unity and camera shots.",
  "tags": [
   "Reel",
   "Instagram"
  ]
 },
 {
  "id": "devlog-system",
  "cat": "video",
  "name": "Devlog system",
  "type": "Folders, playbook, tools",
  "desc": "'Skate tape meets sketchbook' devlog pipeline: _Inbox per program, Reel Playbook, 40 ranked reel ideas, reel rules checklist, _Tools build scripts and transcripts.",
  "tags": [
   "Workflow"
  ],
  "thumb": "img/assets/devlog-system.jpg"
 },
 {
  "id": "brandkit",
  "cat": "video",
  "name": "Brand kit",
  "type": "Krita UI + music TODO",
  "desc": "Hand-drawn reel frame, stream scenes and alerts, own font, plus signature riff stingers, loops and SFX.",
  "tags": [
   "Brand"
  ],
  "thumb": "img/assets/brandkit.jpg"
 },
 {
  "id": "youtube-01",
  "cat": "video",
  "name": "YouTube #1: Grunge story",
  "type": "Video script + project",
  "desc": "First long-form video (10-20 min): playing, explaining, 2D animation and talking to camera. Chapters double as reels.",
  "tags": [
   "YouTube"
  ]
 },
 {
  "id": "balcony",
  "cat": "write",
  "name": "Balcony Bluetooth War",
  "type": "Comedy skit script (.txt)",
  "desc": "Comedy skit about a speaker battle between balconies.",
  "tags": [
   "Script",
   "Comedy"
  ]
 },
 {
  "id": "lyrics",
  "cat": "write",
  "name": "Song lyrics",
  "type": "8 text files",
  "desc": "Thin rope, Big dreams, Daze and shoe, Yellow flower and more, plus my first album plan.",
  "tags": [
   "Lyrics"
  ]
 },
 {
  "id": "squirrel",
  "cat": "write",
  "name": "Northern flying squirrel",
  "type": "Character notes (.txt)",
  "desc": "Notes for a squirrel character.",
  "tags": [
   "Character"
  ]
 },
 {
  "id": "anim-project",
  "cat": "write",
  "name": "Animation & art series plan",
  "type": "Project plan (.docx)",
  "desc": "Plan for a series of animations and art, with YouTube audio material.",
  "tags": [
   "Plan"
  ],
  "thumb": "img/assets/anim-project.jpg"
 },
 {
  "id": "hobbies",
  "cat": "write",
  "name": "Hobbies & plans",
  "type": "Brainstorm notes",
  "desc": "My hobbies list and plans ('reels of songs, funny/relatable animations').",
  "tags": [
   "Plan"
  ]
 }
];
