// ---------------------------------------------------------------------------
// All portfolio content lives in this one file. Edit text, links and lists
// here; the components render whatever is in these objects.
//
// Role ids used throughout (see `roles` below):
//   fullstack | backend | ai-ml | genai | swe
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Diksha Kumari',
  firstName: 'Diksha',
  headline: 'Software Engineer | Full Stack Developer | AI/ML Engineer',
  intro:
    'I build software applications, backend systems and AI-powered products, from REST APIs and databases to React dashboards, machine learning models and LLM features like RAG and AI agents.',
  // Rotating titles under the name in the hero.
  roles: ['Software Engineer', 'Full Stack Developer', 'Backend Developer', 'AI/ML Engineer', 'GenAI & LLM Engineer'],
  location: 'Lucknow, Uttar Pradesh, India',
  // Override with VITE_CONTACT_EMAIL in a .env file.
  email: import.meta.env.VITE_CONTACT_EMAIL || 'dikshitya0603@gmail.com',
  resumeUrl: `${import.meta.env.BASE_URL}Diksha_Kumari_Resume.pdf`,
  github: 'https://github.com/DIKSHA8864',
  githubHandle: 'DIKSHA8864',
  linkedin: 'https://linkedin.com/in/diksha-kumari-726a18293',
  linkedinHandle: 'diksha-kumari',
  // Optional: a Formspree (or similar) endpoint. Empty = open the email app.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
}

// The JSON-style card in the hero. Keys and values render as written.
export const profileCard = {
  name: 'Diksha Kumari',
  builds: ['backends', 'full stack apps', 'AI products'],
  currently: 'AI/ML Intern @ ByteVox',
  stack: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
  ai: ['LLMs', 'RAG', 'AI Agents', 'ML / DL'],
  open_to: ['full-time roles', 'freelance'],
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'roles', label: 'Roles' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    "I'm a software engineer who works across the stack and into AI. I like problems where a working product matters more than a notebook: designing the API, modelling the data, wiring up the interface, and then adding the intelligence that makes it useful.",
    'Most of what I build is Python on the backend (FastAPI and Flask, with PostgreSQL, SQLite or MySQL), React on the front end, and machine learning or LLM components where they earn their place: RAG pipelines that cite their sources, agents that automate research, and models that classify images or rank candidates.',
    "I'm currently an AI/ML Intern at ByteVox, working on AI-powered applications and LLM features. Before that, internships in data engineering, data science and machine learning taught me to respect clean data, honest evaluation and code that someone else can maintain.",
  ],
  facts: [
    { label: 'Degree', value: 'B.Tech CSE (Artificial Intelligence)' },
    { label: 'Currently', value: 'AI/ML Intern @ ByteVox' },
    { label: 'Builds', value: 'Backends · Full stack apps · AI products' },
    { label: 'Based in', value: 'Lucknow, India' },
  ],
}

