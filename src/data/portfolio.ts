export interface ProjectItem {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  technologies: string[];
  workflow: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
  screenshot?: string;
  accentFrom: string;
  accentTo: string;
  featuredSpan?: 'wide' | 'normal';
}

export interface AdditionalLiveDemo {
  name: string;
  liveDemoUrl: string;
  tag: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  focusAreas: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface AchievementItem {
  title: string;
  year: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  items: string[];
}

export interface KnowledgeChunk {
  id: string;
  source: string;
  keywords: string[];
  content: string;
}

export const PROFILE = {
  name: 'Muhammad Haseeb',
  brand: 'HASEEB.AI',
  role: 'AI / Machine Learning Engineer',
  location: 'Pakistan',
  city: 'Lahore, Pakistan',
  email: 'muhammadhaseebedu4@gmail.com',
  github: 'https://github.com/MuhammadHaseeb54',
  linkedin: 'https://www.linkedin.com/in/muhammad-haseeb54',
  cvUrl: '/Muhammad_Haseeb_AI_ML_Resume.pdf',
  portrait: '/images/Profile_pic.png',
  headline: 'Building Intelligent AI Systems & GenAI Applications.',
  heroSupporting:
    'AI / Machine Learning Engineer based in Pakistan focused on Artificial Intelligence, Machine Learning, Generative AI, LLMs, RAG pipelines, NLP, and production-ready AI applications.',
  aboutSummary:
    'I am an AI / Machine Learning Engineer and BS Artificial Intelligence student at Superior University Lahore (CGPA 3.72). I design practical AI applications combining retrieval-augmented generation, NLP, machine learning models, and clean backend APIs.',
  aboutInterests: [
    'Retrieval-Augmented Generation (RAG) & semantic vector search',
    'Large Language Model (LLM) applications & agentic workflows',
    'Natural Language Processing (NLP) & document summarization',
    'Applied Machine Learning & Computer Vision pipelines',
    'FastAPI backends & full-stack AI software architecture',
  ],
  developmentApproach: [
    {
      title: 'Problem-First System Design',
      detail:
        'Start from real user workflows and data constraints before selecting models, retrieval strategies, or frameworks.',
    },
    {
      title: 'Explainable & Grounded AI',
      detail:
        'Favor transparent scoring, structured retrieval context, and verifiable outputs over opaque prompt wrappers.',
    },
    {
      title: 'Clean APIs & Maintainable Code',
      detail:
        'Pair ML and LLM pipelines with well-structured FastAPI services, relational schemas, and responsive web interfaces.',
    },
  ],
  careerGoals:
    'I aim to work with engineering-driven teams building practical AI products—spanning LLM applications, RAG architectures, NLP systems, and applied ML services that solve real business and user problems.',
};

export const TECH_STACK_STRIP = [
  'Python',
  'SQL',
  'TensorFlow',
  'Scikit-learn',
  'NLP',
  'LLMs',
  'RAG',
  'LangChain',
  'FastAPI',
  'PostgreSQL',
  'FAISS',
  'Docker',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'shopora-ai',
    name: 'Shopora AI',
    category: 'RAG & E-Commerce AI',
    shortDescription:
      'An AI-powered e-commerce application using retrieval-augmented generation, vector retrieval, and context-aware product recommendations.',
    overview:
      'Shopora AI brings retrieval-augmented generation to online shopping, enabling natural-language product discovery and context-aware recommendations grounded in structured catalog data.',
    problemStatement:
      'Conventional keyword search struggles with conversational shopping intent and nuanced product queries, leading to irrelevant search results and poor discovery.',
    proposedSolution:
      'Combine Sentence Transformer embeddings, vector retrieval, and a FastAPI + PostgreSQL backend with a React interface to retrieve relevant products and generate context-aware recommendations.',
    keyFeatures: [
      'Retrieval-augmented product search driven by semantic vector similarity',
      'Context-aware product recommendations tailored to user queries',
      'Sentence Transformers embedding pipeline integrated with FastAPI',
      'PostgreSQL catalog storage paired with a responsive React storefront',
    ],
    technologies: ['RAG', 'FastAPI', 'React', 'PostgreSQL', 'Sentence Transformers'],
    workflow: [
      'React Storefront Query',
      'FastAPI Backend',
      'Sentence Transformers',
      'Vector Retrieval & PostgreSQL',
      'Context-Aware Recommendations',
    ],
    liveDemoUrl: 'https://shopora-ai-nine.vercel.app/',
    screenshot: '/images/projects/shopora-ai.jpg',
    accentFrom: 'from-violet-500/20',
    accentTo: 'to-cyan-500/20',
    featuredSpan: 'wide',
  },
  {
    slug: 'resumind-ai',
    name: 'ResuMind AI',
    category: 'Semantic Recruitment AI',
    shortDescription:
      'An AI-powered recruitment platform that matches resumes with job descriptions using semantic search and explainable ATS-style scoring.',
    overview:
      'ResuMind AI helps evaluate candidate-role alignment by moving beyond exact keyword overlap to semantic matching and transparent ATS-style scoring.',
    problemStatement:
      'Keyword-only resume screeners overlook strong candidates who phrase equivalent skills differently, while offering little clarity into how match scores are computed.',
    proposedSolution:
      'Use Sentence Transformers with FAISS vector indexing, a RAG pipeline, FastAPI services, and PostgreSQL storage to semantically match resumes against job descriptions with explainable scoring.',
    keyFeatures: [
      'Semantic resume-to-job-description matching using Sentence Transformers',
      'Fast vector similarity search powered by FAISS',
      'Explainable ATS-style scoring to clarify alignment and gaps',
      'FastAPI and PostgreSQL architecture for reliable recruitment workflows',
    ],
    technologies: ['RAG', 'FastAPI', 'Sentence Transformers', 'FAISS', 'PostgreSQL'],
    workflow: [
      'Resume & JD Input',
      'FastAPI Processing',
      'Sentence Transformers',
      'FAISS Semantic Search',
      'Explainable ATS Scoring',
    ],
    liveDemoUrl: 'https://ai-resume-intelligence-platform-navy.vercel.app/',
    screenshot: '/images/projects/resumind-ai.jpg',
    accentFrom: 'from-blue-500/20',
    accentTo: 'to-indigo-500/20',
  },
  {
    slug: 'enterprise-erp',
    name: 'Enterprise ERP Management System',
    category: 'Full-Stack Enterprise Platform',
    shortDescription:
      'A full-stack ERP platform for managing attendance, marks, examinations, academic activities, and role-based workflows.',
    overview:
      'A structured full-stack ERP system designed to centralize institutional operations—from attendance and examination records to academic scheduling and role-based access control.',
    problemStatement:
      'Academic institutions often rely on fragmented spreadsheets and disconnected tools for attendance, grading, examinations, and administrative approvals.',
    proposedSolution:
      'Build a modular TypeScript web platform with Next.js on the frontend, NestJS on the backend, Prisma ORM over PostgreSQL, and JWT authentication for secure role-based workflows.',
    keyFeatures: [
      'Attendance tracking, marks entry, and examination management modules',
      'Academic activity coordination across institutional roles',
      'JWT-secured authentication and role-based access workflows',
      'End-to-end TypeScript stack with Next.js, NestJS, Prisma, and PostgreSQL',
    ],
    technologies: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'JWT'],
    workflow: [
      'Next.js Role Dashboards',
      'JWT Auth Guard',
      'NestJS Modular API',
      'Prisma ORM',
      'PostgreSQL Database',
    ],
    liveDemoUrl: 'https://enterprise-erp-frontend.vercel.app/auth/login',
    screenshot: '/images/projects/enterprise-erp.jpg',
    accentFrom: 'from-cyan-500/20',
    accentTo: 'to-blue-600/20',
  },
  {
    slug: 'researchmind-ai',
    name: 'ResearchMind AI',
    category: 'NLP & Research Assistant',
    shortDescription:
      'An AI research assistant that processes academic papers and generates concise summaries.',
    overview:
      'ResearchMind AI streamlines academic literature review by transforming dense research papers into clear, digestible summaries through transformer-based NLP pipelines.',
    problemStatement:
      'Students, researchers, and engineers spend substantial time skimming lengthy academic papers to determine relevance and extract core takeaways.',
    proposedSolution:
      'Deploy a Hugging Face transformer summarization pipeline behind a FastAPI service to process academic text and produce concise, readable summaries.',
    keyFeatures: [
      'Automated academic paper ingestion and NLP preprocessing',
      'Transformer-powered concise summary generation via Hugging Face',
      'Clean FastAPI inference backend for responsive paper analysis',
      'Focused reading workflow designed for quick literature triage',
    ],
    technologies: ['Transformers', 'NLP', 'FastAPI', 'Hugging Face'],
    workflow: [
      'Academic Paper Input',
      'NLP Preprocessing',
      'Hugging Face Transformers',
      'FastAPI Inference',
      'Concise Summary Output',
    ],
    liveDemoUrl: 'https://research-paper-sumerizar.vercel.app/',
    screenshot: '/images/projects/researchmind-ai.jpg',
    accentFrom: 'from-purple-500/20',
    accentTo: 'to-fuchsia-500/20',
  },
  {
    slug: 'nexlead-ai',
    name: 'NexLead AI',
    category: 'AI Sales Lead Intelligence',
    shortDescription:
      'An AI-powered sales lead intelligence system that classifies leads into Hot, Warm, and Cold categories using explainable scoring and generates personalized sales messages.',
    overview:
      'NexLead AI combines transparent rule-based lead scoring with LLaMA generation via Groq API to help sales teams prioritize prospects and craft tailored outreach.',
    problemStatement:
      'Sales teams waste effort on unqualified prospects and generic outreach when lead prioritization lacks clear criteria and personalized messaging takes too long to write.',
    proposedSolution:
      'Pair a deterministic rule-based reasoning engine for explainable Hot/Warm/Cold classification with LLaMA on Groq API for personalized outreach generation, backed by FastAPI and SQLite.',
    keyFeatures: [
      'Explainable Hot, Warm, and Cold lead classification via rule-based reasoning',
      'Personalized sales message generation powered by LLaMA and Groq API',
      'Lightweight, fast backend architecture using FastAPI and SQLite',
      'Structured scoring rationale alongside generated outreach copy',
    ],
    technologies: ['FastAPI', 'SQLite', 'Rule-Based Reasoning Engine', 'LLaMA', 'Groq API'],
    workflow: [
      'Lead Profile Input',
      'Rule-Based Reasoning Engine',
      'Hot / Warm / Cold Classification',
      'LLaMA via Groq API',
      'Personalized Outreach Message',
    ],
    liveDemoUrl: 'https://nexlead-ai-frontend.vercel.app/',
    screenshot: '/images/projects/nexlead-ai.jpg',
    accentFrom: 'from-sky-500/20',
    accentTo: 'to-violet-500/20',
  },
  {
    slug: 'hirevision-ai',
    name: 'HireVision AI',
    category: 'Multimodal Interview AI',
    shortDescription:
      'An automated voice and video interview platform designed to evaluate candidate responses, support interview integrity, and generate structured HR reports.',
    overview:
      'HireVision AI brings together speech processing, NLP, machine learning, and computer vision to support structured automated voice and video candidate evaluations.',
    problemStatement:
      'Early-stage candidate screening across large applicant pools is time-intensive and often inconsistent across interviewers.',
    proposedSolution:
      'Integrate FastAPI with speech processing, NLP evaluation models, computer vision integrity checks, and HRMS/ATS API connectors to produce consistent, structured HR reports.',
    keyFeatures: [
      'Automated voice and video interview flow with candidate response evaluation',
      'Speech processing and NLP pipeline for analyzing spoken answers',
      'Computer vision support for interview integrity monitoring',
      'Structured HR report generation designed for HRMS/ATS API integration',
    ],
    technologies: [
      'FastAPI',
      'NLP',
      'Machine Learning',
      'Computer Vision',
      'Speech Processing',
      'HRMS/ATS APIs',
    ],
    workflow: [
      'Voice & Video Interview',
      'Speech Processing & CV Analysis',
      'NLP & ML Evaluation',
      'FastAPI Orchestration',
      'Structured HR Report / ATS API',
    ],
    screenshot: '/images/projects/hirevision-ai.jpg',
    accentFrom: 'from-indigo-500/20',
    accentTo: 'to-cyan-500/20',
    featuredSpan: 'wide',
  },
];

