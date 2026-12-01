// Single source of truth for site content, taken from the Tech and
// Consulting résumés in /public. Update this file when the résumé changes.

export interface ResumeFile {
  label: string;
  href: string;
}

export interface Education {
  degree: string;
  school: string;
  date: string;
  note?: string;
}

export interface Capability {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
}

export interface Project {
  title: string;
  category: string;
  description: string;
  recognition?: string;
  recognitionHref?: string;
  tools: string[];
  image: string;
  link: string;
  linkLabel: string;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Research {
  title: string;
  status: string;
  year: string;
  summary: string;
  authors?: string;
  links: ExternalLink[];
}

export interface Leadership {
  role: string;
  organization: string;
  summary: string;
  link: string;
}

export const profile = {
  name: "Sahil Kharel",
  email: "sk5946@columbia.edu",
  location: "New York, NY",
  github: "https://github.com/sahilkharel7",
  linkedin: "https://www.linkedin.com/in/sahil-kharel-3b05ba28a/",
};

export const resumes: ResumeFile[] = [
  { label: "Tech & AI résumé", href: "/Sahil_Kharel_Resume_Tech.pdf" },
  { label: "Consulting résumé", href: "/Sahil_Kharel_Resume_Consulting.pdf" },
];

export const heroRoles = ["AI Engineering", "Data Science"] as const;

export const about = {
  lead: "Economics and Data Science junior at Columbia University.",
  body: "I build and deploy LLM agents, data pipelines, machine learning models, and full-stack applications, and I apply quantitative analysis to real business and policy questions.",
};

export const education: Education[] = [
  {
    degree: "B.A., Economics and Data Science",
    school: "Columbia University",
    date: "Expected May 2028",
  },
  {
    degree: "A.A., Computer Science & Business",
    school: "Montgomery College",
    date: "May 2026",
    note: "GPA 4.0",
  },
];

export const capabilities: Capability[] = [
  {
    title: "AI Engineering",
    subtitle: "Agents, pipelines, and products",
    description:
      "Designing and building LLM agents, retrieval systems, and machine learning models, then deploying them as full-stack products and internal tools.",
    tags: [
      "Generative AI",
      "Agentic AI",
      "LLM Fine-Tuning",
      "RAG",
      "Vector Databases",
      "NLP",
      "Computer Vision",
      "Python",
      "TypeScript",
      "Next.js",
    ],
  },
  {
    title: "Data & Strategy",
    subtitle: "Analytics, process, and research",
    description:
      "Turning data into decisions: mapping business processes, building Power BI and DAX analytics, and measuring impact with regression and difference-in-differences.",
    tags: [
      "Process Mapping",
      "Stakeholder Interviews",
      "Workflow Automation",
      "Power BI & DAX",
      "Tableau",
      "Excel",
      "Power Automate",
      "Copilot Studio",
      "SQL",
      "R",
      "Financial Modeling",
      "Difference-in-Differences",
    ],
  },
];

export const experience: Experience[] = [
  {
    role: "Business Process Optimization Specialist",
    company: "FOODMatch",
    location: "New York, NY",
    period: "Jun 2026 – Present",
    points: [
      "Sole developer of a Microsoft Teams app that turns plain-language requests into DAX queries against the company CRM in Power BI and plans multi-stop sales routes for Google Maps, projected to save about $150,000 a year in fuel.",
      "Shipped AI agents for CRM lookup, task management, and document creation, plus a knowledge bot covering 1,000+ products.",
      "Mapped business processes through stakeholder interviews and presented recommendations to the Business Leadership Team, earning an internship extension and a promotion.",
      "Ran a five-week AI enablement program with department leads that drove a 217% increase in Microsoft Copilot usage.",
    ],
  },
  {
    role: "AI Engineer Intern",
    company: "NeuralSense AIML",
    location: "Germantown, MD",
    period: "Dec 2025 – May 2026",
    points: [
      "Built a production multi-LLM species knowledge pipeline that gathers evidence from USDA, iNaturalist, and academic PDFs, extracts plant traits, care requirements, habitat data, and pollinator interactions into standardized JSON, and cross-validates results across models.",
      "Designed the data architecture for plant traits, ecological attributes, and habitat metadata with built-in validation and traceability, plus a full-stack web app with automated updates and reproducible data generation.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Sriyantra AI",
    location: "Minneapolis, MN",
    period: "May 2025 – Aug 2025",
    points: [
      "Processed EEG and brain-computer-interface time-series data, building pipelines to identify cognitive-state patterns.",
      "Fine-tuned local LLMs for task-specific deployment and built web and mobile apps that surface AI-driven insights.",
    ],
  },
  {
    role: "Peer Tutor, Economics & Accounting",
    company: "Montgomery College",
    location: "Rockville, MD",
    period: "Sep 2024 – May 2026",
    points: [
      "Tutored students one-on-one and in groups on economics, accounting, and quantitative methods, turning complex concepts into practical explanations and custom study plans.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "StudySync",
    category: "AI-powered learning platform",
    recognition: "Hackathon Winner · Raptor Tank First Runner-Up",
    recognitionHref: "https://www.montgomerycollege.edu/events/raptor-tank/index.html",
    description:
      "Real-time lecture transcription, conversational tutoring, quizzes, and learning analytics in one platform, with a low-latency voice-to-voice tutor. Pitched against 30+ student teams.",
    tools: ["Next.js", "TypeScript", "MongoDB", "WebSockets", "Google OAuth", "Vercel"],
    image: "/images/studysync.png",
    link: "https://study-sync.app/",
    linkLabel: "Visit study-sync.app",
  },
  {
    title: "404: Driver Not Found",
    category: "BCI-enabled autonomous driving",
    description:
      "A computer-vision lane-assist system using segmentation, ROI tracking, and line fitting, with IMU data from BCI hardware mapped to lane-change commands for hands-free steering in BeamNG.tech.",
    tools: ["Python", "Computer Vision", "BCI Hardware", "IMU Data", "BeamNG.tech"],
    image: "/images/bci-driving.png",
    link: "https://github.com/sahilkharel7/technica",
    linkLabel: "View on GitHub",
  },
  {
    title: "QLess",
    category: "Mobile self-checkout",
    description:
      "Shoppers scan barcodes with their phone camera, pay through Stripe, and leave the store with a verified QR code. Built at NexHacks.",
    tools: ["React Native", "Expo", "Node.js", "MongoDB", "Stripe"],
    image: "/images/qless.png",
    link: "https://devpost.com/software/qless-qx90co",
    linkLabel: "View on Devpost",
  },
];

export const research: Research[] = [
  {
    title:
      "Medicaid Expansion and the Health Impact of COVID-19 on Low-Income Young Adults",
    status: "Manuscript submitted",
    year: "2026",
    summary:
      "Co-authored study using 2018–2022 BRFSS data and difference-in-differences and triple-difference models to test whether Medicaid expansion reduced COVID-19 health effects among low-income young adults.",
    // Author order as listed in the SEA 2025 program, session 2.B.45
    authors: "Dulal, R., Ghimire, U. & Kharel, S.",
    links: [
      {
        label: "Read the manuscript",
        href: "https://docs.google.com/document/d/19kxJedzjqogKCzXKzLTTU4KY1zP_kE6O_LI8xv9lHho/edit?usp=sharing",
      },
      {
        label: "SEA 2025 conference program",
        // #page opens the 276-page PDF where this paper and its authors are listed
        href: "https://southerneconomic.org/wp-content/uploads/2025/12/2025-SEA-Program.pdf#page=120",
      },
    ],
  },
  {
    title: "Socio-Economic Impact of Dengue in South Asia",
    status: "Working paper",
    year: "2025",
    summary:
      "Uses gradient-boosting, random-forest, and MaxEnt models to predict dengue distribution, and gamma and Weibull distributions to estimate the spatially structured socioeconomic burden in Nepal. The links point to the published 1-km dengue vector niche model behind the study.",
    authors: "Mainali, R. & Kharel, S.",
    // Links are the published niche model behind this paper, not the paper itself
    links: [
      {
        label: "Niche model on Zenodo",
        href: "https://zenodo.org/records/18829517",
      },
      {
        label: "Model code on GitHub",
        href: "https://github.com/sahilkharel7/dengue-vector-niche-model",
      },
    ],
  },
];

export const leadership: Leadership[] = [
  {
    role: "Founder & Organizer",
    organization: "Google Developer Group, Montgomery College",
    summary:
      "Launched the first chapter on campus, led technical workshops and events, and was invited to Google I/O on a fully funded trip from Google.",
    link: "https://gdg.community.dev/gdg-on-campus-montgomery-college-rockville-united-states/",
  },
  {
    role: "Co-organizer",
    organization: "Raptor Hacks 2026",
    summary:
      "Helped run a hackathon of about 100 participants and led outreach to judges and speakers from academia, industry, and government.",
    link: "https://www.raptorhacks.com/",
  },
];

export const honors = [
  "Presidential Academic Excellence Award",
  "Dr. Harry Harden Jr. Academic Excellence Award",
  "Renaissance Scholar",
  "STEM Scholar",
  "Phi Theta Kappa",
  "MC Foundation Scholarship",
  "MC LEADS",
];
