import {
  PROJECTS,
  RESEARCH_ITEMS,
  SEMESTERS,
  SITE_PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

export interface AssistantReply {
  answer: string;
  links?: { label: string; href: string }[];
}

export const SUGGESTED_PROMPTS = [
  "What is Khaata?",
  "Tell me about his AI/ML research",
  "What is his CGPA and coursework?",
  "Which projects have live demos or repos?",
  "How can I reach Smit?",
] as const;

// Grounded deterministic responder using strictly verified portfolio data.
// Never invents experience, metrics, awards, or unverified claims.
export function answerPortfolioQuestion(input: string): AssistantReply {
  const q = input.trim().toLowerCase();

  if (!q) {
    return {
      answer:
        "Ask about Smit's projects (Khaata, Uncertain Grid Restoration, VeriX AI, CrashSense), academic record at CHARUSAT, technical skills, research focus, or GitHub repositories.",
    };
  }

  if (q.includes("khaata") || q.includes("bookkeeping") || q.includes("voice") || q.includes("udhaar")) {
    const p = PROJECTS.find((item) => item.slug === "khaata");
    return {
      answer: p
        ? `${p.title} (${p.status}). ${p.summary} Stack: ${p.techStack.join(", ")}. Note: the Expo / React Native mobile interface is built, while the FastAPI, LangGraph, and PostgreSQL backend modules are under active development.`
        : "Khaata is Smit's flagship voice-first bookkeeping project.",
      links: [
        { label: "Read Khaata case study", href: "/projects/khaata" },
        { label: "View GitHub repo", href: "https://github.com/Smitp5106/Khaata" },
      ],
    };
  }

  if (
    q.includes("grid") ||
    q.includes("restoration") ||
    q.includes("research") ||
    q.includes("gnn") ||
    q.includes("rl") ||
    q.includes("ppo") ||
    q.includes("physics")
  ) {
    const r = RESEARCH_ITEMS[0];
    return {
      answer: `Smit's primary research repository is Uncertain Grid Restoration (${r.status}). ${r.summary} Key methods: ${r.methods.join(", ")}. He also explores multilingual voice-first pipelines (Khaata) and documents DriveMind as a conceptual multi-sensor perception study.`,
      links: [
        { label: "Read Research page", href: "/research" },
        { label: "Grid Restoration case study", href: "/projects/uncertain-grid-restoration" },
      ],
    };
  }

  if (q.includes("cikitsa") || q.includes("health") || q.includes("clinic") || q.includes("doctor") || q.includes("patient") || q.includes("solidjs") || q.includes("fhir")) {
    const p = PROJECTS.find((item) => item.slug === "cikitsa");
    return {
      answer: p
        ? `${p.title} (${p.status}). ${p.summary} Smit contributed across the SolidJS Doctor, Patient, and Clinic portals (dashboard metrics, consultation detail lightbox, modular patient stepper UI, LotusLoader animation, and UX/code audit) in the collaborative repository github.com/harshilpatel05/cikitsa.`
        : "Cikitsa is a collaborative health records platform Smit contributed to.",
      links: [
        { label: "Read Cikitsa case study", href: "/projects/cikitsa" },
        { label: "Team repository", href: "https://github.com/harshilpatel05/cikitsa" },
      ],
    };
  }

  if (q.includes("verix") || q.includes("fake news") || q.includes("misinformation") || q.includes("ocr")) {
    const p = PROJECTS.find((item) => item.slug === "verix-ai");
    return {
      answer: p
        ? `${p.title} (${p.status}). ${p.summary} Built with ${p.techStack.join(", ")}. It is deployed live on Vercel.`
        : "VeriX AI is a misinformation detection platform.",
      links: [
        { label: "Read VeriX AI case study", href: "/projects/verix-ai" },
        { label: "Open live demo", href: "https://veri-x-ai-q5sj.vercel.app/" },
      ],
    };
  }

  if (q.includes("crash") || q.includes("arduino") || q.includes("iot") || q.includes("gps") || q.includes("hardware") || q.includes("agri")) {
    const p = PROJECTS.find((item) => item.slug === "crash-sense");
    return {
      answer: p
        ? `${p.title} (${p.status}). ${p.summary} Stack: ${p.techStack.join(", ")}. He has also completed the Smart Agriculture Monitoring System (ESP32, DHT11, soil moisture sensor, MQTT, ThingSpeak).`
        : "CrashSense is an Arduino UNO R4 WiFi accident monitoring prototype.",
      links: [
        { label: "Read CrashSense case study", href: "/projects/crash-sense" },
        { label: "View IoT repo", href: "https://github.com/Smitp5106/Crash_Sense" },
      ],
    };
  }

  if (q.includes("drivemind") || q.includes("autonomous") || q.includes("lidar")) {
    return {
      answer:
        "DriveMind is strictly a research concept (not yet implemented) exploring multi-sensor fusion across camera, LiDAR, and radar data for predictive autonomous driving.",
      links: [{ label: "View DriveMind concept", href: "/projects/drivemind" }],
    };
  }

  if (
    q.includes("cgpa") ||
    q.includes("sgpa") ||
    q.includes("grade") ||
    q.includes("education") ||
    q.includes("charusat") ||
    q.includes("depstar") ||
    q.includes("university") ||
    q.includes("college") ||
    q.includes("course") ||
    q.includes("degree")
  ) {
    const semLine = SEMESTERS.map((s) => `Sem ${s.semester}: ${s.sgpa}`).join(", ");
    return {
      answer: `Smit is pursuing a ${SITE_PROFILE.degree} at ${SITE_PROFILE.university} (${SITE_PROFILE.cohort}). Across Semesters 1 to 4 he has earned 93 / 93 credits with ${SITE_PROFILE.backlogs} backlogs and a cumulative CGPA of ${SITE_PROFILE.cgpa} (${semLine}). Highlights include A+ in Ethical Hacking and A in Software Engineering, Embedded Systems, Python for Data Science, and Discrete Mathematics.`,
      links: [{ label: "View full academic transcript summary", href: "/education" }],
    };
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("language") || q.includes("tech") || q.includes("python")) {
    const summary = SKILL_GROUPS.map(
      (g) => `${g.category}: ${g.items.slice(0, 4).map((i) => i.name).join(", ")}`
    ).join(" | ");
    return {
      answer: `Verified skill areas (without fabricated percentage bars): ${summary}.`,
      links: [{ label: "Explore all skills", href: "/skills" }],
    };
  }

  if (q.includes("live") || q.includes("demo") || q.includes("github") || q.includes("repo") || q.includes("project")) {
    return {
      answer:
        "Smit's featured repositories on github.com/Smitp5106 are Khaata (Active Development), Uncertain Grid Restoration (Research Framework), CrashSense (Completed prototype), and VeriX AI (Live prototype on Vercel). He also contributed to the collaborative Cikitsa HealthTech platform (github.com/harshilpatel05/cikitsa), completed Smart Agriculture Monitoring (ESP32/MQTT/ThingSpeak), and lists DriveMind clearly as a research concept.",
      links: [
        { label: "Browse all projects", href: "/projects" },
        { label: "GitHub profile", href: SITE_PROFILE.githubUrl },
      ],
    };
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("intern") ||
    q.includes("reach") ||
    q.includes("linkedin") ||
    q.includes("resume")
  ) {
    return {
      answer: `${SITE_PROFILE.availability}. You can reach out through the validated contact form on the Contact page or view his public work directly on GitHub (${SITE_PROFILE.githubUrl}). Note: direct email, LinkedIn, and resume PDF slots are editable placeholders in src/data/portfolio.ts until Smit adds them.`,
      links: [
        { label: "Open Contact page", href: "/contact" },
        { label: "GitHub profile", href: SITE_PROFILE.githubUrl },
      ],
    };
  }

  if (q.includes("about") || q.includes("who") || q.includes("interest") || q.includes("hobby") || q.includes("garba") || q.includes("swim")) {
    return {
      answer: `${SITE_PROFILE.aboutLead} Beyond software and research, his personal interests include music, Garba and dancing, swimming, photography, and exploring emerging technologies.`,
      links: [{ label: "Read About page", href: "/about" }],
    };
  }

  return {
    answer:
      "I only answer using verified information from this portfolio and Smit's public GitHub profile (no invented experience or metrics). Try asking about Khaata, Uncertain Grid Restoration, VeriX AI, CrashSense, his CHARUSAT coursework (CGPA 7.14), or technical skills.",
    links: [
      { label: "Explore projects", href: "/projects" },
      { label: "View education", href: "/education" },
    ],
  };
}
