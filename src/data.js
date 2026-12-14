import {
  SiJavascript,
  SiTypescript,
  SiPhp,
  SiCplusplus,
  SiPython,
  SiHtml5,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiSupabase,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
} from 'react-icons/si'
import {
  FaJava,
  FaCss3Alt,
  FaDatabase,
  FaShieldHalved,
  FaBrain,
  FaTerminal,
  FaKey,
  FaPlug,
  FaCubes,
} from 'react-icons/fa6'

export const profile = {
  name: 'Md. Al Imran Emon',
  short: 'Emon',
  bangla: 'আল ইমরান ইমন',
  handle: 'imranonweb',
  designation: 'Software Engineer',
  headline: 'Software Engineer · CSE Student & ML Enthusiast',
  location: 'Dhaka, Bangladesh',
  photo: '/emon.jpg',
  resume: 'https://drive.google.com/file/d/1A_tEth6si-HOMbFeigdiE3Hez0K_ThJ-/view?usp=sharing',
  resumeDownload: 'https://drive.google.com/uc?export=download&id=1A_tEth6si-HOMbFeigdiE3Hez0K_ThJ-',
  email: 'alimranemon93@gmail.com',
  phone: '+8801776824668',
  phoneDisplay: '+880 1776-824668',
  whatsapp: 'https://wa.me/8801776824668',
  githubAvatar: 'https://github.com/imranonweb.png',
  githubUrl: 'https://github.com/imranonweb',
  linkedinUrl: 'https://www.linkedin.com/in/al-imran-emon/',
}

export const roles = [
  'full-stack web applications',
  'multi-role Next.js platforms',
  'REST APIs & auth systems',
  'applied ML & LLM security tools',
]

export const heroStats = [
  { target: 400, suffix: '+', label: 'Problems Solved' },
  { text: '4th & 7th', label: 'Onsite IDPCs' },
  { text: '3.54/4.00', label: 'CSE CGPA' },
  { text: '2★ · Lead', label: 'CodeChef & GUCC' },
]

export const socials = [
  { name: 'GitHub', url: 'https://github.com/imranonweb', icon: 'github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/al-imran-emon/', icon: 'linkedin' },
  { name: 'Codeforces', url: 'https://codeforces.com/profile/imranonweb', icon: 'codeforces' },
  { name: 'CodeChef', url: 'https://www.codechef.com/users/imranonweb', icon: 'codechef' },
]

export const platforms = [
  { key: 'codeforces', name: 'Codeforces', url: socials[2].url, color: '#2ad4c4' },
  { key: 'codechef', name: 'CodeChef', url: socials[3].url, color: '#ffb92e' },
]

export const cpAchievements = [
  { target: 400, suffix: '+', label: 'Problems Solved' },
  { text: '4th & 7th', label: 'Onsite IDPCs' },
  { target: 2, suffix: '×', label: 'Onsite IUPCs' },
]

export const currently = [
  { icon: 'code', label: 'Full-Stack', text: 'Next.js, React, TypeScript, Node.js & SQL/NoSQL' },
  { icon: 'shield', label: 'Thesis & ML', text: 'LLM-based cybersecurity thesis · ML enthusiast' },
  { icon: 'trophy', label: 'Algorithms', text: '400+ solved · 2 IUPCs · 4th & 7th IDPCs' },
]

export const marqueeSkills = [
  'JavaScript',
  'TypeScript',
  'Next.js',
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Supabase',
  'Tailwind CSS',
  'shadcn/ui',
  'Better Auth',
  'JWT',
  'Python',
  'Scikit-learn',
  'XGBoost',
  'SHAP',
  'C++',
  'Java',
  'PHP',
]

