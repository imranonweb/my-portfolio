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
  handle: 'imranonweb',
  designation: 'Full-Stack Software Engineer',
  headline: 'Full-Stack Software Engineer',
  tagline: 'I build web applications that solve real problems.',
  availability: 'Open for opportunities',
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

export const heroStats = [
  { target: 400, suffix: '+', label: 'Problems Solved' },
  { text: 'Dean’s List', label: 'Fall 2023 Honor' },
]

export const aboutPillars = [
  'Software Engineer',
  'Competitive Programmer',
  'Leadership',
  'LLM-Based Security Researcher',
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
  { icon: 'code', label: 'Development', text: 'Next.js, React, TypeScript, Node.js, PostgreSQL & MongoDB' },
  { icon: 'trophy', label: 'Algorithms', text: '400+ solved · 2 onsite IUPCs · 4th & 7th IDPCs' },
  { icon: 'shield', label: 'Thesis', text: 'LLM-based cybersecurity · Applied ML' },
]

export const marqueeSkills = [
  'C11',
  'WebAssembly',
  'TypeScript',
  'JavaScript',
  'Next.js',
  'React.js',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'MongoDB',
  'MySQL',
  'Supabase',
  'Tailwind CSS',
  'Better Auth',
  'JWT',
  'Python',
  'Scikit-learn',
  'XGBoost',
  'SHAP',
  'C++',
  'Java',
]

