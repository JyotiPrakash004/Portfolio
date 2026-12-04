export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  featured: boolean;
  award?: string;
  summary: string;
  problem: string;
  decisions: string[];
  outcome: string;
  architecture: {
    flow: string[];
    notes: string[];
  };
  stack: string[];
  repoUrl: string;
}

export const projectsData: ProjectCaseStudy[] = [
  {
    id: 'terafarm',
    index: '01',
    title: 'TeraFarm',
    subtitle: 'Smart Agriculture & Crop Advisory Platform',
    year: '2025',
    category: 'Mobile · Applied AI',
    featured: true,
    award: 'Winner — National Level Infosys Hackathon 2025',
    summary:
      'A field-ready agriculture platform built in Flutter, Firebase, GCP, and Gemma for crop monitoring, inventory tracking, and farmer-to-farmer collaboration.',
    problem:
      'Smallholder farmers juggle fragmented tools for crop health checks, fertilizer/seed inventory, and local market coordination—often on low-end Android devices with patchy rural connectivity.',
    decisions: [
      'Built a single cross-platform Flutter client backed by Firebase offline persistence so inventory logs and field notes sync automatically when connectivity returns.',
      'Integrated Gemma on GCP for concise, low-latency crop care and pest-management guidance without bloated prompt overhead.',
      'Structured navigation around three field-first flows—Crop Monitor, Inventory Ledger, and Community Exchange—keeping every primary action within two taps.',
    ],
    outcome:
      'Won 1st place at the National Level Infosys Hackathon 2025 after demonstrating live crop advisory, real-time inventory sync, and peer collaboration end-to-end.',
    architecture: {
      flow: ['Flutter Field App', 'Firebase Auth & Offline Firestore', 'GCP Cloud Functions', 'Gemma Advisory Endpoint'],
      notes: [
        'Offline-first cache prevents data loss during field visits.',
        'Lightweight Gemma prompts tuned for actionable, jargon-free agricultural responses.',
        'Role-scoped Firestore rules separate private farm inventory from shared community boards.',
      ],
    },
    stack: ['Flutter', 'Firebase', 'Google Cloud Platform', 'Gemma'],
    repoUrl: 'https://github.com/JyotiPrakash004',
  },
  {
    id: 'clixor',
    index: '02',
    title: 'CLIXOR',
    subtitle: 'Natural Language & Image-Guided Blender Automation',
    year: '2025',
    category: '3D Systems · NLP',
    featured: true,
    summary:
      'Converts plain-English scene descriptions and reference images into executable Python (`bpy`) scripts for deterministic 3D scene generation inside Blender.',
    problem:
      'Setting up repetitive 3D layouts, lighting rigs, and spatial compositions in Blender requires deep API familiarity and tedious manual iteration—especially for non-technical creators.',
    decisions: [
      'Designed an NLP-to-`bpy` pipeline in Python that translates structured natural language intent into clean, inspectable Blender scripts rather than opaque mesh blobs.',
      'Added reference image conditioning so spatial proportions, material cues, and framing stay grounded in visual context instead of hallucinated coordinates.',
      'Built a lightweight web interface to preview generated scripts, tweak parameters, and dispatch execution cleanly.',
    ],
    outcome:
      'Reduced initial 3D scene blocking from manual multi-step modeling to single-prompt script generation while keeping every output 100% editable inside Blender.',
    architecture: {
      flow: ['Web Prompt & Reference Upload', 'NLP Intent Parser', 'Spatial Context Mapper', 'Python bpy Script Generator', 'Blender Runtime'],
      notes: [
        'Outputs readable, modular Python scripts so artists can refine meshes and shaders natively.',
        'Reference image cues constrain camera angle, object placement, and relative scale.',
        'Validation pass catches invalid Blender API calls before execution.',
      ],
    },
    stack: ['Python', 'Blender API (bpy)', 'NLP', 'Web Interface'],
    repoUrl: 'https://github.com/JyotiPrakash004',
  },
  {
    id: 'bone-fracture-detection',
    index: '03',
    title: 'Bone Fracture Detection',
    subtitle: 'X-Ray Computer Vision Screening Pipeline',
    year: '2024',
    category: 'Computer Vision · Healthcare',
    featured: true,
    summary:
      'An automated radiographic screening pipeline using OpenCV, TensorFlow, and Scikit-learn to detect bone fractures from clinical X-ray imagery.',
    problem:
      'Hairline fractures in X-rays vary widely in contrast, orientation, and noise across imaging equipment, causing naive classifiers to overfit on scan artifacts rather than bone structure.',
    decisions: [
      'Built an OpenCV preprocessing stage (contrast normalization, denoising, and ROI cropping) to standardize heterogeneous X-ray scans before model inference.',
      'Trained a TensorFlow convolutional classifier paired with Scikit-learn evaluation pipelines (precision/recall curves and confusion matrices) to prioritize low false-negative rates.',
      'Structured the training and inference scripts cleanly so new anatomical datasets can be benchmarked without rewriting the preprocessing stack.',
    ],
    outcome:
      'Delivered a reproducible fracture-screening model with high classification accuracy across held-out X-ray validation sets.',
    architecture: {
      flow: ['Raw X-Ray Input', 'OpenCV Normalization & ROI', 'TensorFlow CNN Inference', 'Scikit-learn Threshold & Confidence Output'],
      notes: [
        'Explicitly optimized for sensitivity so subtle fractures are surfaced for review.',
        'Deterministic preprocessing isolates bone edges from scan labels and borders.',
      ],
    },
    stack: ['Python', 'OpenCV', 'TensorFlow', 'Scikit-learn'],
    repoUrl: 'https://github.com/JyotiPrakash004',
  },
  {
    id: 'sign-detection',
    index: '04',
    title: 'Sign Detection via Hand Recognition',
    subtitle: 'Real-Time Gesture & Sign Language Interpreter',
    year: '2024',
    category: 'Computer Vision',
    featured: false,
    summary:
      'Real-time hand landmark extraction and gesture classification system designed to interpret sign language movements from a standard webcam.',
    problem:
      'Pixel-level video models are too heavy for real-time laptop inference and break down under changing room lighting and cluttered backgrounds.',
    decisions: [
      'Used MediaPipe Hands to extract 21 normalized 3D hand landmarks per frame, making the downstream classifier invariant to skin tone, lighting, and background noise.',
      'Trained lightweight TensorFlow and Scikit-learn models on normalized landmark vectors for responsive real-time gesture prediction.',
    ],
    outcome:
      'Achieved smooth, real-time sign recognition on standard CPU hardware without requiring a dedicated GPU.',
    architecture: {
      flow: ['Webcam Stream', 'MediaPipe 21-Point Landmarks', 'Coordinate Normalization', 'TensorFlow / Scikit-learn Classifier'],
      notes: [
        'Landmark-based representation cuts input dimensionality drastically compared to raw RGB frames.',
      ],
    },
    stack: ['Python', 'MediaPipe', 'TensorFlow', 'Scikit-learn'],
    repoUrl: 'https://github.com/JyotiPrakash004',
  },
  {
    id: 'dating-platform',
    index: '05',
    title: 'AI-Assisted Social & Dating App',
    subtitle: 'Cross-Platform Mobile App with Real-Time Chat',
    year: '2025',
    category: 'Full-Stack Mobile',
    featured: false,
    summary:
      'A Flutter mobile platform combining authentication, guided onboarding, real-time messaging, profile customization, and AI-driven compatibility matching.',
    problem:
      'Social discovery apps often suffer from sluggish feed transitions, disjointed auth/profile state, and generic swipe logic with poor match relevance.',
    decisions: [
      'Paired Flutter with Firebase & Supabase for low-latency real-time chat and user state, while routing AI matching logic through a Django REST API.',
      'Built modular onboarding and profile customization flows that feed structured preference signals directly into the matching service.',
    ],
    outcome:
      'Shipped an end-to-end mobile architecture supporting real-time messaging, customizable profiles, and API-driven match ranking.',
    architecture: {
      flow: ['Flutter Client', 'Firebase & Supabase Realtime', 'Django REST API', 'AI Matching Engine'],
      notes: [
        'Separated realtime chat transport from heavy matching computation in Django.',
      ],
    },
    stack: ['Flutter', 'Firebase', 'Supabase', 'Django', 'REST API'],
    repoUrl: 'https://github.com/JyotiPrakash004',
  },
  {
    id: 'assistive-accessibility-app',
    index: '06',
    title: 'Assistive Accessibility Companion',
    subtitle: 'Gesture & Vision-Assisted Daily Utility App',
    year: '2024',
    category: 'Accessibility · Mobile + CV',
    featured: false,
    summary:
      'An accessibility-focused Flutter and Python/MediaPipe application built to support daily tasks through assistive interactions and low-friction navigation.',
    problem:
      'Conventional touch-heavy mobile interfaces create steep barriers for users with motor or sensory impairments who need alternative input and simplified navigation.',
    decisions: [
      'Combined Flutter high-contrast, large-target navigation with Python and MediaPipe gesture/vision APIs for hands-reduced interaction.',
      'Backed user preferences and assistive presets with Firebase so custom configurations persist seamlessly across sessions.',
    ],
    outcome:
      'Delivered a focused assistive prototype demonstrating reliable gesture-assisted navigation and accessible daily utility workflows.',
    architecture: {
      flow: ['Flutter Accessible UI', 'Assistive API Bridge', 'Python + MediaPipe Vision', 'Firebase User Presets'],
      notes: [
        'Prioritized clear visual hierarchy, predictable navigation landmarks, and minimal cognitive load.',
      ],
    },
    stack: ['Flutter', 'Firebase', 'Python', 'MediaPipe', 'REST APIs'],
    repoUrl: 'https://github.com/JyotiPrakash004',
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    period: 'Aug 2025 — Nov 2025',
    role: 'Software Developer',
    organization: 'Soil Steps (Startup)',
    location: 'Chennai',
    summary:
      'Engineered an academic research application built for students, researchers, and professionals to search, organize, and manage papers.',
    highlights: [
      'Built search, categorization, and bookmarking workflows to cut friction when managing large reading lists.',
      'Structured the application interface for rapid scanning and retrieval of technical literature.',
    ],
  },
  {
    period: 'Mar 2024 — May 2025',
    role: 'Core Member — CSI Chapter',
    organization: 'Hindustan Institute of Technology and Science',
    location: 'Chennai',
    summary:
      'Led technical programming and execution across student-faculty initiatives for the Computer Society of India campus chapter.',
    highlights: [
      'Coordinated technical workshops, webinars, and student engineering events.',
      'Managed project timelines, chapter meetings, and structured progress reporting.',
    ],
  },
  {
    period: 'Mar 2024 — Apr 2024',
    role: 'Intern — e-Luminate Digital Team',
    organization: 'Hindustan Institute of Technology and Science',
    location: 'Chennai',
    summary:
      'Worked across 3D asset production, digital media, and web design for the university digital team.',
    highlights: [
      'Designed a web experience and built custom 3D assets in Blender.',
      'Improved user interaction and engagement metrics by ~40% across updated digital touchpoints.',
    ],
  },
];

export const technicalPractice = [
  {
    area: 'Languages & Frameworks',
    items: 'Python, Flutter, C, C++, C#, Java, R, Django, HTML/CSS',
  },
  {
    area: 'AI & Computer Vision',
    items: 'TensorFlow, OpenCV, MediaPipe, Scikit-learn, Gemma, NLP Pipelines',
  },
  {
    area: '3D, Design & Spatial',
    items: 'Blender & bpy API, Unity Engine, Figma, Aseprite, FlutterFlow',
  },
  {
    area: 'Cloud, Data & Tooling',
    items: 'Google Cloud Platform, AWS, Firebase, Supabase, Zoho Catalyst, Git, GitHub Actions, Postman, Power BI',
  },
];

export const contactDetails = {
  email: 'jyotiprakash0987654321@gmail.com',
  phone: '+91 95975 34097',
  phoneHref: 'tel:+919597534097',
  location: 'Chennai, India',
  locationUrl: 'https://www.google.com/maps/place/Chennai',
  github: 'https://github.com/JyotiPrakash004',
  linkedin: 'https://linkedin.com/in/Jyoti-Prakash-haul01',
  resumeUrl: '/resume.pdf',
};
