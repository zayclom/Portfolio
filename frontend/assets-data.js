/* =====================================================================
   CREATIVE WORK: my public asset library (the Creative page).
   Generated from my private hub, without file paths or notes.
   Unfinished pieces appear only as nameless "In progress" cards with an
   unreadable blurred preview (locked: true), and unfinished files inside a
   gallery the same way (lockedThumbs). Their
   real titles, images and details load from my database when I sign in.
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
  "id": "skatepark-photos",
  "cat": "game",
  "name": "Skatepark photos",
  "type": "Photos (7)",
  "desc": "Night and dusk photos I took at two Montreal skateparks: Van Horne, the graffiti-covered park under the viaduct, and Père-Marquette. Reference for building Grunge's Montreal open world.",
  "tags": [
   "Photography",
   "Reference",
   "Montreal"
  ],
  "thumb": "img/assets/skatepark-photos.jpg",
  "gallery": [
   {
    "name": "Van Horne 1",
    "thumb": "img/assets/g/ref_vanhorne_01.jpg"
   },
   {
    "name": "Van Horne 2",
    "thumb": "img/assets/g/ref_vanhorne_02.jpg"
   },
   {
    "name": "Van Horne 3",
    "thumb": "img/assets/g/ref_vanhorne_03.jpg"
   },
   {
    "name": "Van Horne 4",
    "thumb": "img/assets/g/ref_vanhorne_04.jpg"
   },
   {
    "name": "Van Horne 5",
    "thumb": "img/assets/g/ref_vanhorne_05.jpg"
   },
   {
    "name": "Père-Marquette 1",
    "thumb": "img/assets/g/ref_peremarquette_01.jpg"
   },
   {
    "name": "Père-Marquette 2",
    "thumb": "img/assets/g/ref_peremarquette_02.jpg"
   }
  ]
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
  "thumb": "img/assets/grunge-docs.jpg",
  "gallery": [
   {
    "name": "agent",
    "thumb": "img/assets/g/grunge_assets_docs_agent_png.jpg"
   },
   {
    "name": "game doc characters",
    "thumb": "img/assets/g/grunge_assets_docs_game_doc_characters_png.jpg"
   },
   {
    "name": "meel",
    "thumb": "img/assets/g/grunge_assets_docs_meel_png.jpg"
   },
   {
    "name": "mo personnality",
    "thumb": "img/assets/g/grunge_assets_docs_mo_personnality_png.jpg"
   },
   {
    "name": "the governor",
    "thumb": "img/assets/g/grunge_assets_docs_the_governor_png.jpg"
   },
   {
    "name": "van horne",
    "thumb": "img/assets/g/grunge_assets_docs_van_horne_png.jpg"
   },
   {
    "name": "weopons ideas",
    "thumb": "img/assets/g/grunge_assets_docs_weopons_ideas_kra.jpg"
   },
   {
    "name": "weopons ideas updated",
    "thumb": "img/assets/g/grunge_assets_docs_weopons_ideas_updated_png.jpg"
   }
  ]
 },
 {
  "id": "mo-v2",
  "cat": "3d",
  "name": "Mo v2 (player character)",
  "type": "Blender 5.2 (.blend)",
  "desc": "The remodelled hero: one merged mesh with a 4x2 hand-drawn face atlas for expressions, a Unity-humanoid rig with IK controls, sway bones for his fur and a dangling belt chain. Renders: textured (front, 3/4, side), clay and wireframe, made with my own Blender render script.",
  "tags": [
   "Modelling",
   "Rigging",
   "UVs",
   "Portfolio renders"
  ],
  "thumb": "img/assets/render_mo.jpg",
  "gallery": [
   {
    "name": "3/4 view",
    "thumb": "img/assets/g/render_mo_34.jpg"
   },
   {
    "name": "Front",
    "thumb": "img/assets/g/render_mo_front.jpg"
   },
   {
    "name": "Side",
    "thumb": "img/assets/g/render_mo_side.jpg"
   },
   {
    "name": "Clay render",
    "thumb": "img/assets/g/render_mo_clay.jpg"
   },
   {
    "name": "Wireframe",
    "thumb": "img/assets/g/render_mo_wire.jpg"
   }
  ]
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
  "desc": "Mo's big skateboard weapon, UV-unwrapped and hand-textured. In game as Models/Weapons/GreatSkate.fbx. Renders: textured (front, 3/4, side), clay and wireframe, made with my own Blender render script.",
  "tags": [
   "Prop",
   "Weapon",
   "Portfolio renders"
  ],
  "thumb": "img/assets/render_greatskate.jpg",
  "gallery": [
   {
    "name": "3/4 view",
    "thumb": "img/assets/g/render_greatskate_34.jpg"
   },
   {
    "name": "Front",
    "thumb": "img/assets/g/render_greatskate_front.jpg"
   },
   {
    "name": "Side",
    "thumb": "img/assets/g/render_greatskate_side.jpg"
   },
   {
    "name": "Clay render",
    "thumb": "img/assets/g/render_greatskate_clay.jpg"
   },
   {
    "name": "Wireframe",
    "thumb": "img/assets/g/render_greatskate_wire.jpg"
   }
  ]
 },
 {
  "id": "agent1",
  "cat": "3d",
  "name": "Agent 1",
  "type": "Blender (.blend), rigged",
  "desc": "The government agent enemy, modelled, UV'd and rigged. Renders: textured (front, 3/4, side), clay and wireframe, made with my own Blender render script.",
  "tags": [
   "Character",
   "Portfolio renders"
  ],
  "thumb": "img/assets/render_agent1.jpg",
  "gallery": [
   {
    "name": "3/4 view",
    "thumb": "img/assets/g/render_agent1_34.jpg"
   },
   {
    "name": "Front",
    "thumb": "img/assets/g/render_agent1_front.jpg"
   },
   {
    "name": "Side",
    "thumb": "img/assets/g/render_agent1_side.jpg"
   },
   {
    "name": "Clay render",
    "thumb": "img/assets/g/render_agent1_clay.jpg"
   },
   {
    "name": "Wireframe",
    "thumb": "img/assets/g/render_agent1_wire.jpg"
   }
  ]
 },
 {
  "id": "ahuntsic",
  "cat": "3d",
  "name": "Ahuntsic",
  "type": "Blender (.blend) environment",
  "desc": "Environment blockout based on the Ahuntsic area of Montreal, the start of the open-world map: the street layout as a foundation, with the skate spot's ledges, ramps and banks blocked out on top.",
  "tags": [
   "Environment",
   "Portfolio renders"
  ],
  "thumb": "img/assets/render_ahuntsic.jpg",
  "gallery": [
   {
    "name": "Clay",
    "thumb": "img/assets/g/render_ahuntsic_clay.jpg"
   },
   {
    "name": "3/4 view",
    "thumb": "img/assets/g/render_ahuntsic_34.jpg"
   },
   {
    "name": "Side",
    "thumb": "img/assets/g/render_ahuntsic_side.jpg"
   },
   {
    "name": "Front",
    "thumb": "img/assets/g/render_ahuntsic_front.jpg"
   },
   {
    "name": "Wireframe",
    "thumb": "img/assets/g/render_ahuntsic_wire.jpg"
   }
  ]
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
  "thumb": "img/assets/mo-sketches.jpg",
  "gallery": [
   {
    "name": "all views",
    "thumb": "img/assets/g/desktop_art_characters_all_views_kra.jpg"
   },
   {
    "name": "meel",
    "thumb": "img/assets/g/desktop_art_characters_meel_kra.jpg"
   },
   {
    "name": "mo2",
    "thumb": "img/assets/g/desktop_art_characters_mo2_kra.jpg"
   },
   {
    "name": "mo 3",
    "thumb": "img/assets/g/desktop_art_characters_mo_3_kra.jpg"
   },
   {
    "name": "mo del 001",
    "thumb": "img/assets/g/desktop_art_characters_mo_del_001_kra.jpg"
   },
   {
    "name": "mo del 002",
    "thumb": "img/assets/g/desktop_art_characters_mo_del_002_kra.jpg"
   },
   {
    "name": "mo del",
    "thumb": "img/assets/g/desktop_art_characters_mo_del_kra.jpg"
   },
   {
    "name": "mo",
    "thumb": "img/assets/g/desktop_art_characters_mo_kra.jpg"
   },
   {
    "name": "mo personnality",
    "thumb": "img/assets/g/desktop_art_characters_mo_personnality_kra.jpg"
   },
   {
    "name": "mo",
    "thumb": "img/assets/g/desktop_art_characters_mo_png.jpg"
   },
   {
    "name": "mo skating",
    "thumb": "img/assets/g/desktop_art_characters_mo_skating_kra.jpg"
   },
   {
    "name": "mo story",
    "thumb": "img/assets/g/desktop_art_characters_mo_story_kra.jpg"
   },
   {
    "name": "moback 001",
    "thumb": "img/assets/g/desktop_art_characters_moback_001_kra.jpg"
   },
   {
    "name": "moback",
    "thumb": "img/assets/g/desktop_art_characters_moback_kra.jpg"
   },
   {
    "name": "moside",
    "thumb": "img/assets/g/desktop_art_characters_moside_kra.jpg"
   },
   {
    "name": "the governor",
    "thumb": "img/assets/g/desktop_art_characters_the_governor_kra.jpg"
   }
  ]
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
  "thumb": "img/assets/graffiti.jpg",
  "gallery": [
   {
    "name": "coccyy",
    "thumb": "img/assets/g/desktop_art_graffiti_coccyy_kra.jpg"
   },
   {
    "name": "coccyyy",
    "thumb": "img/assets/g/desktop_art_graffiti_coccyyy_kra.jpg"
   },
   {
    "name": "tag",
    "thumb": "img/assets/g/desktop_art_graffiti_tag_kra.jpg"
   },
   {
    "name": "zayc",
    "thumb": "img/assets/g/desktop_art_graffiti_zayc_kra.jpg"
   }
  ]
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
  "thumb": "img/assets/scenery.jpg",
  "gallery": [
   {
    "name": "cool perspective",
    "thumb": "img/assets/g/desktop_art_scenery_cool_perspective_kra.jpg"
   },
   {
    "name": "cool perspective toilet",
    "thumb": "img/assets/g/desktop_art_scenery_cool_perspective_toilet_kra.jpg"
   },
   {
    "name": "coolest scenery i made",
    "thumb": "img/assets/g/desktop_art_scenery_coolest_scenery_i_made_kra.jpg"
   },
   {
    "name": "idk",
    "thumb": "img/assets/g/desktop_art_scenery_idk_kra.jpg"
   },
   {
    "name": "really cool nature sunset drawing",
    "thumb": "img/assets/g/desktop_art_scenery_really_cool_nature_sunset_drawing_kra.jpg"
   },
   {
    "name": "really cool nature sunset drawing",
    "thumb": "img/assets/g/desktop_art_scenery_really_cool_nature_sunset_drawing_png.jpg"
   },
   {
    "name": "somethikk",
    "thumb": "img/assets/g/desktop_art_scenery_somethikk_kra.jpg"
   },
   {
    "name": "something nice",
    "thumb": "img/assets/g/desktop_art_scenery_something_nice_kra.jpg"
   },
   {
    "name": "van horne",
    "thumb": "img/assets/g/desktop_art_scenery_van_horne_kra.jpg"
   }
  ]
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
  "thumb": "img/assets/fanart.jpg",
  "gallery": [
   {
    "name": "finished zelda rt",
    "thumb": "img/assets/g/desktop_art_fan_art_finished_zelda_rt_png.jpg"
   },
   {
    "name": "kirbyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy",
    "thumb": "img/assets/g/desktop_art_fan_art_kirbyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy_png.jpg"
   }
  ]
 },
 {
  "id": "font",
  "cat": "art",
  "name": "zayc custom font",
  "type": "Handwriting template (PNG)",
  "desc": "My own handwriting font in progress, for video captions and titles.",
  "tags": [
   "Typography",
   "Brand"
  ],
  "thumb": "img/assets/font.jpg",
  "gallery": [
   {
    "name": "numbers",
    "thumb": "img/assets/g/desktop_writings_my_custom_font_numbers_png.jpg"
   },
   {
    "name": "zayctemplate",
    "thumb": "img/assets/g/desktop_writings_my_custom_font_zayctemplate_png.jpg"
   }
  ]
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
  "thumb": "img/assets/logo.jpg",
  "gallery": [
   {
    "name": "logoandbackground",
    "thumb": "img/assets/g/desktop_recordings_socials_documentations_social_assets_logoandbackground_kra.jpg"
   }
  ],
  "lockedThumbs": [
   "img/assets/blur/logo-1.jpg"
  ]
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
  "thumb": "img/assets/notes-art.jpg",
  "gallery": [
   {
    "name": "flowstate",
    "thumb": "img/assets/g/desktop_art_notes_flowstate_kra.jpg"
   },
   {
    "name": "project documentation",
    "thumb": "img/assets/g/desktop_art_notes_project_documentation_kra.jpg"
   },
   {
    "name": "storywritingtips",
    "thumb": "img/assets/g/desktop_art_notes_storywritingtips_kra.jpg"
   }
  ],
  "lockedThumbs": [
   "img/assets/blur/notes-art-1.jpg",
   "img/assets/blur/notes-art-2.jpg",
   "img/assets/blur/notes-art-3.jpg",
   "img/assets/blur/notes-art-4.jpg"
  ]
 },
 {
  "id": "locked-1",
  "cat": "art",
  "locked": true,
  "thumb": "img/assets/blur/locked-1.jpg"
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
  "thumb": "img/assets/anim-practice.jpg",
  "gallery": [
   {
    "name": "370",
    "thumb": "img/assets/g/desktop_art_animations_370_kra.jpg"
   },
   {
    "name": "animation bad",
    "thumb": "img/assets/g/desktop_art_animations_animation_bad_kra.jpg"
   },
   {
    "name": "animation curves first time",
    "thumb": "img/assets/g/desktop_art_animations_animation_curves_first_time_kra.jpg"
   },
   {
    "name": "animation",
    "thumb": "img/assets/g/desktop_art_animations_animation_kra.jpg"
   },
   {
    "name": "another stupid explosion",
    "thumb": "img/assets/g/desktop_art_animations_another_stupid_explosion_kra.jpg"
   },
   {
    "name": "ball bouncy",
    "thumb": "img/assets/g/desktop_art_animations_ball_bouncy_kra.jpg"
   },
   {
    "name": "ball haha",
    "thumb": "img/assets/g/desktop_art_animations_ball_haha_kra.jpg"
   },
   {
    "name": "ball thrown",
    "thumb": "img/assets/g/desktop_art_animations_ball_thrown_kra.jpg"
   },
   {
    "name": "bruh",
    "thumb": "img/assets/g/desktop_art_animations_bruh_kra.jpg"
   },
   {
    "name": "cool2",
    "thumb": "img/assets/g/desktop_art_animations_cool2_kra.jpg"
   },
   {
    "name": "cool",
    "thumb": "img/assets/g/desktop_art_animations_cool_kra.jpg"
   },
   {
    "name": "goooo",
    "thumb": "img/assets/g/desktop_art_animations_goooo_kra.jpg"
   },
   {
    "name": "heart",
    "thumb": "img/assets/g/desktop_art_animations_heart_kra.jpg"
   },
   {
    "name": "hey",
    "thumb": "img/assets/g/desktop_art_animations_hey_kra.jpg"
   },
   {
    "name": "improvements",
    "thumb": "img/assets/g/desktop_art_animations_improvements_kra.jpg"
   },
   {
    "name": "kickflip",
    "thumb": "img/assets/g/desktop_art_animations_kickflip_kra.jpg"
   },
   {
    "name": "lmaaooo",
    "thumb": "img/assets/g/desktop_art_animations_lmaaooo_kra.jpg"
   },
   {
    "name": "me talking",
    "thumb": "img/assets/g/desktop_art_animations_me_talking_kra.jpg"
   },
   {
    "name": "ollie",
    "thumb": "img/assets/g/desktop_art_animations_ollie_kra.jpg"
   },
   {
    "name": "omlette haha",
    "thumb": "img/assets/g/desktop_art_animations_omlette_haha_kra.jpg"
   },
   {
    "name": "random animations",
    "thumb": "img/assets/g/desktop_art_animations_random_animations_kra.jpg"
   },
   {
    "name": "random interaction",
    "thumb": "img/assets/g/desktop_art_animations_random_interaction_kra.jpg"
   },
   {
    "name": "random",
    "thumb": "img/assets/g/desktop_art_animations_random_kra.jpg"
   },
   {
    "name": "really cool stuff",
    "thumb": "img/assets/g/desktop_art_animations_really_cool_stuff_kra.jpg"
   },
   {
    "name": "really really cool moad",
    "thumb": "img/assets/g/desktop_art_animations_really_really_cool_moad_kra.jpg"
   },
   {
    "name": "skating",
    "thumb": "img/assets/g/desktop_art_animations_skating_kra.jpg"
   },
   {
    "name": "solace diet",
    "thumb": "img/assets/g/desktop_art_animations_solace_diet_kra.jpg"
   },
   {
    "name": "something stupid",
    "thumb": "img/assets/g/desktop_art_animations_something_stupid_kra.jpg"
   },
   {
    "name": "song intro",
    "thumb": "img/assets/g/desktop_art_animations_song_intro_kra.jpg"
   },
   {
    "name": "tete",
    "thumb": "img/assets/g/desktop_art_animations_tete_kra.jpg"
   },
   {
    "name": "walk drift",
    "thumb": "img/assets/g/desktop_art_animations_walk_drift_kra.jpg"
   }
  ]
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
  ]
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
  ]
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
  ]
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
  ]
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
  "id": "locked-2",
  "cat": "audio",
  "locked": true,
  "thumb": "img/assets/blur/locked-2.jpg"
 },
 {
  "id": "locked-3",
  "cat": "audio",
  "locked": true,
  "thumb": "img/assets/blur/locked-3.jpg"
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
  },
  "gallery": [
   {
    "name": "Timeline 1",
    "thumb": "img/assets/g/cover_Timeline_1.jpg"
   },
   {
    "name": "gerudo2",
    "thumb": "img/assets/g/cover_a777777777_gerudo2.jpg"
   },
   {
    "name": "awesome",
    "thumb": "img/assets/g/cover_awesome.jpg"
   },
   {
    "name": "gfiutar praxtice",
    "thumb": "img/assets/g/cover_gfiutar_praxtice.jpg"
   },
   {
    "name": "manowar",
    "thumb": "img/assets/g/cover_manowar.jpg"
   },
   {
    "name": "nice one moad",
    "thumb": "img/assets/g/cover_nice_one_moad.jpg"
   },
   {
    "name": "nothing else matters",
    "thumb": "img/assets/g/cover_nothing_else_matters.jpg"
   },
   {
    "name": "nutshell",
    "thumb": "img/assets/g/cover_nutshell.jpg"
   }
  ],
  "lockedThumbs": [
   "img/assets/blur/covers-all-1.jpg"
  ]
 },
 {
  "id": "locked-4",
  "cat": "video",
  "locked": true,
  "thumb": "img/assets/blur/locked-4.jpg"
 },
 {
  "id": "locked-5",
  "cat": "video",
  "locked": true,
  "thumb": "img/assets/blur/locked-5.jpg"
 },
 {
  "id": "locked-6",
  "cat": "video",
  "locked": true,
  "thumb": "img/assets/blur/locked-6.jpg"
 },
 {
  "id": "locked-7",
  "cat": "video",
  "locked": true,
  "thumb": "img/assets/blur/locked-7.jpg"
 },
 {
  "id": "locked-8",
  "cat": "video",
  "locked": true,
  "thumb": "img/assets/blur/locked-8.jpg"
 },
 {
  "id": "locked-9",
  "cat": "video",
  "locked": true,
  "thumb": "img/assets/blur/locked-9.jpg"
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
 },
 {
  "id": "locked-10",
  "cat": "write",
  "locked": true,
  "thumb": "img/assets/blur/locked-10.jpg"
 }
];