export const skills = [
  {
    category: 'Frontend',
    span: 'bento-5',
    tone: 'vermilion',
    tiles: [
      { name: 'Next.js', icon: SiNextdotjs, color: '#f5ecd8' },
      { name: 'React.js', icon: SiReact, color: '#61dafb' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'shadcn/ui', icon: SiShadcnui, color: '#f5ecd8' },
      { name: 'HTML5', icon: SiHtml5, color: '#e86246' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#5ba4f5' },
    ],
  },
  {
    category: 'Backend, Auth & Data',
    span: 'bento-7',
    tone: 'marigold',
    tiles: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#6cc24a' },
      { name: 'Express.js', icon: SiExpress, color: '#f5ecd8' },
      { name: 'REST APIs', icon: FaPlug, color: '#f4b740' },
      { name: 'Better Auth', icon: FaKey, color: '#2dc4b6' },
      { name: 'JWT', icon: SiJsonwebtokens, color: '#e06094' },
      { name: 'MongoDB', icon: SiMongodb, color: '#4ec970' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#73a8eb' },
      { name: 'MySQL', icon: SiMysql, color: '#58b4fa' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ecf8e' },
    ],
  },
  {
    category: 'Languages & CS Core',
    span: 'bento-5',
    tone: 'teal',
    tiles: [
      { name: 'TypeScript', icon: SiTypescript, color: '#559ff5' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f2d949' },
      { name: 'C / C++', icon: SiCplusplus, color: '#2dc4b6' },
      { name: 'Python', icon: SiPython, color: '#f5d04c' },
      { name: 'Java', icon: FaJava, color: '#f4b740' },
      { name: 'PHP', icon: SiPhp, color: '#949ec9' },
      { name: 'SQL', icon: FaDatabase, color: '#73a8eb' },
    ],
    tags: ['DSA', 'OOP', 'DBMS', 'WASM', 'Leadership'],
  },
  {
    category: 'ML, Security & Tools',
    span: 'bento-7',
    tone: 'magenta',
    tiles: [
      { name: 'Scikit-learn', icon: SiScikitlearn, color: '#f29f4b' },
      { name: 'XGBoost', icon: FaBrain, color: '#e06094' },
      { name: 'SHAP', icon: FaCubes, color: '#2dc4b6' },
      { name: 'Pandas', icon: SiPandas, color: '#5ba4f5' },
      { name: 'NumPy', icon: SiNumpy, color: '#73a8eb' },
      { name: 'Git', icon: SiGit, color: '#e86246' },
      { name: 'GitHub', icon: SiGithub, color: '#f5ecd8' },
      { name: 'Postman', icon: SiPostman, color: '#f27441' },
      { name: 'VS Code', icon: FaTerminal, color: '#559ff5' },
      { name: 'Vercel', icon: SiVercel, color: '#f5ecd8' },
    ],
    highlight: {
      icon: FaShieldHalved,
      label: 'Thesis',
      value: 'LLM-Based Cybersecurity',
    },
  },
]

export const awards = [
  {
    title: 'Dean’s List of Meritorious Students',
    issuer: 'Green University of Bangladesh · Faculty of Science & Engineering',
    meta: 'Fall 2023 · Outstanding Academic Performance',
    url: 'https://drive.google.com/file/d/1_OIfM_4OMbgQhiPYT7tAdbqFlQfGnjEb/view',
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
    slug: 'os-lab-studio',
    index: '01',
    span: 'bento-7',
    flagship: true,
    category: 'systems',
    name: 'OS Lab Studio',
    native: 'OS Concepts Simulator',
    kind: 'C11 + WASM',
    tone: 'teal',
    image: '/projects/OS_Lab_Studio.png',
    highlight: '10 OS Algorithms · C11 → WebAssembly',
    summary:
      'Browser-native OS simulator compiling C11 algorithms to WebAssembly with interactive Gantt playback and explainers.',
    problem:
      'Students struggle to bridge textbook OS scheduling and memory formulas with how algorithms actually make decisions tick by tick.',
    constraints: [
      'Run pure C11 simulation logic directly in the browser with zero server round-trips or backend hosting.',
      'Guarantee deterministic parity between native C11 unit tests and the compiled WebAssembly binary.',
      'Keep interactive playback smooth across up to 64 processes/partitions, 256 page references, and 16 frames.',
    ],
    architecture: [
      'Pure C11 algorithm core covering CPU Scheduling (FCFS, SJF, Priority, RR), Fixed-Partition Memory (First/Best/Worst Fit), and Paging (FIFO, LRU, Optimal).',
      'Flat typed-array ABI bridge compiled via Emscripten (`os_engine.wasm`) consumed by a static Next.js 15 + TypeScript interface.',
      'Automated golden-output parity pipeline (`dump_parity.c` + Vitest) validating WASM traces against native C11 builds.',
    ],
    outcomes: [
      'Shipped 10 interactive algorithms with animated Gantt charts, memory maps, Belady’s Anomaly preset, and 0.5x–4x playback.',
      'Added a side-by-side Comparison Lab using Recharts plus trace-derived "Why This Happened" candidate explanations and CSV/JSON exports.',
      'Verified across 16 native C11 unit tests and automated Native-vs-WASM Vitest parity suites.',
    ],
    built:
      'Built a static Next.js 15 interface powered by a pure C11 simulation engine compiled to WebAssembly via Emscripten, covering 10 algorithms with Gantt playback, comparison charts, and CSV/JSON exports.',
    stack: ['C11', 'WebAssembly', 'Emscripten', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Vitest'],
    description:
      'OS Lab Studio runs discrete-time CPU Scheduling, Memory Management, and Page Replacement directly in the browser with no backend required, backed by native-vs-WASM golden parity tests.',
    live: 'https://os-lab-studio.vercel.app/',
    github: 'https://github.com/imranonweb/OS_Lab_Studio',
    repos: [{ label: 'GitHub', url: 'https://github.com/imranonweb/OS_Lab_Studio' }],
    metrics: [
      { label: 'Core Engine', value: 'C11 + WASM' },
      { label: 'Algorithms', value: '10 Interactive' },
      { label: 'Verification', value: 'Native Parity' },
    ],
    challenges: [
      'Designed a flat typed-array ABI bridge via Emscripten to pass inputs and traces cleanly between C11 and TypeScript.',
      'Built automated golden-output parity tests (Vitest) verifying WebAssembly results match native C11 unit tests.',
      'Synchronized animated Gantt charts, fixed-partition maps, and frame matrices with trace-derived explanations.',
    ],
    future: [
      'Add preemptive CPU scheduling modes (SRTF and Preemptive Priority).',
      'Expand memory simulations to dynamic partitioning with external fragmentation and compaction.',
      'Add disk scheduling algorithms (SCAN, C-SCAN, LOOK) to the simulator and Comparison Lab.',
    ],
  },
  {
    slug: 'pizzahub',
    index: '02',
    span: 'bento-5',
    flagship: true,
    category: 'fullstack',
    name: 'PizzaHub',
    native: 'Pizza Marketplace',
    kind: 'Full-Stack',
    tone: 'vermilion',
    image: '/projects/pizzahub.png',
    highlight: '3 Role Portals · JWT + Stripe',
    summary:
      'Multi-role food marketplace with live order tracking, Better Auth JWT, and Stripe Checkout.',
    problem:
      'Local pizza vendors and customers lack a unified ordering platform with menu discovery, role-based moderation, and transparent order states.',
    constraints: [
      'Strictly isolate Customer, Vendor, and Admin data and mutations across separate Next.js client and Node.js API deployments.',
      'Support Cash on Delivery order lifecycles alongside recurring Stripe Checkout vendor subscriptions.',
      'Validate Better Auth sessions reliably via stateless JWT verification on the Express API.',
    ],
    architecture: [
      'Decoupled Next.js frontend and Node.js/Express REST backend backed by MongoDB schemas for menus, carts, orders, and vendor tiers.',
      'Role-scoped middleware enforcing Customer, Vendor, and Admin authorization via Better Auth + JWT tokens.',
      'Stripe Checkout integration powering Premium vendor upgrades alongside real-time COD order fulfillment states.',
    ],
    outcomes: [
      'Delivered end-to-end discovery, cart checkout, and order tracking for customers plus dedicated Vendor fulfillment and Admin moderation consoles.',
      'Separated client and server codebases cleanly for independent Vercel/cloud deployment.',
      'Eliminated cross-role privilege leaks through centralized route-level JWT role guards.',
    ],
    built:
      'Built a Next.js, Node.js, and MongoDB marketplace featuring menu search, cart checkout, Cash on Delivery, Customer/Vendor/Admin dashboards, Better Auth with JWT verification, and Stripe Checkout.',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Better Auth', 'JWT', 'Stripe'],
    description:
      'PizzaHub connects customers with local pizza vendors through role-scoped Customer, Vendor, and Admin dashboards with Cash on Delivery tracking and Stripe Checkout.',
    live: 'https://pizzahub-client-murex.vercel.app/',
    github: 'https://github.com/imranonweb/pizzahub-client',
    repos: [
      { label: 'Client', url: 'https://github.com/imranonweb/pizzahub-client' },
      { label: 'Server', url: 'https://github.com/imranonweb/pizzahub-server' },
    ],
    metrics: [
      { label: 'Architecture', value: 'Client + Server' },
      { label: 'Access Control', value: '3 Role Portals' },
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
    slug: 'ehealth',
    index: '03',
    span: 'bento-4',
    flagship: true,
    category: 'fullstack',
    name: 'E-Health',
    native: 'Medical Records',
    kind: 'PostgreSQL RLS',
    tone: 'teal',
    image: '/projects/ehealth.png',
    highlight: '4 Roles · Database RLS',
    summary:
      'Unified clinical timeline with database-enforced PostgreSQL Row-Level Security across 4 roles.',
    problem:
      'Patient histories are fragmented across paper prescriptions and disconnected clinics, making secure longitudinal clinical review difficult.',
    constraints: [
      'Enforce privacy at the database layer so unauthorized roles cannot query sensitive clinical rows even if client checks are bypassed.',
      'Store diagnostic scans and medical PDFs privately with scoped signed access rather than public URLs.',
      'Unify prescriptions, lab reports, and hospital admissions into a single chronological patient timeline.',
    ],
    architecture: [
      'React 19 + Vite + React Router v7 client connected directly to Supabase Auth, PostgreSQL, and Storage.',
      'Granular PostgreSQL Row-Level Security (RLS) policies scoped across four distinct roles: Patient, Doctor, Diagnostic Lab, and Hospital.',
      'Private Supabase Storage buckets isolating uploaded lab reports and prescriptions per authorized relationship.',
    ],
    outcomes: [
      'Shipped 4 dedicated role dashboards backed by zero-trust PostgreSQL RLS rules.',
      'Gave patients a single chronological clinical record covering prescriptions, diagnostic reports, and admissions.',
      'Secured sensitive document uploads inside private storage buckets with authenticated access.',
    ],
    built:
      'Built a multi-role clinical record app with React 19, Vite, React Router v7, and Supabase enforcing PostgreSQL Row-Level Security across four provider roles.',
    stack: ['React 19', 'Vite', 'React Router v7', 'Supabase', 'PostgreSQL (RLS)'],
    description:
      'E-Health gives every patient a chronological medical timeline while enforcing role-scoped access for patients, doctors, diagnostic labs, and hospitals backed by PostgreSQL RLS.',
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
    index: '04',
    span: 'bento-4',
    flagship: true,
    category: 'ml',
    name: 'ChurnIQ',
    native: 'Churn Prediction',
    kind: 'Applied ML',
    tone: 'magenta',
    image: '/projects/churn.png',
    highlight: '0.845 ROC-AUC · SHAP',
    summary:
      'Telco churn classifier (Random Forest, 0.845 ROC-AUC) with live per-customer SHAP drivers.',
    problem:
      'Retention teams cannot act on a black-box churn probability without knowing which specific factors push an individual customer to leave.',
    constraints: [
      'Handle severe class imbalance (26.5% churn rate) on the IBM Telco dataset without optimizing for misleading accuracy.',
      'Compare multiple model families fairly under identical stratified cross-validation splits.',
      'Deliver both global feature importance and per-prediction SHAP explanations inside an interactive web app.',
    ],
    architecture: [
      'Reproducible Scikit-learn preprocessing pipeline paired with stratified cross-validation benchmarking across classifiers including Random Forest and XGBoost.',
      'Tree-based SHAP explainer computing individual feature attributions for every live customer prediction.',
      'Interactive Streamlit frontend allowing real-time customer parameter tuning and instant risk + driver visualization.',
    ],
    outcomes: [
      'Achieved 0.845 ROC-AUC with the selected Random Forest model evaluated across ROC-AUC, precision, recall, and F1.',
      'Surfaced transparent per-customer risk drivers so stakeholders can inspect why each prediction fired.',
      'Deployed publicly on Streamlit Community Cloud with complete source and evaluation workflow.',
    ],
    built:
      'Benchmarked multiple classifiers on the IBM Telco dataset (achieving 0.845 ROC-AUC with Random Forest) and shipped an interactive Streamlit app with SHAP explanations.',
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP', 'Pandas', 'NumPy', 'Streamlit'],
    description:
      'ChurnIQ predicts telecom customer churn on the IBM Telco dataset using stratified cross-validation (0.845 ROC-AUC) and explains global and individual outcomes via SHAP.',
    live: 'https://churniqwithai.streamlit.app/',
    github: 'https://github.com/imranonweb/customer-churn-prediction',
    repos: [{ label: 'GitHub', url: 'https://github.com/imranonweb/customer-churn-prediction' }],
    metrics: [
      { label: 'Best ROC-AUC', value: '0.845' },
      { label: 'Selected Model', value: 'Random Forest' },
      { label: 'Explainability', value: 'SHAP XAI' },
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
  {
    slug: 'bazardor',
    index: '05',
    span: 'bento-4',
    flagship: false,
    category: 'fullstack',
    name: 'BazarDor',
    native: 'বাজার দর',
    kind: 'Web App',
    tone: 'marigold',
    image: '/projects/bazardor.png',
    highlight: 'Division Rates · Bangla UI',
    summary:
      'Bangladesh essential commodity price tracker with category filters and regional comparisons.',
    problem:
      'Shoppers across Bangladesh lack a single accessible place to inspect and compare daily retail staple prices across divisions.',
    constraints: [
      'Pair clean Bengali-first readability with accurate numeric price sorting and division comparisons.',
      'Keep filtering responsive across categories and regions on mobile connections.',
      'Manage authenticated data workflows cleanly with Better Auth and MongoDB Atlas.',
    ],
    architecture: [
      'Next.js App Router + TypeScript application splitting Server data loading from interactive Client filter controls.',
      'MongoDB Atlas persistence storing commodity entries with division-level min, max, and average pricing.',
      'Better Auth authentication with a Tailwind CSS mobile-first layout.',
    ],
    outcomes: [
      'Shipped a live Bangla-friendly commodity tracker covering division-wise essential market rates.',
      'Enabled instant category filtering and side-by-side regional price comparisons.',
      'Deployed continuously on Vercel with full TypeScript safety.',
    ],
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
      { label: 'Interface', value: 'Bangla-first' },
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
]

export const navLinks = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contests', label: 'CP' },
  { id: 'contact', label: 'Contact' },
]
