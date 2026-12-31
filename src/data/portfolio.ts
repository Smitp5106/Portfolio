import type {
  GitHubRepoSummary,
  ProjectItem,
  ResearchItem,
  SemesterRecord,
  SkillGroup,
  SmallProjectItem,
  TimelineEntry,
} from "@/types/portfolio";

export const SITE_PROFILE = {
  name: "Smit Patel",
  monogram: "SP",
  roleLine: "CS Student · AI/ML & Software Engineering · Music Lover",
  headline: "Creative Mind. Technical Soul.",
  subheadline:
    "I think in ideas, feel in music, and build with code. Computer Science student at DEPSTAR, CHARUSAT exploring AI/ML, physics-informed systems, full-stack products, and embedded IoT.",
  location: "Gujarat, India",
  university: "DEPSTAR, CHARUSAT",
  universityFull: "Charotar University of Science and Technology (NAAC A+)",
  degree: "B.Tech in Computer Science & Engineering",
  cohort: "2024 - 2028 (Expected)",
  currentStanding: "Completed Semesters 1 - 4 (93 / 93 credits)",
  cgpa: "7.14",
  backlogs: 0,
  availability: "Open to AI/ML & software engineering internships and research collaboration",
  githubUsername: "Smitp5106",
  githubUrl: "https://github.com/Smitp5106",
  githubAvatarLocal: "/images/github-avatar.jpg",
  // Editable placeholders: update these when ready
  email: "" as string,
  linkedinUrl: "" as string,
  resumePath: "" as string,
  aboutLead:
    "I am a Computer Science student passionate about Artificial Intelligence, Machine Learning, and Software Engineering. Beyond technology, music is a meaningful part of my creative identity: discovering sounds, staying curious, and turning complex ideas into practical experiences.",
  aboutParagraphs: [
    "My academic and project work spans machine learning, deep learning, generative AI, full-stack web and mobile development, and embedded hardware. Rather than treating theory and engineering separately, I build end-to-end systems: from voice-first bookkeeping apps for local vendors to physics-informed graph neural networks for power grid restoration.",
    "Outside coursework and code editors, I learn best by experimenting with prototypes, documenting architecture trade-offs honestly, and staying curious about where software meets the physical world.",
  ],
  personalInterests: [
    "Technology and emerging AI systems",
    "Music",
    "Photography",
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "khaata",
    index: "01",
    title: "Khaata: Voice-First AI Bookkeeping Ecosystem",
    shortTitle: "Khaata",
    subtitle: "Offline-first, multilingual bookkeeping for small businesses and local vendors",
    status: "Active Development",
    featured: true,
    categories: ["AI/ML", "Software Engineering", "Web Development"],
    year: "2026",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Next.js",
      "FastAPI",
      "LangGraph",
      "Whisper",
      "PostgreSQL",
    ],
    summary:
      "An offline-first, multilingual (English, Gujarati, Hindi) voice-driven bookkeeping platform built for kirana stores, street vendors, and local service providers to track sales, udhaar, and customer balances.",
    overview:
      "Khaata rethinks daily ledger entry for small shopkeepers who work quickly with their hands and often prefer speaking in Gujarati, Hindi, or English over typing forms. The mobile app pairs local-first workflows with a planned FastAPI, LangGraph, and Whisper backend pipeline for structured transaction extraction and confidence-aware review.",
    problemStatement:
      "Many small vendors and local businesses track credit (udhaar) and cash sales on paper notebooks or slow form-heavy apps. Intermittent internet connectivity, language barriers, and manual typing errors lead to missed payments and inaccurate customer balances.",
    motivation:
      "Digital bookkeeping tools rarely respect how local Indian merchants actually communicate. I wanted to design a product around natural speech, bilingual code-switching, low-friction review screens, and honest offline resilience.",
    proposedSolution:
      "Combine an Expo / React Native mobile ledger built for quick thumb-zone voice capture with a structured review step before saving entries, localized WhatsApp payment reminder drafts, and a modular backend architecture using speech recognition and LangGraph validation workflows.",
    features: [
      "Multilingual voice studio interface supporting English, Gujarati, and Hindi workflows",
      "Offline-first ledger design with explicit online/offline mode toggling and state visibility",
      "Customer directory with search, sorting, and individual passbook account history",
      "Receipt review and disambiguation step to edit amount, transaction type, and customer before saving",
      "Localized WhatsApp payment reminder drafts for pending udhaar balances",
      "Virtualized list rendering and GPU-friendly animated voice waveform feedback",
    ],
    implementationNotes: [
      "Mobile application in `mobile/` uses Expo Router with dedicated tabs for Ledger, People, Remind, and Shop, plus modal routes for Speak, Review, and per-customer passbooks.",
      "Custom visual system built with semantic design tokens rather than dark generic defaults.",
      "Backend (`backend/`) and web (`web/`) workspaces are structured inside the monorepo for progressive integration with FastAPI, Whisper transcription, LangGraph extraction, and PostgreSQL persistence.",
    ],
    challenges: [
      "Handling ambiguous customer names and mixed Gujarati/Hindi/English currency phrasing safely before committing ledger writes.",
      "Maintaining smooth 60fps mobile interactions during voice recording and large ledger scrolling.",
      "Separating completed client-side workflows cleanly from backend AI pipeline modules still under active construction.",
    ],
    learnings: [
      "Designing mobile-first UX around thumb reach, readability, and offline states.",
      "Structuring a multi-surface monorepo (`mobile/`, `web/`, `backend/`, `docs/`).",
      "Building human-in-the-loop review gates so probabilistic AI outputs never silently corrupt financial records.",
    ],
    architecture: [
      {
        id: "voice",
        label: "Voice Capture",
        layer: "Input",
        tech: "React Native · Expo Audio",
        summary: "Thumb-zone voice studio capturing Gujarati, Hindi, or English utterances with live waveform feedback.",
        details: [
          "Captures audio locally with graceful offline state handling.",
          "Displays visual recording feedback driven on the GPU thread.",
        ],
      },
      {
        id: "asr",
        label: "Speech Recognition",
        layer: "Processing",
        tech: "Whisper (Planned Backend Integration)",
        summary: "Transcribes multilingual and code-switched audio into normalized text.",
        details: [
          "Designed to run inside the FastAPI backend workspace.",
          "Preserves raw transcript for auditability on the review screen.",
        ],
      },
      {
        id: "langgraph",
        label: "Structured Extraction",
        layer: "Intelligence",
        tech: "LLMs · LangGraph",
        summary: "Extracts amount, transaction direction (sale/udhaar/payment), and candidate customer name.",
        details: [
          "Applies confidence-aware checks before routing entries downstream.",
          "Flags missing or ambiguous entities for user disambiguation.",
        ],
      },
      {
        id: "review",
        label: "Human Review Gate",
        layer: "Safety",
        tech: "Expo Router Review Screen",
        summary: "Editable confirmation step preventing silent errors from entering the ledger.",
        details: [
          "Merchant verifies amount, type pills, and exact customer match.",
          "Supports optional audio proof reference.",
        ],
      },
      {
        id: "storage",
        label: "Ledger & Sync",
        layer: "Data",
        tech: "Local State · PostgreSQL Target",
        summary: "Stores customer passbooks, balances, and transaction history.",
        details: [
          "UI built offline-first so daily bookkeeping works without constant connectivity.",
          "Backend PostgreSQL schema planned inside `backend/`.",
        ],
      },
      {
        id: "remind",
        label: "Passbook & Reminders",
        layer: "Interface",
        tech: "Virtualized FlatList · WhatsApp Drafts",
        summary: "Per-customer balance history and localized payment reminder drafts.",
        details: [
          "Generates polite reminders in English, Gujarati, or Hindi.",
          "Fast scrolling across growing customer lists.",
        ],
      },
    ],
    githubUrl: "https://github.com/Smitp5106/Khaata",
    disclaimer:
      "Active repository: the mobile app interface and flows are built with Expo Go; the FastAPI, LangGraph, and PostgreSQL backend modules are under active development.",
  },
  {
    slug: "uncertain-grid-restoration",
    index: "02",
    title: "Uncertain Grid Restoration",
    shortTitle: "Grid Restoration RL",
    subtitle: "Physics-informed, belief-state RL for power distribution recovery under sensor failure",
    status: "Research Framework",
    featured: true,
    categories: ["Research", "AI/ML"],
    year: "2026",
    techStack: [
      "Python",
      "PyTorch",
      "PyTorch Geometric",
      "OpenDSS",
      "Gymnasium",
      "Stable-Baselines3",
      "NetworkX",
    ],
    summary:
      "An end-to-end research framework combining Physics-Informed Graph Neural Networks (PI-GNN), Bayesian uncertainty decomposition, and safe Graph-PPO reinforcement learning for IEEE-33 and IEEE-69 power grid restoration under partial observability.",
    overview:
      "During severe weather and cyber-physical disruptions, SCADA and PMU telemetry frequently drops out or becomes noisy. Standard restoration methods assume full observability and can trigger unsafe switching. This framework estimates hidden grid states with physical conservation penalties, quantifies aleatoric and epistemic uncertainty, localizes faults, and guides a safety-filtered reinforcement learning agent.",
    problemStatement:
      "Conventional automated distribution restoration (such as MILP and deterministic RL) breaks down when up to 80% of grid sensors fail, risking voltage violations, thermal overloads, or destructive closed-loop switching.",
    motivation:
      "I wanted to explore how physical laws (Kirchhoff's Current Law, power balance, ANSI C84.1 voltage bounds) can be embedded directly into graph neural network training and safety-constrained reinforcement learning.",
    proposedSolution:
      "A five-stage cyber-physical pipeline built around OpenDSS benchmarks (IEEE-33 and IEEE-69): physics-informed GATv2 state estimation, Bayesian uncertainty decomposition, probabilistic fault localization, a 14-dimensional Markovian belief graph, and a Graph-PPO policy wrapped in a deterministic multi-stage safety filter.",
    features: [
      "Dual-head GATv2 Physics-Informed GNN estimating bus voltage, phase angle, and branch current",
      "Hybrid loss enforcing Kirchhoff's Current Law (KCL), power balance residuals, and ANSI C84.1 bounds",
      "Aleatoric and epistemic uncertainty quantification via Gaussian NLL and Monte Carlo Dropout",
      "Secondary Fault Localization GNN leveraging physical KCL mismatch residuals",
      "14-dimensional Markovian Belief Graph (8 node features + 6 edge features) for RL observation",
      "Multi-stage Safety Filter enforcing radiality, thermal ampacity, and voltage limits before switching",
      "Standalone interactive web dashboard visualizing topology, voltage bounds, and restoration sequences",
    ],
    implementationNotes: [
      "Modular Python package under `uncertain_grid_restoration/` covering `dss/`, `simulator/`, `models/`, `graph/`, `environment/`, `safety/`, `training/`, and `experiments/`.",
      "Includes `PROJECT_DOCUMENT.md` and `Evaluation_Plan.md` documenting theoretical foundations and experiment structure.",
      "Bundled `dashboard.html` served locally via `run_dashboard.py` provides visual topology and profile inspection.",
    ],
    challenges: [
      "Balancing data regression loss against physical conservation residuals without destabilizing GNN training.",
      "Designing a Markovian belief representation that stays compact while encoding uncertainty and switch state.",
      "Ensuring strict topological radiality at every environment step using cycle basis checks.",
    ],
    learnings: [
      "Integrating domain physics (OpenDSS + KCL) directly into PyTorch Geometric architectures.",
      "Separating measurement noise (aleatoric) from knowledge uncertainty (epistemic) for safer downstream control.",
      "Building reproducible research codebases with clear experiment plans and visual debugging tools.",
    ],
    architecture: [
      {
        id: "dss",
        label: "OpenDSS & Sensor Mask",
        layer: "Input",
        tech: "OpenDSS · IEEE-33 / IEEE-69",
        summary: "Generates distribution network scenarios with simulated sensor dropout and Gaussian telemetry noise.",
        details: [
          "Masks SCADA/PMU observations to emulate up to 80% partial observability.",
          "Provides ground-truth physics benchmarks for training and validation.",
        ],
      },
      {
        id: "pignn",
        label: "PI-GNN State Estimator",
        layer: "Intelligence",
        tech: "PyTorch Geometric · GATv2",
        summary: "Estimates hidden bus voltages, phase angles, and currents using physics-informed loss terms.",
        details: [
          "Loss combines L_data + lambda_1*L_KCL + lambda_2*L_Power + lambda_3*L_Voltage.",
          "Encodes ANSI C84.1 [0.95, 1.05] pu voltage constraints.",
        ],
      },
      {
        id: "bayes",
        label: "Uncertainty & Fault GNN",
        layer: "Processing",
        tech: "Gaussian NLL · MC Dropout",
        summary: "Decomposes variance into aleatoric/epistemic components and localizes likely line faults.",
        details: [
          "Outputs per-node sigma bounds alongside mean estimates.",
          "Estimates edge fault probability P(fault) from KCL residuals.",
        ],
      },
      {
        id: "belief",
        label: "14D Belief Graph",
        layer: "Data",
        tech: "Gymnasium · NetworkX",
        summary: "Fuses physics estimates, uncertainty bounds, loads, sensor masks, and switch states into one graph state.",
        details: [
          "Node features (d=8): [V_mean, theta_mean, V_sigma, theta_sigma, P_load, Q_load, P_gen, sensor_mask].",
          "Edge features (d=6): [R, X, I_mean, I_max, switch_status, P(fault)].",
        ],
      },
      {
        id: "ppo",
        label: "Graph-PPO Policy",
        layer: "Intelligence",
        tech: "Stable-Baselines3 · RL",
        summary: "Selects sectionalizing and tie-switch restoration actions from the belief graph.",
        details: [
          "Operates directly under uncertainty instead of assuming deterministic state.",
          "Structured training pipeline across simulation scenarios.",
        ],
      },
      {
        id: "safety",
        label: "Multi-Stage Safety Filter",
        layer: "Safety",
        tech: "Cycle Basis · Ampacity · ANSI C84.1",
        summary: "Validates every candidate switching action before applying it to the physical circuit.",
        details: [
          "Rejects switch closures forming closed mesh loops.",
          "Enforces branch thermal limits and [0.95, 1.05] pu voltages.",
        ],
      },
    ],
    githubUrl: "https://github.com/Smitp5106/uncertain-grid-restoration",
    image: {
      src: "/images/projects/grid-restoration.png",
      alt: "Uncertain Grid Restoration interactive dashboard showing network topology and voltage profile with uncertainty bounds",
      caption: "Dashboard preview from the Uncertain Grid Restoration repository.",
    },
    disclaimer:
      "Academic research framework and simulation environment evaluated on OpenDSS benchmark feeders (IEEE-33 / IEEE-69).",
  },
  {
    slug: "verix-ai",
    index: "03",
    title: "VeriX AI: Misinformation Detection Platform",
    shortTitle: "VeriX AI",
    subtitle: "ML and NLP web application for analyzing news articles, posts, and screenshots",
    status: "Live Prototype",
    featured: true,
    categories: ["AI/ML", "Web Development"],
    year: "2026",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Scikit-learn",
      "NLTK",
      "Tesseract.js",
    ],
    summary:
      "An AI-powered platform analyzing news articles, headlines, social media text, and uploaded images (via OCR) to assess credibility as Likely Real, Likely Fake, or Uncertain with supporting verification sources.",
    overview:
      "VeriX AI combines a Next.js frontend, an Express/MongoDB backend with JWT and Google OAuth authentication, client-side OCR via Tesseract.js, and a Python NLP classification pipeline built on TF-IDF and PassiveAggressiveClassifier alongside news RSS and Fact Check API lookups.",
    problemStatement:
      "Misleading claims and manipulated screenshots spread quickly across social feeds where everyday readers lack fast, transparent ways to cross-check headlines against trusted reporting.",
    motivation:
      "I built VeriX AI to combine practical full-stack engineering (auth, history, analytics dashboard, deployment) with foundational NLP classification and real-world cross-referencing.",
    proposedSolution:
      "Allow users to paste text or upload an image, extract text with OCR when needed, run TF-IDF + PassiveAggressiveClassifier prediction, fetch corroborating references from Google News RSS, Bing News RSS, and Fact Check APIs, and store results per user in MongoDB.",
    features: [
      "Text and headline misinformation analysis (Likely Real, Likely Fake, Uncertain)",
      "Browser-based OCR image-to-text extraction powered by Tesseract.js",
      "Corroborating news lookup using Google News RSS, Bing News RSS, and Google Fact Check API",
      "Sentiment tone and trust score presentation alongside prediction results",
      "Google OAuth and JWT authentication with per-user prediction history",
      "Analytics dashboard built with Chart.js and Framer Motion",
    ],
    implementationNotes: [
      "Two public repositories document the evolution of the project (`VeriX-AI` deployed to Vercel and `VeriXAI` with updated structure).",
      "Trained/documented pipeline references Kaggle Fake & Real News, FakeNewsNet, and LIAR datasets.",
      "Express REST API handles authentication, persistence with Mongoose, and analysis orchestration.",
    ],
    challenges: [
      "Recognizing that classical TF-IDF classifiers generalize imperfectly to breaking news without external source retrieval.",
      "Handling noisy OCR text extracted from compressed social media screenshots.",
      "Presenting uncertain outputs clearly so users treat predictions as decision support, not absolute truth.",
    ],
    learnings: [
      "Integrating a Python Scikit-learn ML pipeline with a Node.js/Express and Next.js full-stack deployment.",
      "Implementing JWT + Google OAuth flows and persistent user history in MongoDB.",
      "Deploying Next.js web applications on Vercel with structured API configuration.",
    ],
    architecture: [
      {
        id: "input",
        label: "Text & Image Input",
        layer: "Input",
        tech: "Next.js · Tesseract.js OCR",
        summary: "Accepts pasted headlines, social media text, or uploaded screenshots converted to text via OCR.",
        details: [
          "Runs OCR inside the browser for screenshot claims.",
          "Supports authenticated sessions via Google OAuth.",
        ],
      },
      {
        id: "nlp",
        label: "NLP & Vectorization",
        layer: "Processing",
        tech: "Python · NLTK · TF-IDF",
        summary: "Cleans, tokenizes, and transforms raw text into TF-IDF feature vectors.",
        details: [
          "Normalizes social post noise and punctuation.",
          "Feeds features into the linear text classifier.",
        ],
      },
      {
        id: "clf",
        label: "ML Classifier",
        layer: "Intelligence",
        tech: "Scikit-learn · PassiveAggressiveClassifier",
        summary: "Outputs classification (Likely Real, Likely Fake, Uncertain) and confidence indicators.",
        details: [
          "Evaluated on standard public misinformation datasets.",
          "Paired with sentiment tone estimation.",
        ],
      },
      {
        id: "verify",
        label: "External News Verification",
        layer: "Safety",
        tech: "Google News RSS · Bing RSS · Fact Check API",
        summary: "Cross-references the submitted claim against recent reporting and fact-check feeds.",
        details: [
          "Surfaces related links so users can verify sources directly.",
          "Mitigates blind reliance on text-only model scores.",
        ],
      },
      {
        id: "db",
        label: "API & Persistence",
        layer: "Data",
        tech: "Node.js · Express · MongoDB",
        summary: "Stores user accounts, authentication state, and historical analysis records.",
        details: [
          "JWT-protected REST endpoints with Mongoose schemas.",
          "Supports history review inside the web dashboard.",
        ],
      },
      {
        id: "ui",
        label: "Analytics Dashboard",
        layer: "Interface",
        tech: "React · Chart.js · Vercel",
        summary: "Visualizes classification history, trust scores, and supporting references.",
        details: [
          "Deployed live on Vercel for interactive browser testing.",
          "Responsive layout for desktop and mobile reading.",
        ],
      },
    ],
    githubUrl: "https://github.com/Smitp5106/VeriX-AI",
    secondaryGithubUrl: "https://github.com/Smitp5106/VeriXAI",
    liveUrl: "https://veri-x-ai-q5sj.vercel.app/",
    disclaimer:
      "Educational and research prototype. Model outputs are advisory estimates and should be cross-checked with primary reporting.",
  },
  {
    slug: "cikitsa",
    index: "04",
    title: "Cikitsa: Unified Health Records Platform",
    shortTitle: "Cikitsa",
    subtitle: "Collaborative multi-portal HealthTech platform (One Timeline, Lifetime of Care)",
    status: "Active Development",
    featured: true,
    categories: ["Web Development", "Software Engineering"],
    year: "2026",
    techStack: [
      "SolidJS",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Go (Gin)",
      "PostgreSQL",
      "Redis",
      "WebSockets",
      "JWT",
      "FHIR",
    ],
    summary:
      "A collaborative multi-portal personal health records platform consolidating patient history, consultations, prescriptions, and reports into one timeline, with a SolidJS frontend suite and Go/Gin/PostgreSQL backend.",
    overview:
      "Cikitsa connects patients, doctors, and clinics through dedicated web portals (landing, patient, doctor, clinic, and anvita prototypes) backed by a Go/Gin API service using PostgreSQL, Redis, WebSockets, JWT authentication, and FHIR-aligned healthcare models. I contributed across the Doctor, Patient, and Clinic frontends in a team repository hosted under collaborator harshilpatel05.",
    problemStatement:
      "Medical records, prescriptions, and consultation notes are frequently scattered across disconnected clinics and paper files, slowing down clinical handoffs and leaving patients without a single readable health timeline.",
    motivation:
      "Built as a collaborative Software Group Project to explore modern reactive frontend architecture (SolidJS), role-separated healthcare portals, and FHIR-structured health data models.",
    proposedSolution:
      "Organize separate purpose-built SolidJS portals for patients, doctors, and clinic operations communicating with a centralized Go/Gin backend supporting JWT auth, WebSocket updates, PostgreSQL persistence, Redis caching, and notification integrations.",
    features: [
      "Doctor portal with login/registration flows, dashboard views, consultation workspace, and consultation detail page with image lightbox and clinical records display",
      "Patient portal refactored into modular SolidJS components with profile retrieval workflow and multi-step stepper UI",
      "Clinic portal with dynamic dashboard metrics, routing, and task management views",
      "Custom LotusLoader entry animation integrated into the app startup flow",
      "Backend architecture in Go (Gin) with PostgreSQL (pgx/v5), Redis, WebSockets, JWT auth, FHIR models, SendGrid, and Twilio integrations",
      "Mock mode, documentation, and UX/production code audits across the doctor frontend",
    ],
    implementationNotes: [
      "Collaborative team repository hosted at github.com/harshilpatel05/cikitsa (contributors include harshilpatel05, Smitp5106, and prachii06).",
      "Frontend workspaces under `frontend/` (`patient/`, `doctor/`, `Clinic/`, `landing/`, `anvita/`) use SolidJS, TypeScript, Vite, and Tailwind CSS.",
      "My verified commits (Jul - Aug 2026) focused on the doctor portal UI and audit, patient dashboard modularization and stepper workflow, clinic dashboard metrics, consultation detail lightbox, and LotusLoader entry animation.",
    ],
    challenges: [
      "Coordinating shared UI structure, auth redirects, and clean `.gitignore` boundaries across multiple team branches and frontend sub-apps.",
      "Designing readable clinical consultation screens that handle image previews and dense records without clutter.",
      "Supporting local frontend development cleanly via mock mode alongside ongoing backend integration.",
    ],
    learnings: [
      "Collaborating in a multi-contributor Git workflow across feature branches (`frontend`, `FHIR`, `main`).",
      "Building modular reactive interfaces with SolidJS and `@solidjs/router` outside the React ecosystem.",
      "Balancing domain warmth with clinical clarity in a healthcare design system.",
    ],
    architecture: [
      {
        id: "cikitsa-portals",
        label: "Role-Based Portals",
        layer: "Interface",
        tech: "SolidJS · TypeScript · Tailwind CSS",
        summary: "Dedicated frontends for patients, doctors, clinic staff, and landing pages with custom LotusLoader entry.",
        details: [
          "Modular Doctor, Patient, and Clinic dashboards using @solidjs/router.",
          "Consultation detail workspace includes clinical records and image lightbox.",
        ],
      },
      {
        id: "cikitsa-auth",
        label: "Auth & Access Control",
        layer: "Safety",
        tech: "JWT · Bcrypt · Dynamic Origin Checks",
        summary: "Role-separated login/registration workflows for doctors and patients with token verification.",
        details: [
          "Dedicated auth flows separating clinician and patient sessions.",
          "Uses golang-jwt/jwt/v5 and bcrypt password hashing on the Go backend.",
        ],
      },
      {
        id: "cikitsa-api",
        label: "Go Backend API",
        layer: "Processing",
        tech: "Go · Gin · WebSockets",
        summary: "Serves REST endpoints and real-time updates across portals.",
        details: [
          "Structured under backend/cmd and backend/internal.",
          "Includes gorilla/websocket support for real-time clinic updates.",
        ],
      },
      {
        id: "cikitsa-data",
        label: "Data & FHIR Models",
        layer: "Data",
        tech: "PostgreSQL · Redis · FHIR",
        summary: "Persists structured healthcare records aligned with FHIR data models alongside Redis caching.",
        details: [
          "Uses pgx/v5 PostgreSQL driver and go-redis/v9.",
          "Supports SendGrid email and Twilio messaging integrations.",
        ],
      },
    ],
    githubUrl: "https://github.com/harshilpatel05/cikitsa",
    disclaimer:
      "Collaborative team project hosted under collaborator account harshilpatel05 (repository may be private on GitHub). My verified contributions cover the SolidJS Doctor, Patient, and Clinic frontend modules, consultation detail lightbox, dashboard metrics, and LotusLoader animation.",
  },
  {
    slug: "crash-sense",
    index: "05",
    title: "CrashSense: IoT Accident Monitoring Prototype",
    shortTitle: "CrashSense",
    subtitle: "Arduino UNO R4 WiFi telemetry with MPU6500, GPS filtering, and PostgreSQL dashboard",
    status: "Completed",
    featured: true,
    categories: ["IoT & Embedded", "Web Development", "Software Engineering"],
    year: "2026",
    techStack: [
      "Arduino UNO R4 WiFi",
      "C++",
      "MPU6500",
      "NEO-6M GPS",
      "Node.js",
      "PostgreSQL",
      "JavaScript",
      "HTTPS",
    ],
    summary:
      "An end-to-end hardware-to-cloud accident monitoring prototype reading an MPU6500 IMU over I2C and NEO-6M GPS over Serial1, publishing telemetry over HTTPS to a multi-account Node.js and PostgreSQL dashboard.",
    overview:
      "CrashSense pairs embedded firmware on an Arduino UNO R4 WiFi with a Node.js web service backed by PostgreSQL. Each enrolled board authenticates with its own hashed device token, reports live speed/motion/location telemetry, runs an on-device GPS + IMU stationary filter, and feeds both owner dashboards and an allowlisted Control Room view.",
    problemStatement:
      "Low-cost vehicle GPS receivers frequently drift while stopped, creating noisy speed readings, and naive IoT prototypes often expose raw telemetry without device authentication or role separation.",
    motivation:
      "I built CrashSense to connect hands-on embedded sensor wiring (I2C IMU + UART GPS + LED matrix) with practical backend security practices like hashed device tokens, salted password hashing, and access-controlled operator views.",
    proposedSolution:
      "Implement a lightweight stationary filter fusing GPS speed thresholds (6.0 km/h engage, 8.0 km/h release) with MPU6500 motion checks on the board, stream authenticated HTTPS telemetry to Node.js, store readings in PostgreSQL, and separate owner views from administrator-approved Control Room alerts.",
    features: [
      "MPU6500 accelerometer/gyroscope readout over I2C and NEO-6M GPS parsing via TinyGPS++ on Serial1",
      "On-device low-speed GPS drift suppression combining speed hysteresis (6.0 / 8.0 km/h) and IMU motion state",
      "Built-in LED matrix state display and optional buzzer alert on the UNO R4 WiFi",
      "Per-account device enrollment issuing one-time unique tokens stored hashed in PostgreSQL",
      "Owner dashboard for personal live telemetry plus allowlisted Control Room page for active EMERGENCY_ALERT records",
      "Salted password hashing, HTTP-only session cookies, and Render-ready deployment documentation",
    ],
    implementationNotes: [
      "Repository separates `firmware_r4/CrashSense_R4/` sketches from `simulator/` Node.js/PostgreSQL server and `logs/`.",
      "Includes complete wiring and architecture documentation (`HARDWARE_SETUP.md`, `CIRCUIT_AND_PIN_MAPPING.md`, `ARCHITECTURE.md`, `CLOUD_SETUP.md`).",
      "Includes an interactive 3D background car playground explicitly separated from real sensor telemetry.",
    ],
    challenges: [
      "Suppressing stationary GPS speed drift without masking real low-speed movement.",
      "Handling synchronous HTTPS publishing on the UNO R4 WiFi without stalling sensor reads excessively.",
      "Designing strict authorization boundaries between ordinary device owners and Control Room operators.",
    ],
    learnings: [
      "Real-world sensor interfacing on Arduino UNO R4 WiFi (I2C, UART Serial1, WiFiS3).",
      "Practical security hygiene: hashed session tokens, hashed device tokens, and keeping credentials out of git.",
      "Documenting hardware prototypes honestly with clear safety boundaries and known limitations.",
    ],
    architecture: [
      {
        id: "sensors",
        label: "Hardware Sensors",
        layer: "Input",
        tech: "MPU6500 (I2C) · NEO-6M GPS (Serial1)",
        summary: "Reads inertial motion and satellite position/speed telemetry continuously on the vehicle board.",
        details: [
          "Uses TinyGPS++ for NMEA parsing.",
          "Displays board status on the UNO R4 built-in LED matrix.",
        ],
      },
      {
        id: "filter",
        label: "On-Device Drift Filter",
        layer: "Processing",
        tech: "Arduino C++ · Hysteresis Rule",
        summary: "Suppresses GPS speed drift when stopped using a 5-second low-motion IMU + GPS check.",
        details: [
          "Engages stationary state at <= 6.0 km/h with low motion for 5 seconds.",
          "Releases on motion or GPS speed >= 8.0 km/h (rule-based filter, not a trained ML model).",
        ],
      },
      {
        id: "auth",
        label: "Device Auth & Transport",
        layer: "Safety",
        tech: "HTTPS · Hashed Device Tokens",
        summary: "Publishes telemetry over HTTPS using a per-board token stored only as a hash server-side.",
        details: [
          "One-time token display during device enrollment.",
          "Secrets kept strictly in local untracked `cloud_secrets.h`.",
        ],
      },
      {
        id: "server",
        label: "Node.js API & PostgreSQL",
        layer: "Data",
        tech: "Node.js · PostgreSQL",
        summary: "Manages accounts, HTTP-only hashed sessions, enrolled devices, and latest readings.",
        details: [
          "Automatic schema initialization at startup.",
          "Health check endpoint at `/healthz` for cloud hosting.",
        ],
      },
      {
        id: "owner",
        label: "Owner Dashboard",
        layer: "Interface",
        tech: "HTML · CSS · JavaScript",
        summary: "Private live view showing telemetry and exact location for a user's own enrolled board.",
        details: [
          "Ordinary accounts cannot query or command other users' boards.",
          "Visual 3D car background is strictly decoupled from real telemetry.",
        ],
      },
      {
        id: "control",
        label: "Control Room View",
        layer: "Interface",
        tech: "Allowlisted Operator Route",
        summary: "Administrator-approved accounts view active EMERGENCY_ALERT records and locations.",
        details: [
          "Controlled via `CRASH_SENSE_CONTROL_ROOM_USERS` environment allowlist.",
          "Exposes only active alert records across registered boards.",
        ],
      },
    ],
    githubUrl: "https://github.com/Smitp5106/Crash_Sense",
    disclaimer:
      "Hardware prototype for learning and experimentation, not certified vehicle safety equipment or an emergency dispatch service.",
  },
  {
    slug: "smart-agriculture",
    index: "06",
    title: "Smart Agriculture Monitoring System",
    shortTitle: "Smart Agriculture",
    subtitle: "IoT sensor network for soil moisture, temperature, and humidity monitoring",
    status: "Completed",
    featured: false,
    categories: ["IoT & Embedded"],
    year: "2025 - 2026",
    techStack: ["ESP32", "Arduino", "DHT11", "Soil Moisture Sensor", "MQTT", "ThingSpeak"],
    summary:
      "A completed IoT-based agricultural monitoring system built with ESP32 sensor integration, MQTT telemetry messaging, and cloud visualization through ThingSpeak.",
    overview:
      "Built to monitor key crop environment metrics (soil moisture, ambient temperature, and relative humidity) continuously using low-cost microcontroller hardware and lightweight publish-subscribe messaging.",
    problemStatement:
      "Manual field checks make it difficult for small farms to detect dry soil or heat stress early, resulting in inconsistent irrigation and avoidable water usage.",
    motivation:
      "Combining embedded coursework (Basics of Electronics, Digital Electronics, Foundation of Embedded Systems) with practical environmental telemetry.",
    proposedSolution:
      "Read analog soil moisture and DHT11 temperature/humidity sensors from an ESP32 node, publish structured readings over MQTT, and plot time-series trends on ThingSpeak for remote review.",
    features: [
      "Soil moisture level acquisition with microcontroller ADC calibration",
      "Ambient temperature and humidity readings via DHT11",
      "Lightweight MQTT publish-subscribe telemetry pipeline",
      "Cloud chart visualization via ThingSpeak channels",
    ],
    implementationNotes: [
      "Completed hardware and cloud-telemetry build integrating ESP32, DHT11, soil moisture sensor, MQTT, and ThingSpeak dashboards.",
      "Complements embedded systems work alongside the CrashSense Arduino UNO R4 WiFi prototype.",
    ],
    challenges: [
      "Calibrating inexpensive resistive soil sensors against drift and soil salinity.",
      "Designing power-conscious sensor polling intervals for remote field nodes.",
    ],
    learnings: [
      "Comparing MQTT broker workflows against direct HTTPS telemetry used in CrashSense.",
      "Practical trade-offs between sensor accuracy, cost, and connectivity.",
    ],
    architecture: [
      {
        id: "agri-sensors",
        label: "Field Sensors",
        layer: "Input",
        tech: "Soil Moisture · DHT11",
        summary: "Captures ground moisture, ambient temperature, and relative humidity.",
        details: ["Analog moisture readout.", "Digital single-wire DHT11 interface."],
      },
      {
        id: "esp",
        label: "ESP32 Node",
        layer: "Processing",
        tech: "ESP32 · Arduino",
        summary: "Reads sensor values periodically, calibrates raw data, and handles Wi-Fi reconnects.",
        details: ["Structured JSON/field payload formatting."],
      },
      {
        id: "mqtt",
        label: "MQTT Messaging",
        layer: "Data",
        tech: "MQTT Broker",
        summary: "Lightweight publish-subscribe transport suitable for constrained IoT links.",
        details: ["Low bandwidth overhead compared to verbose HTTP headers."],
      },
      {
        id: "thingspeak",
        label: "ThingSpeak Cloud",
        layer: "Interface",
        tech: "ThingSpeak Dashboards",
        summary: "Stores time-series feeds and renders live charts for remote field monitoring.",
        details: ["Supports threshold inspection and export."],
      },
    ],
    disclaimer:
      "Completed IoT build. A public GitHub repository link can be added here once uploaded.",
  },
  {
    slug: "drivemind",
    index: "07",
    title: "DriveMind: Predictive Autonomous Vision",
    shortTitle: "DriveMind",
    subtitle: "Research concept exploring multi-modal perception and sensor fusion for driving",
    status: "Concept",
    featured: false,
    categories: ["Research", "AI/ML"],
    year: "2026",
    techStack: ["Computer Vision", "Sensor Fusion", "LiDAR", "Radar", "Machine Learning"],
    summary:
      "A research-oriented concept studying how camera perception, LiDAR point clouds, and radar signals can be fused for predictive autonomous driving intelligence.",
    overview:
      "DriveMind documents an exploratory research direction focused on combining complementary sensor modalities so autonomous perception systems remain resilient across varying lighting, weather, and occlusion scenarios.",
    problemStatement:
      "Single-modality perception has known failure modes: cameras degrade in glare and heavy rain, while sparse LiDAR lacks semantic texture and radar has lower angular resolution.",
    motivation:
      "Growing interest in computer vision, multi-sensor robotics, and safety-critical ML systems beyond single-image benchmarks.",
    proposedSolution:
      "Explore early, middle, and late sensor-fusion strategies that align visual context from cameras with depth geometry from LiDAR and relative velocity measurements from radar to predict short-horizon scene dynamics.",
    features: [
      "Literature exploration of camera, LiDAR, and radar fusion trade-offs",
      "Conceptual pipeline for synchronized multi-modal perception and trajectory forecasting",
      "Focus on robustness under partial sensor degradation and uncertainty",
    ],
    implementationNotes: [
      "Concept-stage research note only; no implemented autonomous driving code or claimed benchmark results.",
    ],
    challenges: [
      "Cross-sensor calibration, time synchronization, and computational latency budgets.",
      "Evaluating perception reliability under rare edge-case driving conditions.",
    ],
    learnings: [
      "Framed future experiments around public driving datasets and lightweight simulation before scaling models.",
    ],
    architecture: [
      {
        id: "modalities",
        label: "Multi-Modal Inputs",
        layer: "Input",
        tech: "Camera · LiDAR · Radar",
        summary: "Complementary streams providing texture, 3D geometry, and velocity.",
        details: ["RGB frames for semantics.", "LiDAR depth and radar Doppler cues."],
      },
      {
        id: "fusion",
        label: "Sensor Fusion Layer",
        layer: "Processing",
        tech: "Spatial-Temporal Alignment",
        summary: "Projects heterogeneous sensor signals into a shared driving coordinate frame.",
        details: ["Compares feature-level vs decision-level fusion."],
      },
      {
        id: "predict",
        label: "Predictive Reasoning",
        layer: "Intelligence",
        tech: "Computer Vision · ML",
        summary: "Estimates nearby actor trajectories and uncertainty over short horizons.",
        details: ["Conceptual research stage."],
      },
    ],
    disclaimer:
      "Research concept only. Clearly separated from implemented software and hardware repositories.",
  },
];

