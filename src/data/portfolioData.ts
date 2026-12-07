import { Project, SkillCategory, JourneyMilestone, ProcessStage, AnimationWorkItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Rohan Kshirsagar',
  monogram: 'RK',
  role: 'VFX Artist, Video Editor & Visual Designer',
  shortRole: 'VFX Artist · Editor · Designer',
  email: 'rohankshirsagar534@gmail.com',
  availableForWork: true,
  availabilityText: 'Available for Work',
  location: 'Mumbai · Remote Worldwide',
  bio: 'Multidisciplinary visual artist specializing in film editing, VFX compositing, motion graphics, 3D, and digital design.',
  heroSubtext: 'VFX artist, video editor, and visual designer crafting cinematic films, motion graphics, and digital experiences.',
  socials: [
    { name: 'Email', url: 'mailto:rohankshirsagar534@gmail.com', label: 'rohankshirsagar534@gmail.com' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/rohan-kshirsagar-64793b332/', label: 'linkedin.com/in/rohan-kshirsagar-64793b332' },
    { name: 'Instagram', url: 'https://instagram.com/rohan.visuals', label: '@rohan.visuals' },
    { name: 'GitHub', url: 'https://github.com/rohankshirsagar534-web', label: 'github.com/rohankshirsagar534-web' }
  ],
  stats: [
    { value: '05+', label: 'Disciplines', detail: 'Editing, VFX, motion, 3D & UI' },
    { value: '20+', label: 'Projects', detail: 'Films, reels & digital works' },
    { value: '02+', label: 'Years Craft', detail: 'Production & visual R&D' }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: '3d-world',
    number: '04',
    title: '3D World',
    category: '3D',
    categoryDisplay: 'Blender Environment LookDev',
    year: '2024',
    description: 'Atmospheric environment rendered in Blender Cycles with volumetric lighting, procedural PBR materials, and cinematic depth.',
    role: '3D Environment Artist',
    clientOrContext: 'Worldbuilding Exploration',
    software: ['Blender 4.0', 'Substance Painter', 'Photoshop'],
    thumbnail: '/assets/diorama_poster.jpg',
    heroImage: '/assets/diorama_poster.jpg',
    videoUrl: '/assets/diorama_render.mp4',
    aspectRatio: 'square',
    creativeProcess: [
      'Blocked out primary architectural silhouettes using brutalist monolithic forms.',
      'Scattered micro-debris and procedural weathering using geometry nodes.',
      'Crafted custom gobos to simulate harsh sunlight filtering through high-altitude haze.'
    ],
    finalResultText: 'Full 360-degree virtual environment capable of camera navigation and high-resolution still frame extraction for keyframe art.',
    gallery: [
      'https://i.ibb.co/x8szFNJL/Chat-GPT-Image-Sep-16-2026-11-26-26-PM.png',
      'https://i.ibb.co/nMjZD2kk/Screenshot-2026-05-01-220655.png'
    ]
  },
  {
    id: '3d-character-modeling',
    number: '05',
    title: '3D Character Model',
    category: '3D',
    categoryDisplay: 'Topology & 360° Turntable',
    year: '2025',
    description: 'Stylized 3D character built with clean quad topology, anatomical edge loops, and a full 360-degree viewport turntable.',
    role: '3D Character Modeler & Topology Artist',
    clientOrContext: 'Character Concept & 3D Modeling Study',
    software: ['Blender 4.2', 'ZBrush', 'Substance 3D Painter', 'Cycles'],
    thumbnail: '/images/3d_character_modeling_poster.jpg',
    heroImage: '/images/3d_character_modeling_poster.jpg',
    videoUrl: '/videos/3d_character_modeling.mp4',
    externalUrl: 'https://savedly.net/f/y86c6cz9',
    externalUrlLabel: 'WATCH SAVEDLY VIDEO',
    aspectRatio: 'wide',
    featured: true,
    creativeProcess: [
      'Sculpted base character proportions, gestural anatomy silhouettes, and head planes in Blender and ZBrush.',
      'Retopologized clean full-body quad topology with circular edge loops around joints and facial features for deformation readiness.',
      'Captured high-bitrate 360-degree viewport turntable presentation verifying silhouette stability, edge flow, and lighting response.'
    ],
    beforeAfter: {
      labelBefore: 'Topology & Wireframe Pass',
      labelAfter: '360° Turntable Render',
      imageBefore: '/images/3d_character_wireframe_before.jpg',
      imageAfter: '/images/3d_character_modeling_poster.jpg',
      description: 'Subdivision surface quad topology inspection transitioning to full 360-degree viewport character turnaround render.'
    },
    finalResultText: 'Complete production-ready 3D character model featuring clean quad topology, anatomical proportions, and 360-degree turntable presentation.',
    gallery: [
      '/images/3d_character_modeling_poster.jpg',
      '/images/3d_character_wireframe_before.jpg',
      '/images/3d_character_modeling_frame6.jpg',
      '/images/3d_character_modeling_frame10.jpg'
    ]
  },
  {
    id: '3d-procedural-monolith',
    number: '06',
    title: 'Flour Sack Animation',
    category: '3D',
    categoryDisplay: '3D Animation & Studio Lighting',
    year: '2026',
    description: '3D character mechanics study showcasing squash-and-stretch anticipation, jump arc timing, and final three-point studio cyclorama lighting.',
    role: '3D Animator & Lighting Artist',
    clientOrContext: 'Stage 05 — Final Animation with Lighting',
    software: ['Maya', 'Blender', 'Arnold / Cycles'],
    thumbnail: '/images/flour_sack_3d_poster.jpg',
    heroImage: '/images/flour_sack_3d_poster.jpg',
    videoUrl: '/assets/aistudio/Stage_05___Final_Animation_with_Lighting2_2b0c9a10.mov',
    aspectRatio: 'wide',
    featured: true,
    creativeProcess: [
      'Blocked key jump poses focusing on weight shift, anticipation squash, and expressive mid-air stretch silhouette.',
      'Polished timing curves and overlapping ear/corner follow-through across a 24fps animation pass.',
      'Lit the studio cyclorama stage with soft key, cool rim separation, and grounded contact shadows.'
    ],
    beforeAfter: {
      labelBefore: 'Anticipation & Weight Shift',
      labelAfter: 'Final Lit Animation Pass',
      imageBefore: '/images/flour_sack_3d_frame1.jpg',
      imageAfter: '/images/flour_sack_3d_poster.jpg',
      description: 'Character weight mechanics and final cyclorama studio lighting pass.'
    },
    finalResultText: 'Polished 3D flour sack jump animation combining classical animation principles with clean studio lighting and shadow grounding.',
    gallery: [
      '/images/flour_sack_3d_poster.jpg',
      '/images/flour_sack_3d_frame1.jpg'
    ]
  },
  {
    id: '3d-automotive-concept',
    number: '07',
    title: 'Off-Road Jeep',
    category: '3D',
    categoryDisplay: 'Hard-Surface Vehicle Model',
    year: '2024',
    description: 'High-poly 4x4 vehicle study featuring clean SubD topology, detailed suspension mechanics, and viewport lookdev.',
    role: '3D Vehicle Modeler & Rigging Artist',
    clientOrContext: 'Off-Road Automotive & Hard-Surface 3D Study',
    software: ['Blender', 'Maya', 'Substance 3D Painter', 'Unreal Engine 5'],
    thumbnail: '/images/jeep_3d_model_poster.jpg',
    heroImage: '/images/jeep_3d_model_poster.jpg',
    videoUrl: '/videos/jeep_3d_model.mp4',
    aspectRatio: 'wide',
    externalUrl: 'https://savedly.net/f/y2dkzsgc',
    externalUrlLabel: 'WATCH SAVEDLY VIDEO',
    creativeProcess: [
      'Constructed clean SubD quad mesh topology for the Jeep body panels, roll cage, hood latches, and front grille.',
      'Accurately modeled mechanical chassis components including heavy-duty live axles, coilover shocks, and deep-tread off-road tires.',
      'Captured real-time viewport turntable presentation showcasing edge flow, wireframe bevels, and material lookdev.'
    ],
    beforeAfter: {
      labelBefore: 'SubD Wireframe Topology',
      labelAfter: 'Lookdev Turntable Render',
      imageBefore: '/images/jeep_3d_model_poster.jpg',
      imageAfter: '/images/jeep_3d_model_poster.jpg',
      description: 'Curvature flow and topology inspection demonstrating clean reflection lines and zero pinching across vehicle panels.'
    },
    finalResultText: 'A detailed hard-surface 3D vehicle project highlighting structural realism, precision edge bevels, and turntable viewport presentation.',
    gallery: [
      '/images/jeep_3d_model_poster.jpg',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'digital-experience',
    number: '08',
    title: 'Digital Experience',
    category: 'WEB',
    categoryDisplay: 'UI/UX & Interactive Prototype',
    year: '2025',
    description: 'Responsive web interface combining smooth micro-interactions, structured editorial grids, and dark studio styling.',
    role: 'UI/UX & Creative Frontend Designer',
    clientOrContext: 'Creative Studio Web Presence & Interactive Architecture',
    software: ['Figma', 'React', 'Tailwind CSS', 'Motion'],
    thumbnail: '/images/web-experience/ui_screen_08_full_page.png',
    heroImage: '/images/web-experience/ui_screen_03_desktop_view.png',
    videoUrl: '/videos/web_interaction_recording_01.mp4',
    externalUrl: 'https://savedly.net/f/js22tabz',
    externalUrlLabel: 'WATCH WEB RECORDING',
    aspectRatio: 'wide',
    featured: true,
    creativeProcess: [
      'Conducted user flow mapping focusing on discovery of visual showreel clips and rapid interactive filtering.',
      'Designed a high-contrast black/off-white color system with cinematic warm orange accents and crisp typography.',
      'Recorded real-time interactive screen recordings validating 60fps responsive fluidity across viewport sizes.'
    ],
    beforeAfter: {
      labelBefore: 'Wireframe & Flow Mapping',
      labelAfter: 'Full Interactive Web Layout',
      imageBefore: '/images/web-experience/ui_screen_04_flow.png',
      imageAfter: '/images/web-experience/ui_screen_08_full_page.png',
      description: 'Progression from component state layouts to complete live responsive interface.'
    },
    finalResultText: 'A high-performance responsive interface built to showcase high-bitrate media smoothly across all mobile and desktop viewports.',
    gallery: [
      '/images/web-experience/ui_screen_08_full_page.png',
      '/images/web-experience/ui_screen_03_desktop_view.png',
      '/images/web-experience/ui_screen_01_dashboard.png',
      '/images/web-experience/ui_screen_02_landing.png',
      '/images/web-experience/ui_screen_04_flow.png',
      '/images/web-experience/ui_screen_05_interaction.png',
      '/images/web-experience/ui_screen_06_components.png',
      '/images/web-experience/ui_screen_07_layout.png'
    ]
  },
  {
    id: 'short-ad-film-lumina',
    number: '09',
    title: 'Fevicol Matrimony',
    category: 'SHORT AD FILM',
    categoryDisplay: 'Commercial Ad Film',
    year: '2025',
    description: 'Comedic commercial spot crafted with tight dialogue timing, crisp editorial rhythm, and broadcast-grade audio mixing.',
    role: 'Commercial Film Editor & Sound Designer',
    clientOrContext: 'Fevicol Matrimony Commercial Broadcast & Digital Campaign',
    software: ['Premiere Pro', 'DaVinci Resolve', 'Logic Pro', 'Audition'],
    thumbnail: '/videos/fevicol_matrimony_thumb.jpg',
    heroImage: '/videos/fevicol_matrimony_poster.jpg',
    videoUrl: '/videos/fevicol_matrimony.mp4',
    externalUrl: 'https://savedly.net/f/thuvzfwu',
    externalUrlLabel: 'WATCH ON SAVEDLY',
    aspectRatio: 'wide',
    featured: true,
    creativeProcess: [
      'Engineered comedic pauses and rhythmic beat timing to land every dialogue punchline with maximum audience impact.',
      'Sculpted organic Foley sound design and nuanced acoustic atmospheres to elevate authentic cultural realism.',
      'Conducted a DaVinci Resolve broadcast color pass preserving rich Indian festive attire hues and balanced skin tones.'
    ],
    beforeAfter: {
      labelBefore: 'Raw Studio Assembly',
      labelAfter: 'Final Master Commercial Grade',
      imageBefore: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=1200&auto=format&fit=crop',
      imageAfter: '/videos/fevicol_matrimony_poster.jpg',
      description: 'Broadcast commercial color grade with rich film contrast, warm highlight roll-off, and vibrant costume separation.'
    },
    finalResultText: 'A high-impact, award-winning comedic ad film that drives instantaneous brand recall across national broadcast and digital streaming.',
    gallery: [
      '/videos/fevicol_matrimony_poster.jpg',
      '/videos/fevicol_matrimony_thumb.jpg'
    ]
  },
  {
    id: 'sketch-gallery-character-concept',
    number: '14',
    title: 'Character Sketches',
    category: 'SKETCH GALLERY',
    categoryDisplay: 'Gesture & Character Studies',
    year: '2025',
    description: 'Exploratory sketchbook figures, pencil weight studies, and stylized character silhouettes bridging analog and digital craft.',
    role: 'Concept Artist & Traditional Sketcher',
    clientOrContext: 'Personal Sketchbook & Visual Development R&D',
    software: ['Graphite 2B', 'Charcoal', 'Micron Fine-liners', 'Procreate'],
    thumbnail: '/images/sketches/character_turnaround_model.png',
    heroImage: '/images/sketches/character_turnaround_model.png',
    aspectRatio: 'square',
    featured: true,
    creativeProcess: [
      'Authored rapid gestural studies examining line of action, spinal compression, and natural silhouette tension.',
      'Constructed rigorous head and cap perspective studies across left, below, and eye-level angles.',
      'Refined character model turnarounds with jacket detailing, cargo folds, and streetwear posture.'
    ],
    beforeAfter: {
      labelBefore: 'Loomis Cranium & Cap Angles',
      labelAfter: 'Finished 3-Pose Model Sheet',
      imageBefore: '/images/sketches/cap_head_perspective.png',
      imageAfter: '/images/sketches/character_turnaround_model.png',
      description: 'Progression from exploratory cranial volume armature to tight character fashion model sheet.'
    },
    finalResultText: 'Comprehensive traditional sketchbook archive serving as the anatomical bedrock for 2D animation and 3D character modeling.',
    gallery: [
      '/images/sketches/character_turnaround_model.png',
      '/images/sketches/postman_bicycle_rain.png',
      '/images/sketches/flower_vendor_market.png',
      '/images/sketches/fisherwoman_portrait.png',
      '/images/sketches/cap_head_perspective.png',
      '/images/sketches/sketch_analog_study_01.jpg',
      '/images/sketches/sketch_analog_study_05.jpg'
    ]
  },
  {
    id: 'sketch-gallery-storyboards',
    number: '15',
    title: 'TVC Storyboards',
    category: 'SKETCH GALLERY',
    categoryDisplay: 'Camera Blocking & Thumbnails',
    year: '2025',
    description: 'Rapid storyboard sequences capturing camera framing, lighting contrast, and shot composition for commercials.',
    role: 'Storyboard Artist & Visual Storyteller',
    clientOrContext: 'Commercial Pre-Production & Visual Direction Bible',
    software: ['Indian Ink', 'Copic Warm Gray Markers', 'Photoshop'],
    thumbnail: '/images/sketches/postman_bicycle_rain.png',
    heroImage: '/images/sketches/food_exploration_thali.png',
    aspectRatio: 'wide',
    featured: true,
    creativeProcess: [
      'Executed architectural and street observational studies analyzing values, timber textures, and cast shadows.',
      'Developed authentic visual development spreads across culinary plating, tea stalls, and packaging typography.',
      'Illustrated freehand FMCG packaging breakdowns and cultural character figures with fine-liner ink.'
    ],
    beforeAfter: {
      labelBefore: 'Street Kiosk Observational Study',
      labelAfter: 'Culinary Spread & Packaging Exploration',
      imageBefore: '/images/sketches/roadside_kiosk_vendor.png',
      imageAfter: '/images/sketches/food_exploration_thali.png',
      description: 'Observational street studies translated into finished conceptual culinary spreads and packaging breakdowns.'
    },
    finalResultText: 'Comprehensive environment, food, and product packaging sketchbook archive grounding commercial visual projects.',
    gallery: [
      '/images/sketches/food_exploration_thali.png',
      '/images/sketches/postman_bicycle_rain.png',
      '/images/sketches/flower_vendor_market.png',
      '/images/sketches/roadside_kiosk_vendor.png',
      '/images/sketches/fmcg_goodday_parleg.png',
      '/images/sketches/fmcg_bourbon_chaas.png',
      '/images/sketches/south_indian_tiffin.png',
      '/images/sketches/sketch_analog_study_02.jpg',
      '/images/sketches/sketch_analog_study_06.jpg'
    ]
  },
  {
    id: 'digital-art-suite',
    number: '16',
    title: 'Digital Art Suite',
    category: 'DIGITAL ART',
    categoryDisplay: 'Concept Painting & Vector Art',
    year: '2025',
    description: 'Curated collection of digital paintings, character concepts, keyframes, and clean vector illustrations.',
    role: 'Digital Illustrator & Concept Artist',
    clientOrContext: 'Personal Visual Development & Concept Art Series',
    software: ['Photoshop', 'Procreate', 'Illustrator', 'Wacom'],
    thumbnail: '/images/digital-art/digital_illustration_07.png',
    heroImage: '/images/digital-art/digital_illustration_06.png',
    externalUrl: 'https://savedly.net/f/wzjtuv63',
    externalUrlLabel: 'VIEW SAVEDLY GALLERY',
    aspectRatio: 'wide',
    featured: true,
    creativeProcess: [
      'Blocked out high-contrast tonal values and thumbnail silhouettes to establish strong compositional reads.',
      'Refined color harmonies and directional lighting passes defining metallic sheens and soft skin speculars.',
      'Applied custom texture brushes and cinematic film grain overlays for rich tactile depth.'
    ],
    beforeAfter: {
      labelBefore: 'Raw Silhouette Block-in',
      labelAfter: 'Finished Digital Render',
      imageBefore: '/images/digital-art/digital_illustration_01.png',
      imageAfter: '/images/digital-art/digital_illustration_07.png',
      description: 'Progression from exploratory digital brush block-in to full-fidelity color keyframe illustration.'
    },
    finalResultText: 'Expressive digital art collection showcasing color theory, character design, and environment concept painting.',
    gallery: [
      '/images/digital-art/digital_illustration_07.png',
      '/images/digital-art/digital_illustration_06.png',
      '/images/digital-art/digital_illustration_02.png',
      '/images/digital-art/digital_illustration_03.png',
      '/images/digital-art/digital_illustration_04.png',
      '/images/digital-art/digital_illustration_05.png',
      '/images/digital-art/digital_illustration_01.png'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'short-ad-film',
    number: '01',
    title: 'SHORT AD FILM',
    tagline: 'High-impact commercial spots, brand ad films, rapid visual hooks & broadcast TVC mastering.',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Logic Pro'],
    competencies: ['Commercial Narrative Assembly', 'High-Retention Hook Pacing', 'Commercial Color Science', 'Dynamic Sound Design', 'Multi-Aspect Delivery (16:9 / 9:16)']
  },
  {
    id: 'vfx',
    number: '02',
    title: 'VFX',
    tagline: 'Node-based Nuke compositing, rotoscoping, planar tracking, clean-plating & CGI integration.',
    tools: ['Nuke', 'Mocha Pro', 'Compositing', 'Roto Tracking', 'Clean Plates'],
    competencies: ['Nuke Node Compositing', 'Planar & Point Tracking', 'Multi-Layer Rotoscoping', 'Object Removal & Clean Plates', 'Grain Matching & Integration']
  },
  {
    id: 'design',
    number: '03',
    title: 'DESIGN',
    tagline: 'Brutalist & Swiss typography, editorial layouts, poster design & brand identity.',
    tools: ['Photoshop', 'Illustrator', 'Graphic Design', 'Poster Design', 'Branding'],
    competencies: ['Editorial Art Direction', 'Typography Systems', 'Poster Aesthetics', 'Print & Digital Layouts', 'Visual Identity']
  },
  {
    id: '3d',
    number: '04',
    title: '3D',
    tagline: 'Hard-surface modeling, procedural lighting, materials & camera animation.',
    tools: ['Blender', 'Maya', '3D Modeling', 'Texturing', 'Lighting'],
    competencies: ['Atmospheric Lighting', 'PBR Material Craft', 'Camera Movement', 'Geometry Nodes', 'Render Optimization']
  },
  {
    id: 'motion',
    number: '05',
    title: 'MOTION',
    tagline: 'Kinetic typography, brand packages, opening titles & dynamic 2D animation.',
    tools: ['Motion Graphics', 'Title Animation', '2D Animation', 'Kinetic Typography'],
    competencies: ['Keyframe Dynamics', 'Title Sequences', 'Audio-reactive Motion', 'Micro-interactions', 'Brand Reveal Systems']
  },
  {
    id: 'digital',
    number: '06',
    title: 'DIGITAL',
    tagline: 'Design systems, modern responsive interfaces, interactive prototypes & web craft.',
    tools: ['UI/UX', 'Web Design', 'HTML', 'CSS', 'JavaScript'],
    competencies: ['Responsive Grids', 'Design Systems', 'Modern Web Standards', 'Motion UI Interaction', 'Mobile Optimization']
  }
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    phase: 'Ideate',
    title: 'Concept & Story',
    description: 'Defining the core idea, narrative beats, emotional tone, and visual direction before production begins.',
    deliverables: ['Creative Brief', 'Narrative Arc', 'Vision Board'],
    iconMarker: '01'
  },
  {
    number: '02',
    phase: 'Design',
    title: 'Boards & Systems',
    description: 'Building moodboards, palettes, typography hierarchies, styleframes, and storyboard animatics.',
    deliverables: ['Styleframes', 'Visual Grid', 'Storyboards', 'Audio Guide'],
    iconMarker: '02'
  },
  {
    number: '03',
    phase: 'Create',
    title: 'Production',
    description: 'Executing timeline edits, 3D modeling, camera tracking, VFX compositing, and motion graphics.',
    deliverables: ['Rough Cut', 'VFX Passes', 'Motion Assets', '3D Renders'],
    iconMarker: '03'
  },
  {
    number: '04',
    phase: 'Polish',
    title: 'Color & Sound',
    description: 'Finishing every detail with color grading, audio mixing, grain matching, and multi-format delivery.',
    deliverables: ['Color Grade', 'Audio Master', 'ProRes Output', 'Social Cuts'],
    iconMarker: '04'
  }
];

export const JOURNEY_ITEMS: JourneyMilestone[] = [
  {
    number: '01',
    title: 'Independent Film & Direction',
    category: 'Film',
    description: 'Led complete post-production for short films, including narrative editing, sound design, and color grading.',
    year: '2025',
    linkText: 'View Case',
    deliverable: 'Shortfilm & Narrative Edit'
  },
  {
    number: '02',
    title: 'Motion & Title Identity',
    category: 'Motion',
    description: 'Designed kinetic typography systems and audio-reactive title sequences combining grid precision with film grain.',
    year: '2024',
    linkText: 'Explore Reel',
    deliverable: 'Animation & Title Sequences'
  },
  {
    number: '03',
    title: 'VFX Compositing R&D',
    category: 'VFX',
    description: 'Executed planar tracking, rotoscoping, clean plates, and seamless CGI integration for live-action footage.',
    year: '2024',
    linkText: 'Inspect Work',
    deliverable: 'Compositing Passes'
  },
  {
    number: '04',
    title: '3D Worldbuilding Studies',
    category: '3D Art',
    description: 'Built architectural environments in Blender focused on volumetric sunlight, PBR shaders, and camera optics.',
    year: '2023',
    linkText: 'See Artwork',
    deliverable: '3D Environments'
  }
];

export const ANIMATION_2D_GALLERY: AnimationWorkItem[] = [
  {
    id: 'anim-2d-01',
    title: 'Streaming Story',
    type: 'video',
    mediaUrl: '/videos/animation-2d/anim2d_01_g5k58uqy.mp4',
    tag: 'Narrative Short',
    aspect: 'landscape',
    description: 'Hand-keyed 2D character short film featuring expressive acting, lip-sync, and dynamic scene staging.',
    software: ['Toon Boom', 'After Effects', 'Premiere Pro'],
    duration: 'Full Cut',
    savedlyUrl: 'https://savedly.net/f/g5k58uqy'
  },
  {
    id: 'anim-2d-03',
    title: 'Nautical Drift',
    type: 'video',
    mediaUrl: '/videos/animation-2d/anim2d_03_2zqhnxyj.mp4',
    tag: 'Buoyancy Study',
    aspect: 'landscape',
    description: 'Ocean wave keyframe exercise focusing on smooth crest easing and natural hull rotation.',
    software: ['Adobe Animate', 'After Effects'],
    duration: 'Fluid Motion',
    savedlyUrl: 'https://savedly.net/f/2zqhnxyj'
  },
  {
    id: 'anim-2d-04',
    title: 'Pendulum Arcs',
    type: 'video',
    mediaUrl: '/videos/animation-2d/anim2d_04_7zw7f7cx.mp4',
    tag: 'Arcs & Timing',
    aspect: 'landscape',
    description: 'Foundational timing exercise showing gravitational acceleration, overshoot, and decay arcs.',
    software: ['Adobe Animate', 'TVPaint'],
    duration: 'Arc Study',
    savedlyUrl: 'https://savedly.net/f/7zw7f7cx'
  },
  {
    id: 'anim-2d-06',
    title: 'Character Walk Cycle',
    type: 'video',
    mediaUrl: '/videos/animation-2d/anim2d_06_r5zsf6p9.mp4',
    tag: 'Walk Cycle',
    aspect: 'landscape',
    description: 'Eight-frame character walk cycle with contact, passing, and fluid secondary hair motion.',
    software: ['Adobe Animate', 'Photoshop'],
    duration: 'Cycle Loop',
    savedlyUrl: 'https://savedly.net/f/r5zsf6p9'
  },
  {
    id: 'anim-2d-07',
    title: 'Bouncing Ball',
    type: 'video',
    mediaUrl: '/videos/animation-2d/anim2d_07_krh7cxgv.mp4',
    tag: 'Squash & Stretch',
    aspect: 'landscape',
    description: 'Classic animation study focused on volume preservation, impact squash, and apex hang-time.',
    software: ['Adobe Animate'],
    duration: 'Physics Keying',
    savedlyUrl: 'https://savedly.net/f/krh7cxgv'
  },
  {
    id: 'anim-2d-08',
    title: 'Fluid Morph',
    type: 'video',
    mediaUrl: '/videos/animation-2d/anim2d_08_p7em968m.mp4',
    tag: 'Morphing',
    aspect: 'landscape',
    description: 'Organic shape-shifting transition studying smooth volume conservation and graphic flow.',
    software: ['Toon Boom', 'After Effects'],
    duration: 'Morph Study',
    savedlyUrl: 'https://savedly.net/f/p7em968m'
  },
  {
    id: 'anim-2d-09',
    title: 'Kinetic Name ID',
    type: 'video',
    mediaUrl: '/videos/animation-2d/anim2d_09_mxrra26b.mp4',
    tag: 'Title Animation',
    aspect: 'landscape',
    description: 'Energetic kinetic typography and personal title reveal with fluid stroke animation.',
    software: ['After Effects', 'Illustrator'],
    duration: 'Title Reveal',
    savedlyUrl: 'https://savedly.net/f/mxrra26b'
  }
];