export const skills = [
  {
    category: 'Languages & CS Core',
    tone: 'teal',
    tiles: [
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'TypeScript', icon: SiTypescript, color: '#4a9dff' },
      { name: 'C++', icon: SiCplusplus, color: '#2ad4c4' },
      { name: 'Python', icon: SiPython, color: '#ffd43b' },
      { name: 'Java', icon: FaJava, color: '#ffb92e' },
      { name: 'PHP', icon: SiPhp, color: '#8993be' },
      { name: 'SQL', icon: FaDatabase, color: '#6aa3e8' },
    ],
    tags: ['DSA', 'OOP', 'DBMS', 'Problem Solving', 'Teamwork', 'Leadership'],
  },
  {
    category: 'Frontend',
    tone: 'vermilion',
    tiles: [
      { name: 'Next.js', icon: SiNextdotjs, color: '#f7eddb' },
      { name: 'React.js', icon: SiReact, color: '#61dafb' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'shadcn/ui', icon: SiShadcnui, color: '#f7eddb' },
      { name: 'HTML5', icon: SiHtml5, color: '#ff6b45' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#4dabf7' },
    ],
  },
  {
    category: 'Backend, Auth & Databases',
    tone: 'marigold',
    tiles: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#6cc24a' },
      { name: 'Express.js', icon: SiExpress, color: '#f7eddb' },
      { name: 'REST APIs', icon: FaPlug, color: '#ffb92e' },
      { name: 'Better Auth', icon: FaKey, color: '#1fd1bd' },
      { name: 'JWT', icon: SiJsonwebtokens, color: '#ff4d94' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47c26b' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#6aa3e8' },
      { name: 'MySQL', icon: SiMysql, color: '#4db3ff' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ecf8e' },
    ],
  },
  {
    category: 'ML, Security & Tools',
    tone: 'magenta',
    tiles: [
      { name: 'Scikit-learn', icon: SiScikitlearn, color: '#ff9f43' },
      { name: 'XGBoost', icon: FaBrain, color: '#ff4d94' },
      { name: 'SHAP', icon: FaCubes, color: '#1fd1bd' },
      { name: 'Pandas', icon: SiPandas, color: '#4dabf7' },
      { name: 'NumPy', icon: SiNumpy, color: '#6aa3e8' },
      { name: 'Git', icon: SiGit, color: '#ff6b45' },
      { name: 'GitHub', icon: SiGithub, color: '#f7eddb' },
      { name: 'Postman', icon: SiPostman, color: '#ff6c37' },
      { name: 'VS Code', icon: FaTerminal, color: '#4a9dff' },
      { name: 'Vercel', icon: SiVercel, color: '#f7eddb' },
    ],
    highlight: {
      icon: FaShieldHalved,
      label: 'Undergraduate Thesis',
      value: 'LLM-Based Cybersecurity',
    },
  },
]

export const education = [
  {
    school: 'Green University of Bangladesh',
    degree: 'B.Sc. in Computer Science and Engineering',
    meta: 'Aug. 2023 – Present · Expected Aug. 2027',
    thesis: 'Thesis: LLM-Based Cybersecurity',
    stamp: { label: 'CGPA', value: '3.54/4.00' },
  },
]

export const experience = [
  {
    role: 'Programming & Development Secretary (Lead)',
    org: 'Green University Computer Club (GUCC)',
    meta: '2026 – Present · Dhaka',
    points: [
      'Led GUCC × Brain Station 23 Industry Visit 2026',
      'Develop & maintain the official GUCC Website',
      'Coordinate campus programming sessions & tech events',
    ],
  },
]

export const certifications = [
  {
    title: 'CSE Fundamentals with Phitron',
    issuer: 'Phitron',
    meta: 'C/C++ · Data Structures & Algorithms',
    url: 'https://drive.google.com/file/d/1I9fSeCJPJh0tftJ7s65Cy3kwF9FZZtMO/view',
  },
]

export const languages = [
  { name: 'Bangla', level: 'Native' },
  { name: 'English', level: 'Professional Working' },
  { name: 'Hindi', level: 'Conversational' },
]