export const SMALL_PROJECTS: SmallProjectItem[] = [
  {
    title: "Simple Calculator",
    category: "Web Development",
    status: "Completed",
    description: "Clean arithmetic calculator web app built with semantic HTML, CSS, and vanilla JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Smitp5106/Simple-Calculator",
  },
  {
    title: "CampusHub",
    category: "Web Development",
    status: "Concept",
    description: "Student-oriented campus community and event platform design with authentication and discussion boards.",
    stack: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Address Book Management System",
    category: "Software Engineering",
    status: "Completed",
    description: "Console/software exercise managing contact records with structured lookup and editing flows.",
    stack: ["C", "C++"],
  },
  {
    title: "To-Do List Application",
    category: "Web Development",
    status: "Completed",
    description: "Lightweight task manager focusing on DOM state updates and clean interaction patterns.",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Student Grading System",
    category: "Software Engineering",
    status: "Completed",
    description: "Coursework project computing student grades and records using structured programming fundamentals.",
    stack: ["C", "C++", "Java"],
  },
  {
    title: "Foodies Restaurant Menu",
    category: "Web Development",
    status: "Completed",
    description: "Responsive restaurant menu interface built while practicing frontend layout and typography.",
    stack: ["HTML", "CSS", "JavaScript"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "01 — Programming Languages",
    summary: "Core languages used across coursework, algorithms, web development, and embedded systems.",
    items: [
      { name: "C" },
      { name: "C++" },
      { name: "Python" },
      { name: "Java" },
      { name: "JavaScript" },
      { name: "HTML" },
      { name: "CSS" },
    ],
  },
  {
    category: "02 — AI / Machine Learning",
    summary: "Applied machine learning, computer vision, speech recognition, LLMs, and agentic workflows.",
    items: [
      { name: "Machine Learning" },
      { name: "Deep Learning" },
      { name: "NumPy" },
      { name: "Pandas" },
      { name: "Scikit-learn" },
      { name: "OpenCV" },
      { name: "Whisper" },
      { name: "LLMs" },
      { name: "LangGraph" },
      { name: "Computer Vision" },
      { name: "Model Evaluation" },
      { name: "Hyperparameter Tuning" },
    ],
  },
  {
    category: "03 — Backend & Systems",
    summary: "REST APIs, authentication, messaging protocols, and agent orchestration services.",
    items: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "FastAPI" },
      { name: "REST APIs" },
      { name: "JWT Authentication" },
      { name: "MQTT" },
      { name: "PubSubClient" },
      { name: "Mosquitto" },
      { name: "LangGraph Agents" },
    ],
  },
  {
    category: "04 — Frontend & Development",
    summary: "Responsive web and mobile interfaces built with modern React ecosystems and motion.",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "React Native" },
      { name: "Tailwind CSS" },
      { name: "shadcn/ui" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "Framer Motion" },
    ],
  },
  {
    category: "05 — Databases & Storage",
    summary: "Relational, document, vector, and offline client-side persistence.",
    items: [
      { name: "MongoDB" },
      { name: "PostgreSQL" },
      { name: "pgvector" },
      { name: "IndexedDB" },
      { name: "LocalStorage" },
    ],
  },
  {
    category: "06 — IoT & Embedded Systems",
    summary: "Microcontrollers, motion/environmental/GPS sensors, actuators, and cloud telemetry.",
    items: [
      { name: "ESP32" },
      { name: "ESP8266" },
      { name: "Arduino" },
      { name: "Arduino R4" },
      { name: "MPU6050" },
      { name: "DHT11" },
      { name: "Soil Moisture Sensor" },
      { name: "TDS Sensor" },
      { name: "SG90 Servo" },
      { name: "NEO-6M GPS" },
      { name: "ThingSpeak" },
    ],
  },
  {
    category: "07 — Tools & Platforms",
    summary: "Version control, development environments, API testing, deployment, and operating systems.",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Postman" },
      { name: "Figma" },
      { name: "Arduino IDE" },
      { name: "Vercel" },
      { name: "Linux" },
      { name: "Windows" },
      { name: "Google Colab" },
    ],
  },
  {
    category: "08 — Data Science & Python",
    summary: "Geospatial tooling, image processing, data cleaning, and exploratory visualization.",
    items: [
      { name: "Matplotlib" },
      { name: "NumPy" },
      { name: "Pandas" },
      { name: "OpenCV" },
      { name: "PyProj" },
      { name: "Contextily" },
      { name: "Data Cleaning" },
      { name: "Data Visualization" },
    ],
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: "grid-restoration",
    title: "Physics-Informed Belief-State RL for Active Distribution Grid Restoration",
    status: "Active Research",
    domain: "Scientific ML · Graph Neural Networks · Safe RL",
    summary:
      "Combining dual-head GATv2 state estimation with Kirchhoff's Current Law penalties, Gaussian NLL + MC Dropout uncertainty decomposition, fault localization, and a safety-filtered Graph-PPO controller under partial observability.",
    highlights: [
      "Formulates restoration under up to 80% missing SCADA/PMU telemetry on IEEE-33 and IEEE-69 OpenDSS feeders.",
      "Separates aleatoric measurement noise from epistemic model uncertainty inside a 14D Markovian Belief Graph.",
      "Hard safety filter verifies radiality, thermal ampacity, and ANSI C84.1 [0.95, 1.05] pu bounds prior to switching.",
    ],
    methods: ["PI-GNN", "GATv2", "MC Dropout", "Graph-PPO", "OpenDSS"],
    githubUrl: "https://github.com/Smitp5106/uncertain-grid-restoration",
    relatedSlug: "uncertain-grid-restoration",
  },
  {
    id: "multilingual-voice-agents",
    title: "Human-in-the-Loop Multilingual Voice Pipelines for Low-Friction Bookkeeping",
    status: "Applied Exploration",
    domain: "Speech Recognition · LLM Extraction · HCI",
    summary:
      "Investigating reliable extraction from short code-switched Gujarati, Hindi, and English speech commands where silent errors carry real financial cost for small merchants.",
    highlights: [
      "Pairs speech-to-text transcripts with LangGraph extraction and confidence-aware user review.",
      "Explores offline-first mobile workflows resilient to intermittent retail connectivity.",
    ],
    methods: ["Whisper", "LangGraph", "Structured Extraction", "Offline-First UX"],
    githubUrl: "https://github.com/Smitp5106/Khaata",
    relatedSlug: "khaata",
  },
  {
    id: "drivemind-fusion",
    title: "DriveMind: Predictive Multi-Sensor Perception",
    status: "Research Concept",
    domain: "Computer Vision · Sensor Fusion · Autonomy",
    summary:
      "Early-stage conceptual study comparing camera, LiDAR, and radar fusion strategies for predictive scene understanding under weather and occlusion challenges.",
    highlights: [
      "No trained models or benchmark claims yet; documented cleanly as a future exploration area.",
      "Focuses on synchronizing visual semantics with depth and relative velocity signals.",
    ],
    methods: ["Computer Vision", "LiDAR", "Radar", "Trajectory Prediction"],
    relatedSlug: "drivemind",
  },
];