// ---------------------------------------------------------------------------
// Role-based navigation. Selecting a role highlights matching skills,
// reorders projects and highlights experience across the page.
// ---------------------------------------------------------------------------
export const roles = [
  {
    id: 'fullstack',
    label: 'Full Stack Development',
    short: 'Full Stack',
    icon: 'Layers',
    summary:
      'I build complete applications: a FastAPI or Flask backend with a real database, and a React front end that talks to it over REST.',
    contributions: [
      'Built React + Vite dashboards on top of FastAPI backends (InsightFlow AI, Disaster RAG Assistant, Short Link Manager).',
      'Designed REST APIs, database models and auth flows end to end, including JWT login in AI-First CRM.',
      'Handled loading, error and empty states, validation and responsive layouts on the front end.',
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    short: 'Backend',
    icon: 'Server',
    summary:
      'Python backends are my home ground: REST APIs, data models, integrations with third-party services, and background AI pipelines.',
    contributions: [
      'Built REST services in FastAPI and Flask with SQLAlchemy over PostgreSQL, SQLite and MySQL.',
      'At ByteVox, built endpoints and data flows that connect AI models to CRMs, databases and third-party APIs.',
      'Implemented JWT authentication, role-protected admin routes, redirects with click tracking, and file-upload ingestion.',
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    short: 'AI / ML',
    icon: 'Brain',
    summary:
      'I train and ship models for classification, computer vision and ranking, and I care about the data and evaluation behind them.',
    contributions: [
      'Built a skin lesion pipeline with U-Net segmentation, CNN classification and Grad-CAM explanations, served through Flask.',
      'Built semantic candidate ranking with sentence embeddings and hybrid scoring (TalentFlow ATS).',
      'Developed classification and prediction models with Scikit-learn and did feature engineering and EDA across three internships.',
    ],
  },
  {
    id: 'genai',
    label: 'Generative AI & LLM Engineering',
    short: 'GenAI & LLM',
    icon: 'Sparkles',
    summary:
      'I build LLM applications that stay grounded: RAG with citations, hybrid retrieval, agentic workflows and voice agents, often on local models.',
    contributions: [
      'Built hybrid RAG (vector search + BM25 + reciprocal rank fusion) over ChromaDB with a local Llama model via Ollama.',
      'Added source citations and a hallucination guard so answers can be checked against the documents (Disaster RAG Assistant).',
      'Built agentic workflows with LangGraph and local LLMs, and a voice agent combining Whisper speech-to-text, an LLM and text-to-speech.',
    ],
  },
  {
    id: 'swe',
    label: 'Software Engineering',
    short: 'Software Eng.',
    icon: 'Code2',
    summary:
      'Underneath the AI work is plain software engineering: clean structure, separated frontend and backend, validation, and code that is easy to hand over.',
    contributions: [
      'Structure projects as separate frontend and backend services that talk over documented REST APIs.',
      'Write verification and evaluation steps into pipelines (schema checks in the Product Ops agent, an evaluation suite in Disaster RAG).',
      'Debug issues across data, model, API and deployment, and document solutions for handoff and reuse.',
    ],
  },
]

// ---------------------------------------------------------------------------
// Skills. level: 'hands-on' = used in projects or work;
//                'exploring' = learning / familiarity, not production use.
// roles: which role views highlight this skill.
// ---------------------------------------------------------------------------
export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: 'Code2',
    skills: [
      { name: 'Python', level: 'hands-on', roles: ['fullstack', 'backend', 'ai-ml', 'genai', 'swe'] },
      { name: 'SQL', level: 'hands-on', roles: ['fullstack', 'backend', 'ai-ml', 'swe'] },
      { name: 'JavaScript', level: 'hands-on', roles: ['fullstack', 'swe'] },
    ],
  },
  {
    title: 'Frontend Development',
    icon: 'LayoutTemplate',
    skills: [
      { name: 'React', level: 'hands-on', roles: ['fullstack', 'swe'] },
      { name: 'HTML', level: 'hands-on', roles: ['fullstack'] },
      { name: 'CSS', level: 'hands-on', roles: ['fullstack'] },
      { name: 'JavaScript', level: 'hands-on', roles: ['fullstack'] },
    ],
  },
  {
    title: 'Backend Development',
    icon: 'Server',
    skills: [
      { name: 'Python', level: 'hands-on', roles: ['backend', 'fullstack'] },
      { name: 'FastAPI', level: 'hands-on', roles: ['backend', 'fullstack', 'genai', 'swe'] },
      { name: 'Flask', level: 'hands-on', roles: ['backend', 'fullstack', 'ai-ml'] },
      { name: 'REST APIs', level: 'hands-on', roles: ['backend', 'fullstack', 'swe'] },
      { name: 'API Integration', level: 'hands-on', roles: ['backend', 'genai'] },
      { name: 'Authentication (JWT)', level: 'hands-on', roles: ['backend', 'fullstack'] },
      { name: 'Database Management', level: 'hands-on', roles: ['backend', 'fullstack'] },
    ],
  },
  {
    title: 'Databases',
    icon: 'Database',
    skills: [
      { name: 'SQL', level: 'hands-on', roles: ['backend', 'fullstack', 'ai-ml'] },
      { name: 'PostgreSQL', level: 'hands-on', roles: ['backend', 'fullstack'] },
      { name: 'SQLite', level: 'hands-on', roles: ['backend', 'fullstack'] },
      { name: 'ChromaDB', level: 'hands-on', roles: ['genai', 'backend'] },
    ],
  },
  {
    title: 'AI & Machine Learning',
    icon: 'Brain',
    skills: [
      { name: 'Machine Learning', level: 'hands-on', roles: ['ai-ml'] },
      { name: 'Deep Learning', level: 'hands-on', roles: ['ai-ml'] },
      { name: 'NLP', level: 'hands-on', roles: ['ai-ml', 'genai'] },
      { name: 'Computer Vision', level: 'hands-on', roles: ['ai-ml'] },
      { name: 'NumPy', level: 'hands-on', roles: ['ai-ml'] },
      { name: 'Pandas', level: 'hands-on', roles: ['ai-ml'] },
      { name: 'Scikit-learn', level: 'hands-on', roles: ['ai-ml'] },
      { name: 'TensorFlow', level: 'hands-on', roles: ['ai-ml'] },
      { name: 'PyTorch', level: 'hands-on', roles: ['ai-ml'] },
    ],
  },
  {
    title: 'Generative AI & LLM',
    icon: 'Sparkles',
    skills: [
      { name: 'LLMs', level: 'hands-on', roles: ['genai'] },
      { name: 'RAG', level: 'hands-on', roles: ['genai'] },
      { name: 'LangChain', level: 'hands-on', roles: ['genai'] },
      { name: 'LangGraph', level: 'hands-on', roles: ['genai'] },
      { name: 'AI Agents', level: 'hands-on', roles: ['genai'] },
      { name: 'Prompt Engineering', level: 'hands-on', roles: ['genai'] },
      { name: 'Hugging Face', level: 'hands-on', roles: ['genai', 'ai-ml'] },
      { name: 'Transformers', level: 'hands-on', roles: ['genai', 'ai-ml'] },
      { name: 'Tokenizers', level: 'hands-on', roles: ['genai'] },
    ],
  },
  {
    title: 'LLM Infrastructure',
    icon: 'Cpu',
    skills: [
      { name: 'Ollama (local LLMs)', level: 'hands-on', roles: ['genai'] },
      { name: 'llama.cpp', level: 'exploring', roles: ['genai'] },
      { name: 'vLLM', level: 'exploring', roles: ['genai'] },
      { name: 'JAX', level: 'exploring', roles: ['genai', 'ai-ml'] },
    ],
  },
  {
    title: 'Developer Tools',
    icon: 'Wrench',
    skills: [
      { name: 'Git', level: 'hands-on', roles: ['fullstack', 'backend', 'ai-ml', 'genai', 'swe'] },
      { name: 'GitHub', level: 'hands-on', roles: ['fullstack', 'backend', 'ai-ml', 'genai', 'swe'] },
      { name: 'VS Code', level: 'hands-on', roles: ['swe'] },
      { name: 'Streamlit', level: 'hands-on', roles: ['ai-ml', 'genai'] },
      { name: 'Power BI', level: 'hands-on', roles: ['ai-ml'] },
    ],
  },
]