export const projects = [
  {
    slug: 'pizzahub',
    category: 'fullstack',
    name: 'PizzaHub',
    native: 'Pizza Ordering Platform',
    kind: 'Full-Stack Marketplace',
    tone: 'vermilion',
    image: '/projects/pizzahub.png',
    highlight: '3 Role Dashboards · Better Auth + Stripe',
    summary: 'Multi-role pizza marketplace with live order tracking, JWT auth, and Stripe subscriptions.',
    problem:
      'Local pizza vendors and customers often lack a unified marketplace with menu discovery, role-based moderation, and transparent order tracking.',
    built:
      'Built a Next.js, Node.js, and MongoDB marketplace featuring menu search, cart checkout, Cash on Delivery, Customer/Vendor/Admin dashboards, Better Auth with JWT verification, and Stripe Checkout.',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Better Auth', 'JWT', 'Stripe'],
    description:
      'PizzaHub connects customers with local pizza vendors through role-scoped Customer, Vendor, and Admin dashboards. Customers browse menus, manage carts, and track Cash on Delivery orders while vendors handle fulfillment and upgrade to Premium plans via Stripe Checkout.',
    live: 'https://pizzahub-client-murex.vercel.app/',
    github: 'https://github.com/imranonweb/pizzahub-client',
    repos: [
      { label: 'Client', url: 'https://github.com/imranonweb/pizzahub-client' },
      { label: 'Server', url: 'https://github.com/imranonweb/pizzahub-server' },
    ],
    metrics: [
      { label: 'Architecture', value: 'Client + Server' },
      { label: 'Access Control', value: '3 Role Dashboards' },
      { label: 'Auth & Billing', value: 'JWT + Stripe' },
    ],
    challenges: [
      'Isolated Customer, Vendor, and Admin workflows with strict role-based access control.',
      'Verified Better Auth JWT tokens across separate Next.js client and Node.js server apps.',
      'Integrated Stripe Checkout subscriptions alongside Cash on Delivery order tracking.',
    ],
    future: [
      'Live WebSocket kitchen and delivery status notifications.',
      'Delivery radius filtering and rider dispatch assignment.',
      'Vendor sales analytics dashboard.',
    ],
  },
  {
    slug: 'bazardor',
    category: 'fullstack',
    name: 'BazarDor',
    native: 'বাজার দর',
    kind: 'Full-Stack Web App',
    tone: 'marigold',
    image: '/projects/bazardor.png',
    highlight: 'Division-wise Rates · Bangla-first UI',
    summary: 'Bangladesh commodity price tracker with category filters and division-wise market comparisons.',
    problem:
      'Shoppers in Bangladesh lack a single accessible place to check and compare daily retail commodity prices across divisions.',
    built:
      'Developed a Next.js, TypeScript, and MongoDB platform with category filtering, division-wise min/max/avg price exploration, comparisons, and Better Auth.',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Better Auth'],
    description:
      'BazarDor lets visitors track daily essential commodity prices across Bangladesh in a responsive, Bengali-friendly interface with category filtering and division-wise rate comparisons.',
    live: 'https://bazardor-amber.vercel.app',
    github: 'https://github.com/imranonweb/bazardor',
    repos: [{ label: 'GitHub', url: 'https://github.com/imranonweb/bazardor' }],
    metrics: [
      { label: 'Market Scope', value: 'Division-wise' },
      { label: 'Interface', value: 'Bangla-friendly' },
      { label: 'Stack', value: 'Next.js + TS' },
    ],
    challenges: [
      'Balanced Bengali-friendly UI and typography with accurate numeric price sorting.',
      'Structured Next.js App Router Server/Client boundaries for fast filtering.',
      'Integrated Better Auth with MongoDB Atlas persistence.',
    ],
    future: [
      'Weekly and monthly historical price trend charts.',
      'User watchlists and staple price-drop alerts.',
      'Expanded district-level markets and offline PWA caching.',
    ],
  },
  {
    slug: 'ehealth',
    category: 'fullstack',
    name: 'E-Health',
    native: 'Digital Medical Records',
    kind: 'Healthcare Platform',
    tone: 'teal',
    image: '/projects/ehealth.png',
    highlight: '4-Role Clinical Portal · PostgreSQL RLS',
    summary: 'Unified digital medical records platform for patients, doctors, labs, and hospitals.',
    problem:
      'Patient medical histories are often fragmented across paper files and clinics, making secure longitudinal review difficult.',
    built:
      'Built a multi-role clinical record app with React 19, Vite, React Router v7, and Supabase enforcing PostgreSQL Row-Level Security across four provider roles.',
    stack: ['React 19', 'Vite', 'React Router v7', 'Supabase', 'PostgreSQL (RLS)'],
    description:
      'E-Health gives every patient a chronological medical timeline while enforcing role-scoped access for patients, doctors, diagnostic labs, and hospitals backed by PostgreSQL RLS and private storage buckets.',
    live: 'https://ehealthbd.vercel.app/',
    github: 'https://github.com/imranonweb/ehealth',
    repos: [{ label: 'GitHub', url: 'https://github.com/imranonweb/ehealth' }],
    metrics: [
      { label: 'Roles', value: '4 Dashboards' },
      { label: 'Security', value: 'PostgreSQL RLS' },
      { label: 'Storage', value: 'Private Buckets' },
    ],
    challenges: [
      'Authored granular PostgreSQL RLS policies across patients, doctors, labs, and hospitals.',
      'Secured medical PDFs and diagnostic scans inside private Supabase Storage buckets.',
      'Designed a unified chronological timeline covering prescriptions, labs, and admissions.',
    ],
    future: [
      'Doctor appointment scheduling and follow-up reminders.',
      'Real-time alerts when new prescriptions or lab reports arrive.',
      'Exportable patient health summaries.',
    ],
  },
  {
    slug: 'customer-churn-prediction',
    category: 'ml',
    name: 'ChurnIQ',
    native: 'Customer Churn Prediction',
    kind: 'Applied ML & XAI',
    tone: 'magenta',
    image: '/projects/churn.png',
    highlight: '0.845 ROC-AUC · SHAP Explainability',
    summary: 'Telco churn prediction app (Random Forest, 0.845 ROC-AUC) with per-customer SHAP insights.',
    problem:
      'Retention teams need both an accurate churn risk score and clear reasons driving each customer’s prediction.',
    built:
      'Benchmarked multiple classifiers on the IBM Telco dataset (achieving 0.845 ROC-AUC with Random Forest) and shipped an interactive Streamlit app with SHAP explanations.',
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP', 'Pandas', 'NumPy', 'Streamlit'],
    description:
      'ChurnIQ predicts telecom customer churn on the IBM Telco dataset using stratified cross-validation across multiple classifiers (0.845 ROC-AUC Random Forest) and explains feature importance plus individual outcomes via SHAP.',
    live: 'https://churniqwithai.streamlit.app/',
    github: 'https://github.com/imranonweb/customer-churn-prediction',
    repos: [{ label: 'GitHub', url: 'https://github.com/imranonweb/customer-churn-prediction' }],
    metrics: [
      { label: 'Best ROC-AUC', value: '0.845' },
      { label: 'Selected Model', value: 'Random Forest' },
      { label: 'Explainability', value: 'SHAP' },
    ],
    challenges: [
      'Evaluated multiple classifiers under stratified CV, reaching 0.845 ROC-AUC with Random Forest.',
      'Addressed class imbalance (26.5% churn) using ROC-AUC, precision, recall, and F1.',
      'Integrated per-prediction SHAP explanations inside the Streamlit interface.',
    ],
    future: [
      'Expose the model via a FastAPI inference endpoint.',
      'Map top SHAP drivers to automated retention suggestions.',
      'Add probability calibration and drift checks.',
    ],
  },
]

export const navLinks = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contests', label: 'CP' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
