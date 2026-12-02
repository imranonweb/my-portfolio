import {
  SiReact, SiNextdotjs, SiTailwindcss,
  SiExpress, SiPostgresql, SiMongodb,
  SiSupabase, SiTypescript, SiJavascript, SiCplusplus,
  SiGit, SiPython, SiScikitlearn, SiPandas,
  SiPhp, SiMysql, SiHtml5, SiPostman, SiVercel, SiNodedotjs,
  SiJsonwebtokens, SiNumpy, SiShadcnui,
} from 'react-icons/si'
import { FaJava, FaCss3Alt, FaBrain, FaShieldHalved, FaCode } from 'react-icons/fa6'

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
  { value: '400+', label: 'Problems Solved' },
  { value: '4th & 7th', label: 'Onsite IDPCs' },
  { value: '3.54/4.00', label: 'CSE CGPA' },
  { value: '2★', label: 'CodeChef · GUCC Lead' },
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
  {
    metric: '400+',
    label: 'Problems Solved',
    detail: 'Solved across competitive programming platforms',
  },
  {
    metric: '4th & 7th',
    label: 'Onsite IDPCs',
    detail: 'Top placements in intra-department programming contests',
  },
  {
    metric: '2 IUPCs',
    label: 'Inter-University Contests',
    detail: 'Onsite team competition experience under time pressure',
  },
]

export const currently = [
  {
    label: 'Software Eng.',
    text: 'Building full-stack platforms with Next.js, React, TypeScript, Node.js, Express, and SQL/NoSQL databases',
  },
  {
    label: 'Thesis & ML',
    text: 'Conducting undergraduate thesis on LLM-based cybersecurity while exploring applied machine learning',
  },
  {
    label: 'Problem Solving',
    text: '400+ problems solved in C++, 2-Star on CodeChef, 2 IUPCs, and 4th & 7th in onsite IDPCs',
  },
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
    category: 'Programming Languages & CS Core',
    subtitle: 'Problem solving, competitive programming & academic foundation',
    tone: 'teal',
    items: [
      {
        name: 'JavaScript & TypeScript',
        icon: SiTypescript,
        color: '#4a9dff',
        note: 'Full-stack web apps, async workflows & strict type safety across PizzaHub and BazarDor',
      },
      {
        name: 'C++ & Data Structures / Algorithms',
        icon: SiCplusplus,
        color: '#2ad4c4',
        note: 'Primary problem-solving language — 400+ problems solved, 2 IUPCs & 4th/7th in IDPCs',
      },
      {
        name: 'Python, Java, PHP & SQL',
        icon: FaCode,
        color: '#ffd43b',
        note: 'ML experimentation, OOP coursework, server-side scripting & relational querying',
      },
      {
        name: 'OOP, DBMS & Leadership',
        icon: FaJava,
        color: '#ffb92e',
        note: 'Modular software design, schema normalization, teamwork & GUCC technical leadership',
      },
    ],
    chips: ['JavaScript', 'TypeScript', 'PHP', 'C++', 'Java', 'Python', 'SQL', 'DSA', 'OOP', 'DBMS', 'Problem Solving', 'Teamwork', 'Leadership'],
  },
  {
    category: 'Frontend Engineering',
    subtitle: 'Responsive, accessible & multi-role web interfaces',
    tone: 'vermilion',
    items: [
      {
        name: 'React.js & Next.js',
        icon: SiNextdotjs,
        color: '#f7eddb',
        note: 'App Router, Server/Client boundaries & role-based dashboards in PizzaHub and BazarDor',
      },
      {
        name: 'Tailwind CSS & shadcn/ui',
        icon: SiTailwindcss,
        color: '#38BDF8',
        note: 'Design systems, responsive layouts, accessible UI primitives & Bengali-friendly interfaces',
      },
      {
        name: 'HTML5 & CSS3',
        icon: SiHtml5,
        color: '#ff6b45',
        note: 'Semantic markup, modern CSS Grid/Flexbox & WCAG-conscious visual hierarchy',
      },
    ],
    chips: ['HTML5', 'CSS3', 'React.js', 'Next.js', 'Tailwind CSS', 'shadcn/ui'],
  },
  {
    category: 'Backend, Auth & Databases',
    subtitle: 'Role-scoped APIs, authentication, payments & persistence',
    tone: 'marigold',
    items: [
      {
        name: 'Node.js, Express.js & REST APIs',
        icon: SiNodedotjs,
        color: '#6cc24a',
        note: 'Multi-role backend services, cart/order pipelines & Stripe Checkout integration',
      },
      {
        name: 'JWT & Better Auth',
        icon: SiJsonwebtokens,
        color: '#ffb92e',
        note: 'Token verification, role-based access control & OAuth / email-password sessions',
      },
      {
        name: 'MongoDB, PostgreSQL, MySQL & Supabase',
        icon: SiMongodb,
        color: '#47c26b',
        note: 'Document modelling, relational schemas, aggregation & RLS-backed storage',
      },
    ],
    chips: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Better Auth', 'MongoDB', 'MySQL', 'PostgreSQL', 'Supabase'],
  },
  {
    category: 'ML Exploration, Security & Tooling',
    subtitle: 'ML enthusiast, LLM-based cybersecurity thesis & developer workflow',
    tone: 'magenta',
    items: [
      {
        name: 'Scikit-learn, XGBoost & SHAP',
        icon: SiScikitlearn,
        color: '#ff9f43',
        note: 'Model benchmarking (0.845 ROC-AUC Random Forest) & explainable predictions in ChurnIQ',
      },
      {
        name: 'Pandas & NumPy',
        icon: SiPandas,
        color: '#4dabf7',
        note: 'Tabular data cleaning, feature engineering & exploratory analysis',
      },
      {
        name: 'LLM-Based Cybersecurity',
        icon: FaShieldHalved,
        color: '#ff4d94',
        tag: 'Thesis',
        note: 'Undergraduate thesis exploring Large Language Models in cybersecurity workflows',
      },
      {
        name: 'Git, GitHub, Postman, VS Code & Vercel',
        icon: SiGit,
        color: '#ff6b45',
        note: 'Version control, API testing, daily development environment & cloud deployments',
      },
    ],
    chips: ['Scikit-learn', 'Pandas', 'NumPy', 'XGBoost', 'SHAP', 'Git', 'GitHub', 'Postman', 'VS Code', 'Vercel'],
  },
]