// ---------------------------------------------------------------------------
// Projects. `relevance` scores each role 0–3 and drives ordering when a role
// is selected (0 or missing = hidden for that role). `featured` projects show
// by default; the rest sit behind "Show more".
// Any field set to null is simply not shown.
// ---------------------------------------------------------------------------
export const projects = [
  {
    title: 'InsightFlow AI',
    tagline: 'Full stack consumer-intelligence platform',
    problem:
      'Market research is usually a stale quarterly report. Multi-brand companies need to spot recurring customer problems as they emerge and act on them.',
    built:
      'Built the whole system: a FastAPI backend with sentiment analysis, trend detection, a recommendation agent and a RAG Q&A assistant, plus a six-page React dashboard on top.',
    implementation:
      'FastAPI + SQLAlchemy over SQLite; a DistilBERT sentiment model and rule-based classifiers tag every feedback item; a trend agent finds cross-brand issues over a rolling window; a RAG agent (ChromaDB + Llama via Ollama) answers questions and says when evidence is thin.',
    features: [
      'Automatic sentiment, category and urgency tagging',
      'Cross-brand trend detection with severity',
      'Recommendations held for human approval',
      'CSV bulk upload and a natural-language "Ask Intelligence" page',
    ],
    tech: ['FastAPI', 'React', 'Tailwind', 'SQLite', 'Transformers', 'ChromaDB', 'Ollama', 'Docker Compose'],
    github: 'https://github.com/DIKSHA8864/InsightFlow-AI',
    live: null,
    featured: true,
    relevance: { fullstack: 3, backend: 3, genai: 3, 'ai-ml': 2, swe: 3 },
  },
  {
    title: 'Rankd',
    tagline: 'AI-powered platform at ByteVox',
    problem: null,
    built: null,
    implementation: null,
    description: 'An AI-powered platform from ByteVox, live and in use.',
    features: [],
    tech: ['Generative AI', 'AI Product'],
    github: null,
    live: 'https://rankd.bytevox.ai',
    featured: true,
    relevance: { genai: 2, swe: 2 },
  },
  {
    title: 'Disaster RAG Assistant',
    tagline: 'Document-grounded Q&A with citations',
    problem:
      'In an emergency, finding the right instruction inside long disaster-management guidelines takes too long.',
    built:
      'Built the RAG backend, document ingestion, citation and hallucination checks, an evaluation script, and the React front end.',
    implementation:
      'FastAPI backend; PDFs are chunked and embedded with all-MiniLM-L6-v2 into ChromaDB; answers are generated through the Groq API from retrieved sections only, with section-level citations and a distance-based check that declines unsupported questions.',
    features: [
      'Answers with source and section references',
      'Declines questions the documents do not cover',
      'Document upload and categorisation',
      'Evaluation suite for retrieval and answers',
    ],
    tech: ['FastAPI', 'LangChain', 'ChromaDB', 'Sentence Transformers', 'Groq', 'React'],
    github: 'https://github.com/DIKSHA8864/Disaster-Rag-Assistant',
    live: null,
    featured: true,
    relevance: { genai: 3, backend: 2, fullstack: 2, swe: 2 },
  },
  {
    title: 'RAG Documentation Chatbot',
    tagline: 'Hybrid-search RAG on a local LLM',
    problem:
      'Teams waste time searching product documentation, and pure vector search misses exact keyword matches.',
    built:
      'Built the ingestion pipeline, hybrid retriever, local LLM integration, FastAPI service and React chat UI with conversation history.',
    implementation:
      'Documents are chunked and embedded with SentenceTransformers into ChromaDB; vector search and BM25 results are merged with reciprocal rank fusion and passed to Llama 3.2 via Ollama, so nothing leaves the machine.',
    features: [
      'Hybrid retrieval: vector + BM25 + RRF',
      'Source citations for every answer',
      'Conversation history in SQLite',
      'Fully local, no external LLM API',
    ],
    tech: ['Python', 'FastAPI', 'ChromaDB', 'BM25', 'Ollama', 'Llama 3.2', 'React'],
    github: 'https://github.com/DIKSHA8864/Rag-Documentation-chatbot',
    live: null,
    featured: true,
    relevance: { genai: 3, backend: 2, fullstack: 2, swe: 1 },
  },
  {
    title: 'AI Voice Sales Agent',
    tagline: 'Voice agent that qualifies leads',
    problem: 'Sales teams spend hours on repetitive first calls just to qualify leads and log the outcome.',
    built:
      'Built the voice loop, the LLM "sales brain" and lead analyser, the CRM layer, and a React dashboard.',
    implementation:
      'Whisper transcribes the caller, a local LLM via Ollama drives the conversation from a company knowledge base, and text-to-speech replies; call outcomes, lead status and summaries are stored through SQLAlchemy, with Twilio for calls.',
    features: [
      'Speech-to-text → LLM → text-to-speech loop',
      'Lead qualification and AI call summaries',
      'CRM records with Excel export',
      'React (MUI) dashboard for leads',
    ],
    tech: ['Python', 'Whisper', 'Ollama', 'SQLAlchemy', 'Twilio', 'React'],
    github: 'https://github.com/DIKSHA8864/Ai-Voice-Sales-Agent',
    live: null,
    featured: true,
    relevance: { genai: 3, backend: 2, fullstack: 2, swe: 2 },
  },
  {
    title: 'TalentFlow ATS',
    tagline: 'Applicant tracking with AI candidate ranking',
    problem: 'Recruiters screening many applicants need a ranked shortlist, not a pile of CVs.',
    built:
      'Built the ATS app (dashboard, candidates, jobs and applications pages with hiring stages) and the semantic ranking engine.',
    implementation:
      'Streamlit front end over a SQLite data layer; job descriptions and candidate profiles are embedded with Sentence Transformers, compared by cosine similarity, and combined with experience and engagement signals in a hybrid score.',
    features: [
      'Hiring pipeline from Applied to Hired',
      'Semantic JD-to-candidate matching',
      'Hybrid scoring with profile signals',
      'Dashboard of jobs and applications',
    ],
    tech: ['Python', 'Streamlit', 'SQLite', 'Sentence Transformers', 'Scikit-learn', 'Pandas'],
    github: 'https://github.com/DIKSHA8864/AI-Candidate-Ranking',
    live: null,
    featured: true,
    relevance: { 'ai-ml': 3, backend: 2, swe: 2, genai: 1, fullstack: 1 },
  },
  {
    title: 'AI Product Ops Research Agent',
    tagline: 'Agent that researches SaaS APIs at scale',
    problem:
      'Before building AI agent integrations, someone has to research each app’s API, auth and access model by hand. That does not scale.',
    built:
      'Built the research agent, the verification pipeline and an HTML/CSS/JS case-study dashboard of the results.',
    implementation:
      'A local LLM (Qwen2.5 via Ollama) researches each app from a list and returns structured JSON; a separate verifier checks missing fields, invalid outputs and schema consistency before results reach the dashboard.',
    features: [
      'Researched 100 SaaS apps across 9 categories',
      'Auth method, access model, API surface, MCP availability',
      'Agent-buildability verdict with blockers',
      'Schema verification of every result',
    ],
    tech: ['Python', 'Ollama', 'Qwen2.5', 'AI Agents', 'JavaScript'],
    github: 'https://github.com/DIKSHA8864/AI-Product-Ops-Research-Agent',
    live: null,
    featured: true,
    relevance: { genai: 3, swe: 2, backend: 1 },
  },
  {
    title: 'Skin Cancer Detection',
    tagline: 'Explainable deep learning for skin lesions',
    problem: 'Early screening of skin lesions from dermoscopic images, with results a clinician can sanity-check.',
    built:
      'Built the image preprocessing and augmentation, model training and evaluation, and a Flask web app that takes uploads and returns results.',
    implementation:
      'U-Net segments the lesion, a CNN (TensorFlow/Keras) classifies it, and Grad-CAM heatmaps show which regions drove the prediction; OpenCV handles preprocessing.',
    features: [
      'Lesion segmentation with U-Net',
      'CNN classification of dermoscopic images',
      'Grad-CAM explainability',
      'Upload and predict through a Flask app',
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'U-Net', 'Grad-CAM', 'OpenCV', 'Flask'],
    github: 'https://github.com/DIKSHA8864/INET-Skin-Cancer-Detection',
    live: null,
    featured: true,
    relevance: { 'ai-ml': 3, backend: 1, fullstack: 1 },
  },
  {
    title: 'AI-First CRM',
    tagline: 'Healthcare CRM with LangGraph agents',
    problem: 'Field teams need their interactions with healthcare professionals logged, summarised and followed up without extra admin.',
    built:
      'Built the FastAPI backend (auth, admin, interactions, dashboard and AI routers), the LangGraph workflow and RAG layer, and the React front end.',
    implementation:
      'FastAPI + PostgreSQL with JWT authentication and role-protected admin routes; a LangGraph agentic workflow handles retrieval, summarisation and follow-up generation, grounded by a vector knowledge base.',
    features: [
      'JWT auth and admin routes',
      'AI interaction summaries and follow-ups',
      'RAG over a knowledge base',
      'Analytics dashboard',
    ],
    tech: ['FastAPI', 'PostgreSQL', 'LangGraph', 'RAG', 'JWT', 'React'],
    github: 'https://github.com/DIKSHA8864/AI-First-CRM',
    live: null,
    featured: false,
    relevance: { fullstack: 3, backend: 3, genai: 2, swe: 2 },
  },
  {
    title: 'Short Link Manager',
    tagline: 'Full stack URL shortener with analytics',
    problem: 'Share trackable short links and control them after they are published.',
    built: 'Built the FastAPI backend and the React + TypeScript dashboard.',
    implementation:
      'FastAPI + SQLAlchemy over SQLite; /r/{slug} looks up the link, checks it is active and under its click cap, records the click and referrer, then redirects.',
    features: [
      'Custom or generated slugs with validation',
      'Click tracking, referrers and click caps',
      'Search, pagination, disable and delete',
      'Responsive dashboard with toasts and empty states',
    ],
    tech: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'SQLite'],
    github: 'https://github.com/DIKSHA8864/Short-Link-Manager',
    live: null,
    featured: false,
    relevance: { fullstack: 3, backend: 3, swe: 3 },
  },
  {
    title: 'Multi-Object Tracking System',
    tagline: 'Real-time detection and tracking',
    problem: 'Follow multiple objects through live video in real time.',
    built: 'Built the detection and tracking pipeline and the Flask streaming endpoints.',
    implementation: 'YOLOv8 detects objects frame by frame and ByteTrack keeps identities across frames; Flask streams results to a Bootstrap dashboard.',
    features: ['YOLOv8 detection', 'ByteTrack identity tracking', 'Live video streaming via Flask'],
    tech: ['YOLOv8', 'ByteTrack', 'OpenCV', 'Flask'],
    github: 'https://github.com/DIKSHA8864/multi-object-tracking-system',
    live: null,
    featured: false,
    relevance: { 'ai-ml': 3, backend: 1 },
  },
]