export const RESEARCH_INTEREST_TOPICS = [
  "Machine Learning",
  "Deep Learning",
  "Physics-Informed ML",
  "Graph Neural Networks",
  "Safe Reinforcement Learning",
  "Large Language Models",
  "Intelligent Agents",
  "Computer Vision",
  "Edge AI & IoT",
] as const;

// Verified directly from official CHARUSAT Statement of Grades (Semesters 1 - 4).
// Private identifiers (APAAR ID, Grade Card No., full Student ID) are intentionally omitted.
export const SEMESTERS: SemesterRecord[] = [
  {
    semester: 4,
    term: "April 2026",
    creditsEarned: 28,
    creditsTotal: 28,
    sgpa: "7.04",
    cgpa: "7.14",
    backlogs: 0,
    courses: [
      { code: "ITUE202", name: "Ethical Hacking", credits: "2", grade: "A+" },
      { code: "CEUC201", name: "Fundamentals of Software Engineering", credits: "4", grade: "A" },
      { code: "CSUE204", name: "Foundation of Embedded System", credits: "5", grade: "A" },
      { code: "CSUP201", name: "Software Group Project", credits: "2", grade: "A" },
      { code: "HSUV202", name: "Human Values and Ethics", credits: "2", grade: "A" },
      { code: "ITUC202", name: "Fundamentals of Database Management Systems", credits: "5", grade: "B" },
      { code: "ITUE204", name: "Design and Analysis of Algorithms", credits: "5", grade: "B" },
      { code: "CEUC202", name: "Computer Organization and Architecture", credits: "3", grade: "C" },
    ],
  },
  {
    semester: 3,
    term: "October 2025",
    creditsEarned: 24,
    creditsTotal: 24,
    sgpa: "7.00",
    cgpa: "7.18",
    backlogs: 0,
    courses: [
      { code: "CSUE201", name: "Python for Data Science", credits: "2", grade: "A" },
      { code: "MSUD203", name: "Discrete Mathematics", credits: "3", grade: "A" },
      { code: "CEUE203", name: "Object Oriented Programming", credits: "3", grade: "B+" },
      { code: "CSUC201", name: "Fundamentals of Data Structure and Algorithms", credits: "4", grade: "B+" },
      { code: "ITUE203", name: "Web Development Frameworks", credits: "5", grade: "B+" },
      { code: "HSUV201", name: "Creativity, Problem Solving and Innovation", credits: "2", grade: "B+" },
      { code: "ITUC201", name: "Fundamentals of Computer Networks", credits: "5", grade: "B" },
    ],
  },
  {
    semester: 2,
    term: "May 2025",
    creditsEarned: 22,
    creditsTotal: 22,
    sgpa: "7.05",
    cgpa: "7.29",
    backlogs: 0,
    extraNote: "Extra Credit: 2",
    courses: [
      { code: "CLUV101", name: "Environmental Sciences", credits: "2", grade: "A" },
      { code: "HSUS102", name: "Photography", credits: "2", grade: "A" },
      { code: "MEUD101", name: "Elements of Engineering", credits: "4", grade: "A" },
      { code: "PSUD102", name: "Engineering Physics-II", credits: "2", grade: "A" },
      { code: "CSUC101", name: "Digital Electronics", credits: "3", grade: "B+" },
      { code: "CEUC102", name: "Programming with C++", credits: "5", grade: "B" },
      { code: "MSUD102", name: "Engineering Mathematics-II", credits: "4", grade: "B" },
      { code: "CUUV102", name: "Physical Education and Sports", credits: "2", grade: "EE" },
    ],
  },
  {
    semester: 1,
    term: "December 2024",
    creditsEarned: 19,
    creditsTotal: 19,
    sgpa: "7.58",
    cgpa: "7.58",
    backlogs: 0,
    courses: [
      { code: "CEUC101", name: "Computer Concept and Programming", credits: "5", grade: "A" },
      { code: "EEUD101", name: "Basics of Electronics and Electrical Engineering", credits: "4", grade: "A" },
      { code: "PSUD101", name: "Engineering Physics-I", credits: "2", grade: "A" },
      { code: "HSUA101", name: "Communicative English", credits: "2", grade: "B+" },
      { code: "ITUS101", name: "ICT Workshop", credits: "2", grade: "B+" },
      { code: "MSUD101", name: "Engineering Mathematics-I", credits: "4", grade: "B+" },
      { code: "FTUC101", name: "Foundation Course on Mathematics and Physics", credits: "Audit", grade: "A+" },
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: "Dec 2026",
    title: "Khaata Voice-First Bookkeeping Ecosystem",
    organization: "Personal Product Build",
    category: "Project",
    description: "Rebuilt the offline-first multilingual Expo / React Native mobile app with voice studio, review gate, and WhatsApp reminder drafts.",
    href: "/projects/khaata",
  },
  {
    period: "Nov 2026",
    title: "CrashSense Hardware-to-Cloud Prototype",
    organization: "Embedded & Full-Stack Build",
    category: "Hardware",
    description: "Wired MPU6500 + NEO-6M GPS to Arduino UNO R4 WiFi, added stationary drift filtering, and shipped a PostgreSQL telemetry dashboard.",
    href: "/projects/crash-sense",
  },
  {
    period: "Oct 2026",
    title: "Uncertain Grid Restoration Framework",
    organization: "Independent Research Project",
    category: "Research",
    description: "Built a PyTorch Geometric PI-GNN, Bayesian uncertainty module, and safety-filtered Graph-PPO restoration framework on OpenDSS benchmarks.",
    href: "/projects/uncertain-grid-restoration",
  },
  {
    period: "Jul - Aug 2026",
    title: "Cikitsa Collaborative HealthTech Platform",
    organization: "Team Project (github.com/harshilpatel05/cikitsa)",
    category: "Project",
    description: "Contributed Doctor, Patient, and Clinic SolidJS frontend modules, consultation detail lightbox, dynamic metrics, UX audit, and LotusLoader entry animation.",
    href: "/projects/cikitsa",
  },
  {
    period: "May - Jul 2026",
    title: "VeriX AI Deployed Prototype",
    organization: "Full-Stack ML Project",
    category: "Project",
    description: "Shipped Next.js + Express + MongoDB misinformation detection app with OCR, TF-IDF classification, and Vercel deployment.",
    href: "/projects/verix-ai",
  },
  {
    period: "Apr 2026",
    title: "Completed Semester 4 (B.Tech CSE)",
    organization: "DEPSTAR, CHARUSAT",
    category: "Academic",
    description: "Earned 28/28 credits (93 cumulative credits, 7.14 CGPA, 0 backlogs) with A+ in Ethical Hacking and A in Embedded Systems and Software Engineering.",
    href: "/education",
  },
  {
    period: "Dec 2024",
    title: "Started B.Tech Computer Science & Engineering",
    organization: "DEPSTAR, CHARUSAT",
    category: "Academic",
    description: "Completed Semester 1 with 7.58 SGPA and A in Computer Concept and Programming (O in practical CCE).",
    href: "/education",
  },
];

// Snapshot fallback fetched directly from GitHub API on 2026-12-31
export const GITHUB_SNAPSHOT_REPOS: GitHubRepoSummary[] = [
  {
    name: "Khaata",
    description:
      "Offline-first, multilingual, voice-driven AI bookkeeping platform for small businesses using Speech Recognition, LLMs, and LangGraph.",
    html_url: "https://github.com/Smitp5106/Khaata",
    homepage: null,
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-12-31T14:15:14Z",
    created_at: "2026-12-24T13:15:48Z",
  },
  {
    name: "Crash_Sense",
    description:
      "Arduino UNO R4 WiFi accident-monitoring prototype reading MPU6500 (I2C) and NEO-6M GPS (Serial1) with a Node.js + PostgreSQL dashboard.",
    html_url: "https://github.com/Smitp5106/Crash_Sense",
    homepage: null,
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-11-06T06:15:58Z",
    created_at: "2026-11-05T16:12:35Z",
  },
  {
    name: "uncertain-grid-restoration",
    description:
      "A Physics-Informed, Belief-State Reinforcement Learning Framework for Active Distribution Network Restoration under Severe Partial Observability.",
    html_url: "https://github.com/Smitp5106/uncertain-grid-restoration",
    homepage: null,
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-10-08T18:16:36Z",
    created_at: "2026-10-08T14:18:31Z",
  },
  {
    name: "VeriXAI",
    description:
      "AI-powered fake news and social media misinformation detection platform built using Machine Learning and NLP.",
    html_url: "https://github.com/Smitp5106/VeriXAI",
    homepage: null,
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-07-21T15:08:08Z",
    created_at: "2026-07-08T15:56:07Z",
  },
  {
    name: "VeriX-AI",
    description:
      "AI-powered fake news and social media misinformation detection platform with deployed Vercel frontend.",
    html_url: "https://github.com/Smitp5106/VeriX-AI",
    homepage: "https://veri-x-ai-q5sj.vercel.app/",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-07-08T16:48:06Z",
    created_at: "2026-05-22T17:32:32Z",
  },
  {
    name: "Simple-Calculator",
    description: "A simple calculator application built using HTML, CSS, and JavaScript.",
    html_url: "https://github.com/Smitp5106/Simple-Calculator",
    homepage: null,
    language: "HTML",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-06-05T09:59:33Z",
    created_at: "2026-06-05T09:54:23Z",
  },
];

export const EDITABLE_EXPERIENCE_SLOTS = [
  {
    title: "Internships & Industry Experience",
    note: "Seeking AI/ML, data science, or software engineering internships. Add verified roles in src/data/portfolio.ts.",
  },
  {
    title: "Hackathons, Workshops & Leadership",
    note: "Editable section ready for verified hackathon participations, campus roles, and technical workshops.",
  },
  {
    title: "Certifications & Publications",
    note: "Add verified certificate links, DOI links, or preprints directly as they are completed.",
  },
] as const;

export const NAV_ITEMS = [
  { label: "Work", href: "/projects" },
  { label: "Experiments", href: "/experiments" },
  { label: "About", href: "/about" },
  { label: "Research", href: "/research" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
] as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
