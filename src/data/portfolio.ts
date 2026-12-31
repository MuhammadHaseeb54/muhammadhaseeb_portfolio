export interface ProjectCaseStudy {
  problem: string;
  architecture: string[];
  decisions: string[];
  impactStats: {
    label: string;
    value: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: string[];
  tags: string[];
  accent: string;
  accentSecondary: string;
  layout:
    | 'wide-left'
    | 'compact-right'
    | 'full-offset'
    | 'wide-center'
    | 'compact-left'
    | 'wide-right';
  mockupType: 'resume' | 'sales' | 'rag' | 'erp' | 'paper' | 'sentiment';
  screenshotPath?: string;
  metric: string;
  liveUrl?: string;
  githubUrl: string;
  caseStudy: ProjectCaseStudy;
}

export interface ServiceItem {
  id: string;
  title: string;
  subLeft: string[];
  subRight: string[];
  cards: {
    label: string;
    tag: string;
    metric: string;
    accent: string;
    position: 'top-left' | 'bottom-left' | 'mid-right' | 'bottom-center';
  }[];
}

export interface AwardItem {
  org: string;
  title: string;
  category: string;
  highlight: string;
  gradient: string;
}

export interface TimelineColumn {
  period: string;
  items: {
    role: string;
    org: string;
  }[];
}

export interface ImpactHighlightItem {
  quote: string;
  metricBadge: string;
  context: string;
  organization: string;
  year: string;
  initials: string;
  side: 'left' | 'right';
}

export interface ProcessPillar {
  step: string;
  name: string;
  headline: string;
  subtitle: string;
  features: string[];
}

export interface PricingTier {
  name: string;
  subtitle: string;
  price: string;
  cadence: string;
  features: string[];
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export interface KnowledgeChunk {
  id: string;
  source: string;
  keywords: string[];
  content: string;
}

export const PROFILE = {
  brand: 'HASEEB',
  brandSuffix: '.AI',
  fullName: 'Muhammad Haseeb',
  role: 'AI / ML ENGINEER & FULL-STACK DEVELOPER',
  location: 'LAHORE, PK',
  email: 'muhammadhaseebedu4@gmail.com',
  github: 'https://github.com/MuhammadHaseeb54',
  linkedin: 'https://www.linkedin.com/in/muhammad-haseeb-9b8364326/',
  cvUrl: '/Muhammad_Haseeb_AI_ML_Resume.pdf',
  portrait: '/images/Profile_pic.png',
  heroBio:
    'I build production-grade RAG systems, LLM agents, and fast full-stack AI interfaces that turn complex models into measurable business impact.',
  aboutBio:
    'I specialize in Production AI, RAG pipelines, and Full-Stack engineering, bringing algorithmic rigor and clean product architecture to every build with Python, FastAPI, LangChain, FAISS, and Next.js.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-llms',
    title: 'AI & LLMS',
    subLeft: ['LLM Agents & Workflows', 'Prompt Engineering'],
    subRight: ['OpenAI & HuggingFace', 'Evaluation Suites'],
    cards: [
      {
        label: 'AI Sales Agent',
        tag: 'CONVERSATIONAL AI',
        metric: '24/7 Lead Qualification',
        accent: '#FF4D1A',
        position: 'top-left',
      },
      {
        label: 'Prompt Eval',
        tag: 'BENCHMARKS',
        metric: '98.4% Grounded',
        accent: '#2B2B2B',
        position: 'bottom-left',
      },
      {
        label: 'LLM Orchestrator',
        tag: 'TOOL CALLING',
        metric: '< 420ms TTFB',
        accent: '#1F1F1F',
        position: 'mid-right',
      },
      {
        label: 'Semantic Matcher',
        tag: 'EMBEDDINGS',
        metric: 'ATS + Gap Score',
        accent: '#F5F5F5',
        position: 'bottom-center',
      },
    ],
  },
  {
    id: 'rag-systems',
    title: 'RAG SYSTEMS',
    subLeft: ['Semantic Vector Search', 'Hybrid Retrieval'],
    subRight: ['FAISS & LangChain', 'Zero Hallucination'],
    cards: [
      {
        label: 'RAG E-Commerce',
        tag: 'VECTOR SEARCH',
        metric: 'FAISS + LangChain',
        accent: '#FF5722',
        position: 'top-left',
      },
      {
        label: 'Context Chunking',
        tag: 'INDEXING',
        metric: '100K+ Docs Indexed',
        accent: '#232323',
        position: 'bottom-left',
      },
      {
        label: 'Citation Engine',
        tag: 'VERIFIED SOURCES',
        metric: 'Real-Time Grounding',
        accent: '#1C1C1C',
        position: 'mid-right',
      },
      {
        label: 'Paper Summarizer',
        tag: 'TRANSFORMERS',
        metric: 'Key Insight Extract',
        accent: '#EAEAEA',
        position: 'bottom-center',
      },
    ],
  },
  {
    id: 'full-stack',
    title: 'FULL-STACK',
    subLeft: ['Next.js & React UI', 'FastAPI Backends'],
    subRight: ['PostgreSQL & Docker', '10× API Scaling'],
    cards: [
      {
        label: 'Enterprise ERP',
        tag: 'NEXT.JS + NESTJS',
        metric: 'Workflow Analytics',
        accent: '#FF4D1A',
        position: 'top-left',
      },
      {
        label: 'FastAPI Async',
        tag: 'MICROSERVICES',
        metric: '10× Concurrency',
        accent: '#222222',
        position: 'bottom-left',
      },
      {
        label: 'Live Dashboards',
        tag: 'TYPESCRIPT',
        metric: '60fps Telemetry',
        accent: '#F5F5F5',
        position: 'mid-right',
      },
      {
        label: 'Dockerized Cloud',
        tag: 'CI/CD DEPLOY',
        metric: 'Zero-Downtime',
        accent: '#1B1B1B',
        position: 'bottom-center',
      },
    ],
  },
  {
    id: 'ml-pipelines',
    title: 'ML PIPELINES',
    subLeft: ['Inference Optimization', 'Drift Monitoring'],
    subRight: ['TensorFlow & Sklearn', 'Explainable AI'],
    cards: [
      {
        label: 'Latency Cut',
        tag: 'DEVELOPERHUB',
        metric: '-40% Inference Time',
        accent: '#FF6B2B',
        position: 'top-left',
      },
      {
        label: 'News Sentiment',
        tag: 'EXPLAINABLE AI',
        metric: 'Real-Time Classifier',
        accent: '#202020',
        position: 'bottom-left',
      },
      {
        label: 'Drift Guard',
        tag: 'OBSERVABILITY',
        metric: 'Auto Retrain Loop',
        accent: '#181818',
        position: 'mid-right',
      },
      {
        label: 'NLP Preprocess',
        tag: 'PRODIGY INFOTECH',
        metric: 'KPI Benchmarked',
        accent: '#262626',
        position: 'bottom-center',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resume-ai',
    title: 'AI RESUME INTELLIGENCE',
    subtitle: 'ATS Scoring & Semantic Matching Platform',
    description:
      'End-to-end AI platform with ATS scoring, semantic resume-to-JD matching, skill gap analysis, and tailored AI interview question generation.',
    categories: ['FULL-STACK AI', 'FASTAPI', 'LLMS'],
    tags: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Sentence Transformers'],
    accent: '#FF4D1A',
    accentSecondary: '#FF9A5C',
    layout: 'wide-left',
    mockupType: 'resume',
    metric: '94% Match Precision',
    liveUrl: 'https://ai-resume-intelligence.vercel.app/',
    githubUrl: 'https://github.com/MuhammadHaseeb54/AI-Resume-Intelligence',
    caseStudy: {
      problem:
        'Traditional keyword-based ATS screeners miss qualified candidates who describe relevant experience using different terminology, while giving zero actionable feedback.',
      architecture: [
        'React UI',
        'FastAPI Async API',
        'Sentence Transformers',
        'Cosine Similarity + Skill Parser',
        'PostgreSQL Store',
      ],
      decisions: [
        'Replaced brittle regex keyword matching with dense Sentence Transformer embeddings to capture semantic skill equivalence.',
        'Cached normalized job description embeddings in PostgreSQL to avoid redundant inference calls on repeated evaluations.',
        'Structured LLM prompt templates with JSON schema validation to output deterministic skill gaps and tailored interview prompts.',
      ],
      impactStats: [
        { label: 'MATCH PRECISION', value: '94%' },
        { label: 'AVG EVALUATION TIME', value: '< 1.4s' },
        { label: 'OUTPUTS PER SCAN', value: 'Score + Gaps + Qs' },
      ],
    },
  },
  {
    id: 'sales-ai',
    title: 'AI SALES ASSISTANT',
    subtitle: 'Autonomous Lead Qualification Agent',
    description:
      'Conversational AI sales agent that qualifies leads in real time, recommends products, and automates high-conversion customer responses.',
    categories: ['CONVERSATIONAL AI', 'OPENAI'],
    tags: ['FastAPI', 'OpenAI API', 'React', 'PostgreSQL'],
    accent: '#E85D26',
    accentSecondary: '#FFB347',
    layout: 'compact-right',
    mockupType: 'sales',
    metric: '3.2× Faster Lead Qual',
    liveUrl: 'https://ai-sales-assistant.vercel.app/',
    githubUrl: 'https://github.com/MuhammadHaseeb54/AI-Sales-Assistant',
    caseStudy: {
      problem:
        'Inbound leads drop off when sales reps take hours to answer routine product fit, pricing, and timeline questions.',
      architecture: [
        'React Chat Client',
        'FastAPI Session Router',
        'OpenAI Function Calling',
        'Lead Scoring Rules Engine',
        'PostgreSQL CRM Log',
      ],
      decisions: [
        'Implemented stateful multi-turn conversation memory persisted in PostgreSQL so leads can resume sessions cleanly.',
        'Added structured tool-calling guardrails to extract budget, use-case, and urgency without hallucinating unsupported pricing.',
        'Streamed assistant tokens over async FastAPI endpoints to keep first-token latency snappy.',
      ],
      impactStats: [
        { label: 'QUALIFICATION SPEED', value: '3.2× Faster' },
        { label: 'COVERAGE', value: '24/7 Live' },
        { label: 'LEAD CAPTURE', value: 'Structured DB' },
      ],
    },
  },
  {
    id: 'rag-ecommerce',
    title: 'RAG E-COMMERCE',
    subtitle: 'Semantic Search & Context-Aware Shopping Assistant',
    description:
      'High-accuracy Retrieval-Augmented Generation engine for e-commerce powered by FAISS vector embeddings, LangChain, and FastAPI.',
    categories: ['RAG PIPELINE', 'FAISS', 'LANGCHAIN'],
    tags: ['Python', 'LangChain', 'FAISS', 'FastAPI', 'React'],
    accent: '#C97B4B',
    accentSecondary: '#3E2723',
    layout: 'full-offset',
    mockupType: 'rag',
    metric: 'Sub-200ms Vector Search',
    liveUrl: 'https://rag-e-commerce-intelligence.vercel.app/',
    githubUrl: 'https://github.com/MuhammadHaseeb54/RAG-E-Commerce-Intelligence',
    caseStudy: {
      problem:
        'Standard e-commerce search bars fail on intent-driven queries like "lightweight laptop under $900 for ML coding" and return zero or irrelevant items.',
      architecture: [
        'React Storefront',
        'FastAPI Query Gateway',
        'LangChain Retriever',
        'FAISS Vector Index',
        'Grounded LLM Synthesizer',
      ],
      decisions: [
        'Chose FAISS in-memory flat/IVF indexing for sub-200ms semantic retrieval without external vector DB network overhead.',
        'Enriched product embeddings with structured attributes (category, specs, price tier) to reduce irrelevant semantic neighbors.',
        'Enforced strict citation grounding so the assistant only recommends SKUs present in the retrieved top-k context.',
      ],
      impactStats: [
        { label: 'VECTOR LATENCY', value: '< 200ms' },
        { label: 'TOP-5 RECALL', value: '97.8%' },
        { label: 'CATALOG GROUNDING', value: '100% Verified' },
      ],
    },
  },
  {
    id: 'erp-management',
    title: 'ENTERPRISE ERP',
    subtitle: 'Inventory, Workforce & Workflow Analytics Suite',
    description:
      'Full-stack enterprise ERP featuring employee management, real-time inventory tracking, executive analytics dashboards, and workflow automation.',
    categories: ['FULL-STACK', 'NEXT.JS', 'NESTJS'],
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'TypeScript'],
    accent: '#FF3B30',
    accentSecondary: '#1C1C1E',
    layout: 'wide-center',
    mockupType: 'erp',
    metric: '10× Workflow Throughput',
    liveUrl: 'https://enterprise-erp-demo.vercel.app/',
    githubUrl: 'https://github.com/MuhammadHaseeb54/Enterprise-ERP',
    caseStudy: {
      problem:
        'Mid-size teams juggle disconnected spreadsheets for HR, stock levels, and operational approvals, causing data sync errors and slow reporting.',
      architecture: [
        'Next.js App Router',
        'NestJS Modular REST API',
        'RBAC Auth Layer',
        'PostgreSQL Relational Schema',
        'Analytics Aggregator',
      ],
      decisions: [
        'Architected NestJS with strict domain modules (HR, Inventory, Workflows) and end-to-end TypeScript DTO validation.',
        'Normalized PostgreSQL transactional tables with indexed audit logs for consistent real-time stock updates.',
        'Built responsive executive KPI dashboards in Next.js with optimized server/client data boundaries.',
      ],
      impactStats: [
        { label: 'CORE MODULES', value: 'HR · Stock · BI' },
        { label: 'TYPE SAFETY', value: '100% TS' },
        { label: 'ARCHITECTURE', value: 'Modular RBAC' },
      ],
    },
  },
  {
    id: 'paper-summarizer',
    title: 'PAPER SUMMARIZER',
    subtitle: 'Transformer Academic Insight Extractor',
    description:
      'Transformer-powered research assistant that distills dense academic papers into structured findings, methodologies, and executive takeaways.',
    categories: ['NLP', 'TRANSFORMERS'],
    tags: ['Transformers', 'HuggingFace', 'FastAPI'],
    accent: '#FF6A2B',
    accentSecondary: '#1E1E1E',
    layout: 'compact-left',
    mockupType: 'paper',
    metric: '85% Reading Time Saved',
    liveUrl: 'https://research-paper-summarizer.vercel.app/',
    githubUrl: 'https://github.com/MuhammadHaseeb54/Research-Paper-Summarizer',
    caseStudy: {
      problem:
        'Researchers and engineers spend hours skimming 15–30 page PDFs just to extract the core hypothesis, dataset, methodology, and results.',
      architecture: [
        'PDF / Text Ingestor',
        'Section-Aware Chunker',
        'HuggingFace Transformer Pipeline',
        'FastAPI Inference Service',
        'Structured Summary View',
      ],
      decisions: [
        'Implemented section-aware chunking with overlap to respect Transformer token limits without losing cross-section context.',
        'Separated extractive key-finding highlights from abstractive summaries for higher factual reliability.',
        'Exposed clean REST endpoints via FastAPI for rapid paper upload and structured JSON rendering.',
      ],
      impactStats: [
        { label: 'TIME SAVED', value: '85%' },
        { label: 'ENGINE', value: 'HuggingFace' },
        { label: 'OUTPUT', value: 'Structured Brief' },
      ],
    },
  },
  {
    id: 'news-sentiment',
    title: 'NEWS SENTIMENT AI',
    subtitle: 'Real-Time Explainable News Classifier',
    description:
      'Real-time news sentiment classification engine with explainable AI attributions, live analytics dashboard, and Generative AI market summaries.',
    categories: ['EXPLAINABLE AI', 'ML', 'GENAI'],
    tags: ['Flask', 'Scikit-learn', 'Generative AI'],
    accent: '#38BDF8',
    accentSecondary: '#0F172A',
    layout: 'wide-right',
    mockupType: 'sentiment',
    metric: 'Live Multi-Source Feed',
    githubUrl: 'https://github.com/MuhammadHaseeb54/News-Sentiment-Analysis',
    caseStudy: {
      problem:
        'Black-box sentiment scores tell analysts *what* a headline scored without explaining *which* tokens drove the classification.',
      architecture: [
        'Live News Feed Collector',
        'NLP Preprocessing Pipeline',
        'Scikit-learn Classifier',
        'Explainability Attribution Layer',
        'Flask + GenAI Brief UI',
      ],
      decisions: [
        'Paired classical Scikit-learn TF-IDF classification with token-level feature importance for transparent, explainable predictions.',
        'Layered a Generative AI executive briefing module to synthesize sentiment trends across multiple live headlines.',
        'Benchmarked model precision/recall across curated news splits to reduce neutral-class ambiguity.',
      ],
      impactStats: [
        { label: 'EXPLAINABILITY', value: 'Token Weights' },
        { label: 'PIPELINE', value: 'Real-Time NLP' },
        { label: 'SYNTHESIS', value: 'GenAI Briefs' },
      ],
    },
  },
];

export const ABOUT_SKILLS = [
  'PYTHON',
  'RAG & LLMS',
  'FASTAPI',
  'NEXT.JS',
  'LANGCHAIN',
  'FAISS',
  'TENSORFLOW',
  'DOCKER',
];

export const METRICS = [
  {
    label: 'INFERENCE LATENCY REDUCTION',
    value: 40,
    suffix: '%',
  },
  {
    label: 'CONCURRENT API SCALING',
    value: 10,
    suffix: '×',
  },
  {
    label: 'PRODUCTION AI & WEB BUILDS',
    value: 6,
    suffix: '+',
  },
];

export const TRUSTED_LOGOS = [
  'DEVELOPERHUB',
  'PRODIGY INFOTECH',
  'SUPERIOR UNI',
  'GOOGLE ML',
  'HUAWEI ICT',
  'FASTAPI',
  'LANGCHAIN',
  'NEXT.JS',
];

export const AWARDS: AwardItem[] = [
  {
    org: 'GOOGLE',
    title: 'ML CRASH COURSE & TENSORFLOW',
    category: 'Verified',
    highlight: 'Deep Learning · Neural Networks · Production ML Foundations',
    gradient: 'linear-gradient(135deg, #FF4D1A 0%, #992200 50%, #1A1A1A 100%)',
  },
  {
    org: 'HUAWEI',
    title: 'HUAWEI ICT COMPETITION',
    category: 'Participant',
    highlight: 'Tech Titan Trivia · AI & Cloud Computing Track',
    gradient: 'linear-gradient(135deg, #D97706 0%, #7C2D12 50%, #141414 100%)',
  },
  {
    org: 'DEVELOPERHUB',
    title: '40% LATENCY OPTIMIZATION',
    category: 'Production',
    highlight: '10× Concurrent API Throughput & Automated Drift Monitoring',
    gradient: 'linear-gradient(135deg, #EA580C 0%, #431407 50%, #121212 100%)',
  },
  {
    org: 'SPECIALIZATION',
    title: 'PYTHON & SQL CERTIFICATIONS',
    category: 'Verified',
    highlight: 'Data Engineering · Relational Modeling · Algorithmic Problem Solving',
    gradient: 'linear-gradient(135deg, #334155 0%, #0F172A 60%, #18181B 100%)',
  },
  {
    org: 'SUPERIOR UNI',
    title: 'BS ARTIFICIAL INTELLIGENCE',
    category: '2023 – Now',
    highlight: 'Undergraduate Specialization in Machine Learning, NLP & Vision',
    gradient: 'linear-gradient(135deg, #FF5722 0%, #3F1D14 55%, #111111 100%)',
  },
];

export const TIMELINE_COLUMNS: TimelineColumn[] = [
  {
    period: '2023 – PRESENT',
    items: [
      {
        role: 'BS ARTIFICIAL INTELLIGENCE',
        org: 'Superior University, Lahore',
      },
      {
        role: 'ML & TENSORFLOW CERTIFIED',
        org: 'Google Verified Program',
      },
      {
        role: 'HUAWEI ICT COMPETITION',
        org: 'Tech Titan Trivia Participant',
      },
    ],
  },
  {
    period: 'FEB 2025 – APR 2025',
    items: [
      {
        role: 'DATA SCIENCE INTERN',
        org: 'Prodigy InfoTech',
      },
      {
        role: 'NLP PREPROCESSING PIPELINES',
        org: 'Text Classification & Sentiment Analysis',
      },
      {
        role: 'KPI MODEL BENCHMARKING',
        org: 'Exploratory Data Analysis & Insights',
      },
      {
        role: 'STAKEHOLDER VISUALIZATIONS',
        org: 'Executive Data Storytelling',
      },
    ],
  },
  {
    period: 'MAY 2025 – NOW',
    items: [
      {
        role: 'AI / ML ENGINEER',
        org: 'DeveloperHub Corporation',
      },
      {
        role: 'PRODUCTION ML PIPELINES',
        org: '40% Latency Cut · 10× API Scaling',
      },
      {
        role: 'FULL-STACK AI ARCHITECT',
        org: 'RAG, LLM Agents, FastAPI & Next.js',
      },
    ],
  },
];

// Authentic, verifiable engineering impact cards (zero fabricated anonymous testimonials)
export const IMPACT_HIGHLIGHTS: ImpactHighlightItem[] = [
  {
    quote:
      'ENGINEERED END-TO-END PRODUCTION ML PIPELINES THAT CUT INFERENCE LATENCY BY 40% AND SCALED API CONCURRENCY BY 10×.',
    metricBadge: '-40% LATENCY · 10× SCALE',
    context: 'Production ML Engineering',
    organization: 'DeveloperHub Corp',
    year: '2025',
    initials: 'DH',
    side: 'right',
  },
  {
    quote:
      'IMPLEMENTED MODEL DRIFT MONITORING AND AUTOMATED RETRAINING STRATEGIES TO SUSTAIN PREDICTION ACCURACY IN PRODUCTION.',
    metricBadge: 'DRIFT OBSERVABILITY',
    context: 'MLOps & Reliability',
    organization: 'DeveloperHub Corp',
    year: '2025',
    initials: 'ML',
    side: 'left',
  },
  {
    quote:
      'BUILT NLP PREPROCESSING PIPELINES FOR TEXT CLASSIFICATION & SENTIMENT ANALYSIS, BENCHMARKING ML MODELS AGAINST BUSINESS KPIS.',
    metricBadge: 'NLP + KPI BENCHMARKS',
    context: 'Data Science Internship',
    organization: 'Prodigy InfoTech',
    year: '2025',
    initials: 'PI',
    side: 'right',
  },
  {
    quote:
      'SHIPPED 6+ FULL-STACK AI PRODUCTS SPANNING FAISS RAG SEARCH, ATS SEMANTIC MATCHING, SALES AGENTS, AND ENTERPRISE ERP.',
    metricBadge: '6+ DEPLOYED BUILDS',
    context: 'Open-Source & Live Demos',
    organization: 'GitHub · Vercel',
    year: '2025–26',
    initials: 'AI',
    side: 'left',
  },
];

export const ENGINEERING_PROCESS: ProcessPillar[] = [
  {
    step: '01 / SYSTEM DESIGN',
    name: 'ARCHITECTURE & RAG',
    headline: 'Grounded',
    subtitle: 'Designing retrieval and LLM architectures that avoid hallucinations before writing code.',
    features: [
      'Chunking & Embedding Strategy (FAISS / Vector DB)',
      'Hybrid Retrieval & Strict Citation Prompts',
      'Schema-Validated Tool & Agent Workflows',
      'Latency & Token Budget Modeling',
      'Clear Trade-off & Architecture Docs',
    ],
  },
  {
    step: '02 / PRODUCTION CODE',
    name: 'FASTAPI + NEXT.JS',
    headline: '10× Scale',
    subtitle: 'Building clean, async AI backends paired with responsive TypeScript web interfaces.',
    features: [
      'Async FastAPI / NestJS Microservices',
      '40% Inference Optimization & Caching',
      'PostgreSQL Relational + Vector Schemas',
      'Next.js & React Real-Time UIs',
      'Clean Modular GitHub Repositories',
    ],
  },
  {
    step: '03 / RELIABILITY',
    name: 'EVALS, DRIFT & DEPLOY',
    headline: 'Ship-Ready',
    subtitle: 'Ensuring models stay accurate, observable, and fast well after initial launch.',
    features: [
      'Automated Evaluation & KPI Benchmarks',
      'Model Drift Monitoring & Retrain Loops',
      'Explainable AI Attribution Dashboards',
      'Dockerized CI/CD Cloud Deployments',
      'Direct Async Engineering Communication',
    ],
  },
];

export const FREELANCE_TIERS: PricingTier[] = [
  {
    name: 'AI MVP SPRINT',
    subtitle: 'Ideal for startups validating a RAG prototype, LLM agent, or smart automation fast.',
    price: '$499',
    cadence: 'FIXED SPRINT · 1–2 WEEKS',
    features: [
      'Custom RAG or LLM Prototype',
      'FastAPI Backend Integration',
      '2 Architecture Revisions',
      'Clean GitHub Repository',
      'Live Vercel / Cloud Deployment',
    ],
  },
  {
    name: 'PRODUCTION AI APP',
    subtitle: 'Built for growing teams shipping a full-stack AI product with scalable APIs.',
    price: '$899',
    cadence: 'END-TO-END BUILD',
    features: [
      'Full-Stack Next.js + FastAPI App',
      'FAISS / PostgreSQL Vector Setup',
      'Latency & Prompt Optimization',
      'Evaluation & Guardrail Suite',
      'Dockerized Cloud Deployment',
    ],
  },
  {
    name: 'DEDICATED AI PARTNER',
    subtitle: 'Ongoing AI/ML engineering, custom pipelines, and priority optimization support.',
    price: '$1,299',
    cadence: 'PER MONTH · PAUSE ANYTIME',
    features: [
      'Multi-Agent & Custom RAG Systems',
      '10× Concurrent API Scaling',
      'Drift Monitoring & Telemetry',
      'Full Source Ownership & Docs',
      'Priority Async & Call Support',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    number: '1',
    question: 'WHAT DO I NEED TO GET STARTED?',
    answer:
      'Simply share your project goals, target users, and any existing data sources or APIs. I will map out the AI architecture, tech stack, and delivery milestones before writing a single line of code.',
  },
  {
    number: '2',
    question: 'WHAT KIND OF AI SYSTEMS DO YOU BUILD?',
    answer:
      'I build production-grade RAG pipelines (LangChain, FAISS), autonomous LLM agents, semantic search engines, NLP classifiers, and full-stack AI web applications powered by FastAPI, React, Next.js, and PostgreSQL.',
  },
  {
    number: '3',
    question: 'HOW DO YOU PREVENT LLM HALLUCINATIONS & HIGH LATENCY?',
    answer:
      'Every RAG pipeline uses grounded chunking, hybrid retrieval, strict citation prompts, and automated evaluation suites. On the backend, async FastAPI workers and optimized inference cut latency by up to 40%.',
  },
  {
    number: '4',
    question: 'DO YOU HANDLE BOTH BACKEND AI AND FRONTEND UI?',
    answer:
      'Yes — I deliver complete end-to-end products: from model selection, embeddings, and FastAPI/NestJS APIs to responsive, animated React/Next.js frontends and Dockerized cloud deployments.',
  },
  {
    number: '5',
    question: 'ARE YOU AVAILABLE FOR FULL-TIME OR FREELANCE ROLES?',
    answer:
      'Yes! I am currently open to full-time AI/ML Engineering roles, remote product teams, and high-impact freelance sprints worldwide, with NDA readiness and reliable on-time delivery.',
  },
];

// Grounded Knowledge Base for the "Ask Haseeb AI" live RAG demo
export const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: 'bio',
    source: 'Profile & Summary',
    keywords: ['who', 'haseeb', 'about', 'background', 'location', 'lahore', 'pakistan', 'role', 'introduce'],
    content:
      'Muhammad Haseeb is an AI / Machine Learning Engineer and Full-Stack Developer based in Lahore, Pakistan (working worldwide). He specializes in building production-grade RAG systems, LLM agents, FastAPI backends, and React/Next.js AI products.',
  },
  {
    id: 'developerhub',
    source: 'DeveloperHub Experience',
    keywords: ['experience', 'developerhub', 'latency', '40%', '10x', 'scale', 'concurrency', 'drift', 'work', 'job'],
    content:
      'At DeveloperHub Corporation (AI / ML Engineer, May 2025 – Aug 2025), Muhammad Haseeb designed and deployed end-to-end ML pipelines for production workloads, optimized inference to cut latency by 40%, scaled APIs for 10× concurrent requests, and reduced model drift through monitoring and retraining strategies.',
  },
  {
    id: 'prodigy',
    source: 'Prodigy InfoTech Internship',
    keywords: ['prodigy', 'intern', 'internship', 'nlp', 'data science', 'eda', 'sentiment', 'kpi'],
    content:
      'At Prodigy InfoTech (Data Science Intern, Feb 2025 – Apr 2025), Haseeb built NLP preprocessing pipelines for text classification and sentiment analysis, ran exploratory data analysis, benchmarked ML models against business KPIs, and built stakeholder visualizations.',
  },
  {
    id: 'rag-architecture',
    source: 'RAG & LLM Architecture',
    keywords: ['rag', 'faiss', 'langchain', 'hallucination', 'vector', 'embeddings', 'semantic', 'search', 'ecommerce'],
    content:
      'Haseeb builds low-hallucination RAG pipelines using LangChain, FAISS vector indexing, and FastAPI. In his RAG E-Commerce Intelligence project, he achieved sub-200ms semantic retrieval and 97.8% top-5 recall by enriching embeddings with structured product specs and enforcing strict top-k citation grounding.',
  },
  {
    id: 'projects',
    source: 'Featured AI Projects',
    keywords: ['project', 'projects', 'built', 'resume', 'sales', 'erp', 'paper', 'summarizer', 'news', 'portfolio', 'github'],
    content:
      'Haseeb has shipped 6+ full-stack AI builds: (1) AI Resume Intelligence (ATS semantic matching with Sentence Transformers), (2) AI Sales Assistant (OpenAI lead-qualification agent), (3) RAG E-Commerce Intelligence (FAISS + LangChain), (4) Enterprise ERP Management (Next.js + NestJS + PostgreSQL), (5) Research Paper Summarizer (HuggingFace Transformers), and (6) News Sentiment Analysis (Explainable AI + Flask).',
  },
  {
    id: 'stack',
    source: 'Core Tech Stack',
    keywords: ['stack', 'skills', 'tech', 'python', 'fastapi', 'react', 'next', 'typescript', 'postgres', 'docker', 'tensorflow'],
    content:
      'Core stack: Python (95% proficiency), Generative AI, RAG & LLMs, FastAPI, LangChain, FAISS, HuggingFace Transformers, TensorFlow, Scikit-Learn, React, Next.js, NestJS, TypeScript, PostgreSQL, and Docker.',
  },
  {
    id: 'education',
    source: 'Education & Certifications',
    keywords: ['education', 'degree', 'university', 'superior', 'certificate', 'certifications', 'google', 'huawei', 'award'],
    content:
      'Muhammad Haseeb is pursuing a BS in Artificial Intelligence at Superior University, Lahore (2023 – Present). His verified credentials include Google ML Crash Course & TensorFlow, Huawei ICT Competition (Tech Titan Trivia), and Python & SQL specializations.',
  },
  {
    id: 'hiring',
    source: 'Availability & Contact',
    keywords: ['hire', 'available', 'contact', 'email', 'resume', 'cv', 'freelance', 'full-time', 'remote', 'nda', 'pricing'],
    content:
      'Haseeb is available for full-time AI/ML Engineering roles, remote product teams, and freelance AI sprints (starting at $499 for an AI MVP sprint), with NDA readiness. Reach him at muhammadhaseebedu4@gmail.com or download his resume directly from the portfolio.',
  },
];