export const experience = [
  {
    company: 'ByteVox',
    role: 'AI/ML Intern',
    period: 'Aug 2026 – Present',
    current: true,
    roles: ['genai', 'ai-ml', 'backend', 'swe', 'fullstack'],
    points: [
      'Working on AI-powered applications, building LLM features such as RAG pipelines and agentic workflows with Python, FastAPI and PostgreSQL.',
      'Exploring LLMs, AI agents and intelligent automation, and building REST endpoints that connect AI models to CRMs, databases and third-party APIs.',
      'Contributing to practical AI product development: turning requirements into working features and debugging across data, model, API and deployment.',
    ],
  },
  {
    company: 'Proxenix',
    role: 'Data Science & Analytics Intern',
    period: 'May 2025 – Jul 2025',
    roles: ['ai-ml'],
    points: [
      'Applied data preprocessing and feature engineering in Python to improve dataset quality and model performance.',
      'Performed data cleaning, EDA and dashboard reporting with Python and Excel to support business decisions.',
    ],
  },
  {
    company: 'HCL Tech',
    role: 'Data Engineering & Visualization Intern',
    period: 'Oct 2024 – Mar 2025',
    roles: ['backend', 'ai-ml', 'swe'],
    points: [
      'Built SQL-based ETL pipelines and cleaned datasets for downstream reporting.',
      'Created interactive Power BI and Tableau dashboards and automated recurring data workflows.',
    ],
  },
  {
    company: 'Acmegrade Pvt. Ltd.',
    role: 'Machine Learning Intern',
    period: 'May 2024 – Jul 2024',
    roles: ['ai-ml'],
    points: [
      'Developed classification and prediction models in Python with Pandas and Scikit-learn.',
      'Improved model accuracy through feature engineering, preprocessing and systematic evaluation.',
    ],
  },
]