export const ADDITIONAL_LIVE_DEMOS: AdditionalLiveDemo[] = [
  {
    name: 'DailyPilot AI',
    liveDemoUrl: 'https://dailypilot-ai-frontend.vercel.app/',
    tag: 'Live Demo',
  },
  {
    name: 'SmartStudy AI',
    liveDemoUrl: 'https://smart-study-ai-coral.vercel.app/',
    tag: 'Live Demo',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'AI/ML Engineer',
    company: 'Developer Hub Corporation',
    period: 'May 2025 – August 2025',
    type: 'Industry Experience',
    summary:
      'Built applied machine learning predictive models and LLM-powered healthcare chatbot solutions with end-to-end data analysis.',
    highlights: [
      'Developed machine learning solutions involving stock prices, heart disease risk, and house price prediction.',
      'Built LLM-based health and mental-health chatbot applications using prompt engineering and Hugging Face fine-tuning.',
      'Performed EDA, feature engineering, model evaluation, and data visualization using Python libraries.',
    ],
  },
  {
    role: 'Data Science Intern',
    company: 'Prodigy InfoTech',
    period: 'February 2025 – April 2025',
    type: 'Internship',
    summary:
      'Delivered supervised ML, customer segmentation, and computer vision recognition projects across real-world datasets.',
    highlights: [
      'Developed house-price prediction and retail customer segmentation projects.',
      'Implemented image classification and hand gesture recognition tasks.',
      'Worked on food recognition and calorie estimation using computer vision.',
    ],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'BS Artificial Intelligence',
  institution: 'Superior University Lahore',
  location: 'Lahore, Pakistan',
  period: '2023 – Present',
  cgpa: '3.72',
  focusAreas: [
    'Machine Learning & Deep Learning',
    'Natural Language Processing & LLMs',
    'Computer Vision & Applied AI Systems',
    'Data Structures, Databases & Software Engineering',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Agentic AI and LLM',
    issuer: 'NVIDIA',
    year: '2026',
  },
  {
    title: 'Google Machine Learning Crash Course',
    issuer: 'Google',
    year: '2025',
  },
  {
    title: 'SQL Certification Course',
    issuer: 'EC-Council',
    year: '2025',
  },
  {
    title: 'Python Programming Certification',
    issuer: 'Coursera',
    year: '2024',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'GIU NextGen Competition',
    year: '2026',
  },
  {
    title: 'Huawei ICT Competition',
    year: '2025',
  },
  {
    title: 'Tech Titan Trivia Competition',
    year: '2024',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming',
    description: 'Core languages for machine learning workflows, backend APIs, and relational queries.',
    items: ['Python', 'SQL'],
  },
  {
    title: 'AI & Generative AI',
    description: 'Applied NLP, retrieval-augmented generation, language models, and classical ML.',
    items: ['NLP', 'Generative AI', 'LLMs', 'RAG', 'Scikit-learn'],
  },
  {
    title: 'Data Analysis',
    description: 'Exploratory analysis, numerical computing, feature engineering, and visualization.',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'Frameworks & APIs',
    description: 'Production-focused Python API development and service integration.',
    items: ['FastAPI', 'Flask', 'REST APIs'],
  },
  {
    title: 'Databases',
    description: 'Relational data modeling alongside high-speed semantic vector retrieval.',
    items: ['PostgreSQL', 'MySQL', 'FAISS', 'Vector Databases'],
  },
  {
    title: 'Tools',
    description: 'Containerization, version control, experimentation, and daily development workflow.',
    items: ['Docker', 'Git', 'Jupyter Notebook', 'VS Code'],
  },
];

export const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: 'identity',
    source: 'Profile',
    keywords: ['who', 'haseeb', 'about', 'background', 'location', 'pakistan', 'role', 'introduce'],
    content:
      'Muhammad Haseeb (brand: HASEEB.AI) is an AI / Machine Learning Engineer based in Pakistan. His professional focus covers Artificial Intelligence, Machine Learning, Generative AI, LLMs, RAG, NLP, and AI-powered applications.',
  },
  {
    id: 'experience-devhub',
    source: 'Experience — Developer Hub Corporation',
    keywords: ['experience', 'developer hub', 'chatbot', 'health', 'stock', 'heart', 'house', 'eda', 'hugging face', 'fine-tuning'],
    content:
      'As an AI/ML Engineer at Developer Hub Corporation (May 2025 – August 2025), Muhammad Haseeb developed machine learning solutions for stock prices, heart disease risk, and house price prediction; built LLM-based health and mental-health chatbots using prompt engineering and Hugging Face fine-tuning; and performed EDA, feature engineering, model evaluation, and visualization in Python.',
  },
  {
    id: 'experience-prodigy',
    source: 'Experience — Prodigy InfoTech',
    keywords: ['prodigy', 'intern', 'internship', 'segmentation', 'gesture', 'food', 'calorie', 'computer vision', 'image'],
    content:
      'As a Data Science Intern at Prodigy InfoTech (February 2025 – April 2025), he developed house-price prediction and retail customer segmentation projects, implemented image classification and hand gesture recognition tasks, and worked on food recognition and calorie estimation using computer vision.',
  },
  {
    id: 'projects-rag',
    source: 'Projects — Shopora AI & ResuMind AI',
    keywords: ['shopora', 'resumind', 'rag', 'ecommerce', 'resume', 'ats', 'faiss', 'sentence transformers', 'projects'],
    content:
      'Shopora AI (RAG, FastAPI, React, PostgreSQL, Sentence Transformers) is an AI e-commerce app with vector retrieval and context-aware recommendations (live at shopora-ai-nine.vercel.app). ResuMind AI (RAG, FastAPI, Sentence Transformers, FAISS, PostgreSQL) matches resumes with job descriptions using semantic search and explainable ATS-style scoring (live at ai-resume-intelligence-platform-navy.vercel.app).',
  },
  {
    id: 'projects-more',
    source: 'Projects — ERP, ResearchMind, NexLead & HireVision',
    keywords: ['erp', 'researchmind', 'nexlead', 'hirevision', 'llama', 'groq', 'nestjs', 'prisma', 'interview', 'paper', 'summary', 'sales'],
    content:
      'Additional featured projects include Enterprise ERP Management System (Next.js, NestJS, TypeScript, PostgreSQL, Prisma, JWT), ResearchMind AI (Transformers, NLP, FastAPI, Hugging Face for academic paper summaries), NexLead AI (FastAPI, SQLite, Rule-Based Reasoning Engine, LLaMA, Groq API for Hot/Warm/Cold lead classification and personalized outreach), and HireVision AI (FastAPI, NLP, ML, Computer Vision, Speech Processing, HRMS/ATS APIs for automated voice/video interviews).',
  },
  {
    id: 'education',
    source: 'Education & Certifications',
    keywords: ['education', 'degree', 'superior', 'cgpa', '3.72', 'certifications', 'nvidia', 'google', 'coursera', 'ec-council', 'achievements', 'huawei', 'giu'],
    content:
      'Muhammad Haseeb is pursuing a BS Artificial Intelligence at Superior University Lahore (2023 – Present, CGPA: 3.72). Certifications: Agentic AI and LLM (NVIDIA, 2026), Google Machine Learning Crash Course (Google, 2025), SQL Certification Course (EC-Council, 2025), and Python Programming Certification (Coursera, 2024). Achievements: GIU NextGen Competition (2026), Huawei ICT Competition (2025), and Tech Titan Trivia Competition (2024).',
  },
  {
    id: 'skills',
    source: 'Technical Expertise',
    keywords: ['skills', 'stack', 'python', 'sql', 'fastapi', 'flask', 'postgres', 'mysql', 'faiss', 'docker', 'pandas', 'numpy', 'tensorflow', 'langchain'],
    content:
      'Technical expertise: Programming (Python, SQL); AI & Generative AI (NLP, Generative AI, LLMs, RAG, Scikit-learn, plus TensorFlow & LangChain); Data Analysis (Pandas, NumPy, Matplotlib, Seaborn); Frameworks & APIs (FastAPI, Flask, REST APIs); Databases (PostgreSQL, MySQL, FAISS, Vector Databases); Tools (Docker, Git, Jupyter Notebook, VS Code).',
  },
  {
    id: 'contact',
    source: 'Contact & Links',
    keywords: ['contact', 'hire', 'email', 'github', 'linkedin', 'cv', 'resume', 'reach'],
    content:
      'You can contact Muhammad Haseeb via the Contact page or at muhammadhaseebedu4@gmail.com. Verified links: GitHub (github.com/MuhammadHaseeb54), LinkedIn (linkedin.com/in/muhammad-haseeb54), and his downloadable CV directly on HASEEB.AI.',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