export const education = [
  {
    school: 'Green University of Bangladesh',
    degree: 'B.Sc. in Computer Science and Engineering',
    meta: 'Aug. 2023 – Present · Expected Graduation: Aug. 2027',
    thesis: 'Undergraduate Thesis: LLM-Based Cybersecurity',
    stamp: { label: 'CGPA', value: '3.54/4.00' },
  },
]

export const experience = [
  {
    role: 'Programming & Development Secretary (Lead)',
    org: 'Green University Computer Club (GUCC)',
    meta: '2026 – Present · Green University of Bangladesh',
    points: [
      'Led the planning and execution of the GUCC × Brain Station 23 Industry Visit 2026, coordinating participant selection, registration, communication, and event logistics.',
      'Contribute to the development and maintenance of the GUCC Website and support the club’s technical initiatives.',
      'Coordinate programming activities and technical initiatives to encourage student engagement and collaborative learning.',
    ],
  },
]

export const certifications = [
  {
    title: 'CSE Fundamentals with Phitron',
    issuer: 'Phitron',
    meta: 'Verified Credential · Core CS, C/C++, Data Structures & Algorithms',
    url: 'https://drive.google.com/file/d/1I9fSeCJPJh0tftJ7s65Cy3kwF9FZZtMO/view',
  },
]

export const languages = [
  { name: 'Bangla', level: 'Native' },
  { name: 'English', level: 'Professional Working Proficiency' },
  { name: 'Hindi', level: 'Conversational' },
]