// Freelance services ("What I Can Build For You"). Icons map to lucide-react.
export const services = [
  { title: 'Custom Backend Development', icon: 'Server', text: 'Python backends with clean data models, background jobs and the business logic your product needs.' },
  { title: 'Python Development', icon: 'Terminal', text: 'Scripts, services and tools in Python, from automation to data pipelines to full applications.' },
  { title: 'REST API Development & Integration', icon: 'Plug', text: 'FastAPI or Flask APIs with auth and docs, and integrations with CRMs, databases and third-party APIs.' },
  { title: 'Full Stack Web Applications', icon: 'Layers', text: 'React front ends on Python backends: dashboards, internal tools and MVPs that work on mobile too.' },
  { title: 'AI-Powered Applications', icon: 'Brain', text: 'Add classification, ranking, sentiment or vision models to an existing product, or build one around them.' },
  { title: 'RAG Chatbots & Document Q&A', icon: 'MessagesSquare', text: 'Chatbots that answer from your documents with citations, on hosted or fully local LLMs.' },
  { title: 'AI Agent Development', icon: 'Bot', text: 'Agents that research, summarise and take multi-step actions, with checks on what they produce.' },
  { title: 'Workflow Automation', icon: 'Workflow', text: 'Replace repetitive manual steps with scripts, scheduled jobs and LLM-assisted workflows.' },
  { title: 'Data Processing & Analytics', icon: 'BarChart3', text: 'Cleaning, ETL, analysis and dashboards in Pandas, SQL and Power BI.' },
]

export const education = [
  {
    degree: 'B.Tech, Computer Science Engineering (Artificial Intelligence)',
    institution: 'Bansal Institute of Engineering and Technology, Lucknow',
    university: 'Dr. A.P.J. Abdul Kalam Technical University, Lucknow',
    period: '2023 – 2026',
    detail: 'CGPA 8.2',
  },
  {
    degree: 'Diploma',
    institution: 'Government Girls Polytechnic, Meja, Prayagraj',
    university: null,
    period: '2020 – 2023',
    detail: null,
  },
]

// Add a `url` to any item to link to its credential page.
export const certifications = [
  { title: 'Data Analysis with Python, SQL & Relational Databases', issuer: 'IBM SkillsBuild', type: 'Certification', url: null },
  { title: 'The Joy of Computing using Python', issuer: 'NPTEL', type: 'Certification', url: null },
  { title: 'Technology Job Simulation', issuer: 'Deloitte Australia · Forage', type: 'Job Simulation', url: null },
  { title: 'Data Analytics Job Simulation', issuer: 'Deloitte Australia · Forage', type: 'Job Simulation', url: null },
  { title: 'Data Visualization: Empowering Business with Effective Insights', issuer: 'Tata · Forage', type: 'Job Simulation', url: null },
  { title: 'Cyber Warrior Program', issuer: 'Quick Heal Foundation', type: 'Program', url: null },
]