export const projects = [
  {
    slug: 'pizzahub',
    name: 'PizzaHub',
    native: 'Pizza Ordering Platform',
    kind: 'Full-Stack Marketplace',
    tone: 'vermilion',
    image: '/projects/pizzahub.png',
    highlight: 'Customer, Vendor & Admin dashboards · Better Auth + JWT + Stripe Checkout',
    summary:
      'Full-stack marketplace connecting customers with local pizza vendors through multi-role dashboards, order tracking, and vendor subscriptions.',
    problem:
      'Local pizza vendors and hungry customers often rely on fragmented ordering channels without unified menu discovery, role-based store moderation, or transparent order tracking.',
    built:
      'Built a full-stack marketplace using Next.js, Node.js, and MongoDB with menu discovery, search, cart checkout, Cash on Delivery, order tracking, three role-based dashboards (Customer, Vendor, Admin), Better Auth with JWT verification, and Stripe Checkout for Premium vendor subscriptions.',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Better Auth', 'JWT', 'Stripe'],
    description:
      'PizzaHub is a multi-role pizza ordering marketplace connecting customers with local pizza vendors. Customers can browse menus, search items, manage carts, place Cash on Delivery orders, and track order progress in real time. Vendors manage menus and incoming orders from dedicated dashboards, while Admins handle platform-wide moderation, role-based access, and Premium vendor subscription upgrades powered by Stripe Checkout.',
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
      'Architected separate Customer, Vendor, and Admin dashboards with strict role-based access control and menu moderation workflows.',
      'Integrated Better Auth with JWT verification across separated Next.js client and Node.js/Express server deployments.',
      'Implemented Stripe Checkout subscription flows for Premium vendor tiers alongside Cash on Delivery customer order tracking.',
      'Built responsive menu discovery, live search, and cart state management backed by MongoDB.',
    ],
    future: [
      'Real-time WebSocket order status notifications for kitchens and customers.',
      'Delivery radius filtering and rider dispatch assignment.',
      'Vendor sales analytics with top-performing menu insights.',
    ],
  },
  {
    slug: 'bazardor',
    name: 'BazarDor',
    native: 'বাজার দর',
    kind: 'Full-Stack Web App',
    tone: 'marigold',
    image: '/projects/bazardor.png',
    highlight: 'Division-wise price exploration, comparisons & Bengali-friendly UI',
    summary:
      'Bangladesh-focused platform to explore daily commodity prices, compare rates across divisions, and monitor market trends.',
    problem:
      'Everyday shoppers in Bangladesh often lack a single, accessible place to check and compare daily retail commodity prices across divisions and market categories.',
    built:
      'Developed a Bangladesh-focused full-stack web application using Next.js, TypeScript, and MongoDB featuring category-based filtering, division-wise price exploration, price comparisons, and a responsive Bengali-friendly interface.',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Better Auth'],
    description:
      'BazarDor is a responsive, Bengali-friendly web platform built to explore daily commodity prices and monitor market trends across Bangladesh. Visitors can track price changes, filter essentials by category, explore division-wise minimum, maximum, and average rates, and compare prices cleanly across markets.',
    live: 'https://bazardor-amber.vercel.app',
    github: 'https://github.com/imranonweb/bazardor',
    repos: [{ label: 'GitHub', url: 'https://github.com/imranonweb/bazardor' }],
    metrics: [
      { label: 'Market Scope', value: 'Division-wise' },
      { label: 'Interface', value: 'Bangla-friendly' },
      { label: 'Stack', value: 'Next.js + TS' },
    ],
    challenges: [
      'Designed a responsive, Bengali-friendly interface with clear Bangla typography while keeping numeric price sorting and comparisons accurate.',
      'Implemented category-based filtering and division-wise price exploration across minimum, maximum, and average market rates.',
      'Structured Next.js App Router boundaries between Server Components for data fetching and Client Components for interactive comparisons.',
      'Integrated Better Auth with MongoDB Atlas persistence and reliable connection pooling.',
    ],
    future: [
      'Historical price trend charts across weeks and months.',
      'User watchlists and price-change alerts for staple commodities.',
      'Expanded district-level market coverage and offline-ready PWA caching.',
    ],
  },
  {
    slug: 'customer-churn-prediction',
    name: 'ChurnIQ',
    native: 'Customer Churn Prediction',
    kind: 'Applied ML & Explainable AI',
    tone: 'magenta',
    image: '/projects/churn.png',
    highlight: '0.845 ROC-AUC with Random Forest · Per-prediction SHAP explanations',
    summary:
      'ML application predicting telecom customer churn (0.845 ROC-AUC) with SHAP explainability for feature importance and individual outcomes.',
    problem:
      'Predicting customer churn is only actionable when retention teams can see both a reliable risk score and the exact drivers behind an individual customer’s churn prediction.',
    built:
      'Built an end-to-end ML application on the IBM Telco Customer Churn dataset (7,043 records), evaluated multiple classifiers to achieve 0.845 ROC-AUC with the selected Random Forest model, and integrated SHAP inside an interactive Streamlit web app.',
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP', 'Pandas', 'NumPy', 'Streamlit'],
    description:
      'ChurnIQ is an applied machine learning application trained and evaluated on the IBM Telco Customer Churn dataset. Multiple supervised classifiers were benchmarked under stratified cross-validation, achieving 0.845 ROC-AUC with the selected Random Forest model. SHAP is integrated to explain both global feature importance and individual customer prediction outcomes through an interactive Streamlit interface.',
    live: 'https://churniqwithai.streamlit.app/',
    github: 'https://github.com/imranonweb/customer-churn-prediction',
    repos: [{ label: 'GitHub', url: 'https://github.com/imranonweb/customer-churn-prediction' }],
    metrics: [
      { label: 'Best ROC-AUC', value: '0.845' },
      { label: 'Selected Model', value: 'Random Forest' },
      { label: 'Explainability', value: 'SHAP' },
    ],
    challenges: [
      'Evaluated multiple classifiers (Logistic Regression, Decision Tree, Random Forest, SVM, XGBoost) and achieved 0.845 ROC-AUC with Random Forest.',
      'Handled the 26.5% churn class imbalance using ROC-AUC, precision, recall, and F1 evaluation rather than accuracy alone.',
      'Built leakage-free preprocessing pipelines inside cross-validation folds to clean missing TotalCharges and encode features safely.',
      'Integrated SHAP to surface both global feature importance and per-customer prediction explanations in Streamlit.',
    ],
    future: [
      'Expose the inference pipeline via a FastAPI REST endpoint for external apps.',
      'Map top SHAP churn drivers to suggested retention interventions.',
      'Add probability calibration checks and input drift monitoring.',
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
