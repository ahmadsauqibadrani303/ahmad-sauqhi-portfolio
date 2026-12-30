export type DocCategory =
  | 'All'
  | 'Achievements'
  | 'Engineering & AI'
  | 'Hardware & Robotics'
  | 'Data & Research'
  | 'Leadership & Community';

export type PortraitBlendMode = 'cutout' | 'mist' | 'silhouette';

export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
  kind?: 'image' | 'video';
  poster?: string;
}

export interface PersonalPhotoItem {
  id: string;
  src: string;
  title: string;
  context: string;
  period: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  num: string;
  shortLabel: string;
  title: string;
  category: Exclude<DocCategory, 'All'>;
  role: string;
  teamScope: string;
  period: string;
  durationBadge: string;
  labelColor: string;
  logo?: string;
  summary: string;
  problem: string;
  architecture: string[];
  whatIDid: string[];
  challengesAndSolutions: string;
  deliverables: string[];
  outcome: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  repoUrl?: string;
  previewImage?: string;
  gallery?: MediaAsset[];
}

export interface AchievementItem {
  id: string;
  title: string;
  awardBadge: string;
  issuer: string;
  period: string;
  certificateNo?: string;
  role: string;
  logo?: string;
  proofImage: string;
  proofCaption: string;
  summary: string;
  highlights: string[];
  partners?: string[];
  docId: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  scopeBadge: string;
  type: 'Work' | 'Organization' | 'Community';
  logo?: string;
  summary: string;
  highlights: string[];
  impact: string;
}

export interface DocumentationItem {
  id: string;
  title: string;
  organization: string;
  category: Exclude<DocCategory, 'All'>;
  role: string;
  period: string;
  location: string;
  context: string;
  summary: string;
  whatIDid: string[];
  deliverables: string[];
  outcome: string;
  tools: string[];
  media: MediaAsset[];
  placeholderNote?: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  appliedIn: string;
  items: { name: string; usage: string }[];
}

export const PROFILE = {
  archiveTag: 'ARCHIVE VOL. 01 · IPB AI',
  editionLabel: 'PORTFOLIO',
  editionSub: '2026 EDITION',
  name: 'Ahmad Sauqhi Badrani',
  shortUpper: 'AHMAD SAUQHI BADRANI',
  availability: 'OPEN FOR INTERNSHIP • AI · SWE · DATA',
  targetRoles: [
    'Software Engineer Intern',
    'AI Engineer Intern',
    'Data Analyst Intern',
    'Data Engineer Intern',
  ],
  coverSubtitle:
    'Fifth-semester Artificial Intelligence undergraduate at IPB University. Press the vinyl disc beside me to explore my full background, engineering builds, awards, and field documentation.',
  aboutGreeting: "Hi, I'm Ahmad Sauqhi Badrani",
  aboutBio:
    'I am a fifth-semester Artificial Intelligence undergraduate at IPB University (Bogor / Kabupaten Agam, West Sumatra). I lead engineering builds from spatial AI WebGIS apps (SAFRONS) and multi-city MSME data quality control at Rapido Research to autonomous competition robots, award-winning business plans (SiBar · PIMPI 2025), and regional outreach supported by institutional partners.',
  university: 'IPB University (Institut Pertanian Bogor)',
  degree: 'B.S. Artificial Intelligence (Semester 5)',
  studyPeriod: 'Aug 2024 – Expected 2028',
  cohortTag: 'AI UNDERGRAD',
  coursework: [
    'Machine Learning',
    'Data Structures & Algorithms',
    'Database Systems',
    'Spatial Data Analysis',
    'Embedded Systems & Robotics',
  ],
  languages: ['Indonesian (Native)', 'English (Professional Working Proficiency)'],
  location: 'Bogor / Kabupaten Agam, Indonesia',
  email: 'ahmadsauqibadrani@gmail.com',
  phone: '+62 812-7565-276',
  githubUrl: 'https://github.com/ahmadsauqibadrani303',
  githubHandle: '@ahmadsauqibadrani303',
  cvUrl: '/CV_Ahmad_Sauqhi_Badrani.docx',
  cutoutPortraitUrl: '/docs/sauqhi-cutout.png',
  studioPortraitUrl: '/docs/profile-studio.jpg',
};

export const HERO_STATS = [
  {
    value: '191',
    label: 'Soil Polygons',
    accent: '#c6d6e4',
  },
  {
    value: '20 Cities',
    label: 'Data QC Audit',
    accent: '#d8c7b8',
  },
  {
    value: '2× 3rd',
    label: 'Robot & PIMPI',
    accent: '#9cb7cc',
  },
  {
    value: 'Best OMDA',
    label: 'Rookie Star',
    accent: '#b8c9d9',
  },
];

export const PERSONAL_PHOTOS: PersonalPhotoItem[] = [
  {
    id: 'studio-full',
    src: '/docs/profile-studio.jpg',
    title: 'Studio Portrait — AI Cohort (SORA)',
    context: 'Personal Profile · IPB University',
    period: '2026',
    caption: 'Studio portrait wearing the navy AI Cohort jacket ("Sauqhi / SORA").',
  },
  {
    id: 'omda-winner',
    src: '/docs/exploring-omda-award.jpg',
    title: 'Best OMDA Rookie Star Awardee',
    context: 'Exploring IPB · IPMM Bogor',
    period: '2026',
    caption:
      'Holding the Best OMDA Rookie Star (Rp 1,500,000) recognition plaque for IGTS × Exploring IPB Regional Bukittinggi.',
  },
  {
    id: 'mayor-audience',
    src: '/docs/exploring-mayor-audience.jpg',
    title: 'Audience with Mayor of Bukittinggi',
    context: 'Exploring IPB Bukittinggi · Institutional Support',
    period: '2026',
    caption:
      'Official institutional audience with the Mayor of Bukittinggi (Wali Kota Bukittinggi) securing regional support for IGTS × Exploring IPB.',
  },
  {
    id: 'robotics-lab',
    src: '/docs/robot-team.jpg',
    title: 'Autonomous Robotics Hardware Lab',
    context: 'Wheeled Robot Competition · AI Cohort',
    period: '2025',
    caption:
      'With my teammate in the hardware lab holding our completed ultrasonic & L298N labyrinth robot.',
  },
  {
    id: 'rapido-sprint',
    src: '/docs/rapido-qc-session.jpg',
    title: 'Project Elephant Data QC Sprint',
    context: 'Rapido Research · 20 Cities',
    period: '2025 – 2026',
    caption:
      'Auditing multi-city MSME datasets alongside the Rapido QC team with the city & validation code whiteboard.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'safrons',
    num: '01',
    shortLabel: 'SAFRONS',
    title: 'SAFRONS — Smart Agriculture & Fertilizer Recommendation System',
    category: 'Engineering & AI',
    role: 'Project Leader & Full-Stack Developer',
    teamScope: 'Team CAPS-32 · Faculty Capstone Project (IPB University)',
    period: '2025 – 2026',
    durationBadge: '191 Polygons',
    labelColor: '#c6d6e4',
    logo: '/docs/logo-safrons.png',
    summary:
      'Faculty-assigned Computer Science / AI capstone project (Team CAPS-32)—mapping 191 Bogor soil polygons into AI fertility zones with pH/N/P/K inspection, physical soil profiles, and Liebig’s Law crop & fertilizer recommendations (S1/S2/S3/N).',
    problem:
      'Conventional fertilizer recommendations apply uniform assumptions across farms instead of modeling localized soil nutrient variation (pH, N, P, K, slope, and texture) across spatial land polygons.',
    architecture: [
      'Frontend WebGIS (React 19 + TypeScript + Vite + Tailwind + Leaflet): Multi-page platform (Beranda, Peta, Tersimpan, Tentang, Glosarium) rendering 191 interactive Bogor polygons color-coded by AI Soil Fertility Zones.',
      'Informasi Lahan Inspector: Side drawer inspecting real-time pH, Nitrogen (N), Phosphorus (P), Potassium (K) grades, classification series, slope gradient, soil texture, and commodity suitability (e.g., Jagung — S1 Sangat Sesuai).',
      'Backend & Spatial AI Engine (FastAPI + SQLAlchemy + PostgreSQL/PostGIS): K-Means fertility zoning paired with Liebig’s Law limiting-factor evaluation (S1, S2, S3, N) and confidence scoring.',
      'Cloud & Faculty Evaluation: Deployed across Vercel & Supabase with saved-parcel bookmarks and expert-review workflows for IPB University lecturers.',
    ],
    whatIDid: [
      'Led full-stack technical architecture and core implementation for Team CAPS-32 from faculty problem brief through production demo and lecturer presentation.',
      'Built the interactive Leaflet spatial dashboard, AI fertility zone legend (High / Medium / Low fertility), and Informasi Lahan NPK + commodity suitability drawer in React 19 & TypeScript.',
      'Implemented the FastAPI + PostGIS backend and hybrid recommendation engine combining K-Means soil clustering with Liebig’s Law suitability tiers and confidence scoring.',
      'Configured serverless cloud deployment on Vercel & Supabase and accelerated full-stack delivery with Antigravity AI-assisted workflows.',
    ],
    challengesAndSolutions:
      'Bridging spatial PostGIS polygon geometry with explainable agronomic rules required keeping recommendations transparent for farmers and faculty—solved by pairing unsupervised K-Means zones with explicit NPK grades, physical soil metadata, and Liebig limiting-factor reasoning.',
    deliverables: [
      'Interactive 191-polygon Bogor WebGIS dashboard (Beranda, Peta, Tersimpan, Glosarium)',
      'Hybrid K-Means + Liebig S1/S2/S3/N FastAPI & PostGIS engine',
      'Production Vercel/Supabase deployment & public GitHub repo (Team CAPS-32)',
    ],
    outcome:
      'Delivered a production-deployed full-stack WebGIS platform classifying 191 Bogor soil polygons into explainable AI fertility zones and crop/fertilizer recommendations for faculty capstone evaluation.',
    metrics: [
      { label: 'Spatial Coverage', value: '191 Polygons' },
      { label: 'Suitability Classes', value: 'S1 / S2 / S3 / N' },
      { label: 'Capstone Team', value: 'CAPS-32 (Lead)' },
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Leaflet',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL / PostGIS',
      'K-Means',
    ],
    repoUrl: 'https://github.com/ahmadsauqibadrani303/jubilant-palm-tree',
    previewImage: '/docs/safrons-dashboard-map.jpg',
    gallery: [
      {
        src: '/docs/safrons-dashboard-map.jpg',
        alt: 'SAFRONS interactive Bogor AI soil fertility WebGIS dashboard',
        caption:
          'Interactive WebGIS Dashboard (/dashboard): 191 Bogor soil polygons colored by AI Fertility Zones alongside the Informasi Lahan panel (pH, N, P, K, slope, texture, and S1 commodity suitability).',
      },
      {
        src: '/docs/safrons-landing.jpg',
        alt: 'SAFRONS Smart Agriculture and Fertilizer Recommendation System landing page',
        caption:
          'SAFRONS Landing Page (Beranda) with clean agricultural UI leading into the spatial dashboard and system glossary.',
      },
      {
        src: '/docs/safrons-about-team.jpg',
        alt: 'Tentang SAFRONS and CAPS-32 developer team page',
        caption:
          'Tentang SAFRONS (/about): Faculty Capstone Project overview developed by Team CAPS-32 (IPB University) with GitHub contributor links.',
      },
    ],
  },
  {
    id: 'labyrinth-robot',
    num: '02',
    shortLabel: 'ROBOTICS',
    title: 'Autonomous Line & Wall-Follower Labyrinth Robot',
    category: 'Hardware & Robotics',
    role: 'Project Leader & Embedded Programmer',
    teamScope: 'Kelompok 10 · AI Cohort Competition',
    period: '2025',
    durationBadge: '3rd Place',
    labelColor: '#d8c7b8',
    summary:
      'Autonomous wheeled robot engineered for IPB’s AI Cohort competition, navigating a multi-zone color-tile labyrinth under strict timed rules.',
    problem:
      'Navigating tight wooden labyrinth corridors with 90-degree turns and color-tile objectives demands noise-tolerant ultrasonic sensing and responsive motor control.',
    architecture: [
      'Sensing Array: Multi-angle front & side ultrasonic distance sensors calibrated for tight corridor wall clearance.',
      'Actuation Layer: L298N dual H-bridge motor driver powering twin DC geared wheels via PWM speed modulation.',
      'Control Logic: Embedded C++ state machine combining wall-following distance PID/thresholds, corner-turn timing, and obstacle recovery.',
    ],
    whatIDid: [
      'Directed mechanical & electrical hardware assembly: chassis layout, microcontroller wiring, L298N driver, and ultrasonic sensor placement.',
      'Wrote and tuned Embedded C++ autonomous navigation algorithms for smooth wall-following and sharp corridor turns.',
      'Coordinated iterative track calibration sessions and managed live timed competition runs for Kelompok 10.',
    ],
    challengesAndSolutions:
      'Sensor noise at diagonal walls caused early drift during test runs—resolved by filtering distance readings and tuning differential wheel PWM speeds for crisp 90-degree turns.',
    deliverables: [
      'Fully wired autonomous wheeled robot prototype',
      'Calibrated Embedded C++ navigation firmware',
      'Official Full Misi completion on competition track',
    ],
    outcome:
      'Completed all mission checkpoints (Full Misi) on the official live leaderboard and won 3rd Place out of all competing AI student teams.',
    metrics: [
      { label: 'Placement', value: '3rd Place' },
      { label: 'Run Status', value: 'Full Misi' },
      { label: 'Team Unit', value: 'Kelompok 10' },
    ],
    stack: ['Embedded C++', 'Arduino', 'Ultrasonic Sensors', 'L298N Motor Driver', 'Control Logic'],
    previewImage: '/docs/robot-hardware.jpg',
    gallery: [
      {
        src: '/docs/robot-hardware.jpg',
        alt: 'Close-up of wheeled robot hardware',
        caption: 'Hardware assembly: ultrasonic sensors, L298N motor driver, and microcontroller wiring.',
      },
      {
        src: '/docs/robot-arena-run.jpg',
        alt: 'Robot running inside competition labyrinth',
        caption: 'Live timed navigation test inside the color-tile labyrinth track.',
      },
      {
        src: '/docs/robot-leaderboard.jpg',
        alt: 'Competition leaderboard rank 3',
        caption: 'Official live leaderboard displaying Kelompok 10 at Rank 3 (Full Misi).',
      },
      {
        src: '/docs/robot-arena-overview.jpg',
        alt: 'Competition arena overview',
        caption: 'Full overview of the IPB AI Cohort Wheeled Robot Competition arena.',
      },
      {
        src: '/docs/robot-team.jpg',
        alt: 'Team holding competition robot',
        caption: 'Lab portrait holding the competition-ready autonomous robot.',
      },
    ],
  },
  {
    id: 'pimpi-bpc',
    num: '03',
    shortLabel: 'SIBAR · PIMPI',
    title: 'SiBar — Savory Local-Food Snack Bar (PIMPI IPB 2025)',
    category: 'Achievements',
    role: 'CFO & Product Prototype QC / Ideation',
    teamScope: 'PIMPI 2025 Business Plan Competition · FORCES IPB',
    period: 'Mar – Aug 2025',
    durationBadge: '3rd Winner',
    labelColor: '#b8c9d9',
    logo: '/docs/logo-sibar.png',
    summary:
      'Award-winning agri-food venture concept fusing Indonesian sticky rice (beras ketan) and beef meatballs (bakso sapi) into a portable savory-spicy snack bar (10.5 × 3.5 cm), winning 3rd Place at PIMPI 2025.',
    problem:
      'Active students and young professionals lack practical, nutrient-dense local savory snacks—most ready-to-eat bars are sweet imported options that overlook local farmers, livestock breeders, and Nusantara flavors.',
    architecture: [
      'Product Innovation (SiBar): World-first sticky rice & beef meatball snack bar infused with local spices (Original, Rendang, Balado), BPOM-compliant natural preservatives, and airtight vacuum packaging.',
      '11-Step Production Workflow: Rice soaking & steaming → spiced coconut milk blending → meatball mixing → 10.5 × 3.5 cm bar molding → half-dry deep frying → cooling → vacuum sealing & storage.',
      'Business & Financial Model (CFO): Structured CAPEX (bar machinery, vacuum sealer, packaging/branding, BPOM/trademark) & OPEX (fixed overhead + variable ingredient/packaging/logistics/marketing), backed by BPS 2025 TAM/SAM/SOM sizing.',
      'Omnichannel Distribution: Shopee/Tokopedia marketplaces, TikTok/Instagram/WhatsApp direct sales, campus resellers, culinary pop-ups, and local farmer/MSME sourcing.',
    ],
    whatIDid: [
      'Served as Chief Financial Officer (CFO) in the SiBar founding team, modeling complete CAPEX, Fixed/Variable OPEX, and revenue streams across direct, reseller, pre-order, and retail channels.',
      'Quantified market opportunity using BPS 2025 data (284.43M pop.): TAM 40M active youth snackers (age 15–35), SAM 3M across 6 major cities (Jabodetabek, Bandung, Surabaya, Yogyakarta, Medan, Makassar), and SOM 30,000 repeat buyers.',
      'Co-designed the product concept, 9-pillar Business Model Canvas, and 11-step standardized production flow for consistent 10.5 × 3.5 cm vacuum-packed bars.',
      'Executed prototype quality control (QC) prior to final PIMPI judging—verifying flavor balance, texture durability, packaging seal integrity, and alignment between pitch financials and physical prototype.',
    ],
    challengesAndSolutions:
      'Turning freshly cooked sticky rice and beef meatballs into a shelf-stable portable bar without sacrificing authentic savory texture required pairing half-dry deep frying with BPOM-compliant natural preservatives and vacuum-sealed pouches verified through structured QC checks.',
    deliverables: [
      'Official 3rd Winner Certificate (No. 099/A.1/PIMPI/FORCES/VIII/2025)',
      'SiBar Brand Identity, Logo & 9-Pillar Business Model Canvas',
      'CAPEX/OPEX Financial Plan, TAM/SAM/SOM Sizing & 11-Step Production SOP',
      'QC-verified physical SiBar prototype & competition pitch deck',
    ],
    outcome:
      'Awarded 3rd Winner in Business Plan Competition at Pekan Inovasi Mahasiswa Pertanian Indonesia (PIMPI) 2025 (“Agrointegration to Achieve Empowered Agriculture”), FORCES IPB University.',
    metrics: [
      { label: 'Award', value: '3rd Winner' },
      { label: 'TAM / SAM / SOM', value: '40M / 3M / 30K' },
      { label: 'Role', value: 'CFO & Proto QC' },
    ],
    stack: ['Financial Modeling', 'Business Model Canvas', 'Prototype QC', 'Market Sizing (BPS)', 'Product Ideation'],
    previewImage: '/docs/pimpi-certificate.jpg',
    gallery: [
      {
        src: '/docs/pimpi-certificate.jpg',
        alt: 'Official PIMPI 2025 3rd Winner Certificate of Award',
        caption:
          'Official Certificate of Award (No. 099/A.1/PIMPI/FORCES/VIII/2025) — 3rd Winner in Business Plan Competition, PIMPI 2025, FORCES IPB University.',
      },
      {
        src: '/docs/logo-sibar.png',
        alt: 'SiBar Official Brand Logo',
        caption:
          'SiBar — Official brand mark for Inovasi Snack Bar Pedas-Gurih Berbasis Pangan Lokal.',
      },
      {
        src: '/docs/pimpi-sibar-bmc.jpg',
        alt: 'SiBar Business Model Canvas',
        caption:
          '9-Pillar Business Model Canvas covering local farmer partnerships, value propositions, omnichannel sales, CAPEX/OPEX, and revenue streams.',
      },
      {
        src: '/docs/pimpi-sibar-process.jpg',
        alt: 'SiBar 11-step production workflow diagram',
        caption:
          '11-step standardized production flow: steaming sticky rice, spiced coconut milk mixing, meatball integration, 10.5 × 3.5 cm molding, deep frying, and vacuum sealing.',
      },
      {
        src: '/docs/pimpi-sibar-team.jpg',
        alt: 'SiBar founding team structure listing Ahmad Sauqhi Badrani as CFO',
        caption:
          'SiBar executive structure showing Ahmad Sauqhi Badrani as CFO alongside CEO Fauzan Ramadhan.',
      },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-pimpi-2025',
    title: '3rd Winner — Business Plan Competition (PIMPI 2025)',
    awardBadge: '3rd Winner · National / IPB',
    issuer: 'Forum for Scientific Studies (FORCES) · IPB University',
    period: 'March 28 – August 24, 2025',
    certificateNo: 'NO. 099/A.1/PIMPI/FORCES/VIII/2025',
    role: 'CFO & Product Prototype Ideation / QC (SiBar)',
    logo: '/docs/logo-sibar.png',
    proofImage: '/docs/pimpi-certificate.jpg',
    proofCaption: 'Official Certificate of Award signed by Director of Student Affairs & FORCES IPB.',
    summary:
      'Built SiBar—a savory-spicy local-food snack bar combining sticky rice (beras ketan) and beef meatballs (bakso sapi) with Nusantara flavors—under the theme “Agrointegration to Achieve Empowered Agriculture”.',
    highlights: [
      'Authored the CAPEX/OPEX cost structure and BPS 2025 TAM/SAM/SOM sizing (40M TAM, 3M SAM across 6 major cities, 30K SOM) as Chief Financial Officer (CFO).',
      'Co-designed the 9-pillar Business Model Canvas and 11-step vacuum-packed production flow (10.5 × 3.5 cm bar format).',
      'Executed pre-judging functional prototype QC covering flavor consistency, vacuum-seal shelf life, and pitch-to-product verification.',
    ],
    partners: ['FORCES IPB', 'Ditmawa IPB University'],
    docId: 'doc-pimpi',
  },
  {
    id: 'ach-omda-rookie-star',
    title: 'Best OMDA Rookie Star Award (Rp 1,500,000)',
    awardBadge: 'Best OMDA Rookie Star',
    issuer: 'Exploring IPB University Awards · IPMM Bogor',
    period: '2026',
    role: 'Chief Executive — IGTS × Exploring IPB Regional Bukittinggi',
    logo: '/docs/logo-exploring.png',
    proofImage: '/docs/exploring-awards-poster.jpg',
    proofCaption: 'Awards night recognition for Best OMDA Rookie Star at Exploring IPB University.',
    summary:
      'Recognized as Best OMDA Rookie Star for leading regional IPB University outreach across Bukittinggi, West Sumatra—backed by corporate sponsor Pegadaian and official endorsement from the Mayor of Bukittinggi.',
    highlights: [
      'Secured corporate sponsorship and partnership with Pegadaian alongside local Bukittinggi community partners.',
      'Conducted an official institutional audience with the Mayor of Bukittinggi (Wali Kota Bukittinggi) to align regional high-school outreach.',
      'Directed end-to-end auditorium expo execution, budgeting, and school roadshows introducing IPB University to hundreds of students.',
    ],
    partners: ['Pegadaian', 'Wali Kota Bukittinggi', 'IPMM Bogor'],
    docId: 'doc-exploring-ipb',
  },
  {
    id: 'ach-robot-3rd',
    title: '3rd Place (Full Misi) — Autonomous Labyrinth Robot',
    awardBadge: '3rd Place · Full Misi',
    issuer: 'AI Cohort Wheeled Robot Competition · IPB University',
    period: '2025',
    role: 'Project Leader & Embedded C++ Programmer (Kelompok 10)',
    proofImage: '/docs/robot-leaderboard.jpg',
    proofCaption: 'Official competition leaderboard ranking Kelompok 10 at Rank 3 (Full Misi).',
    summary:
      'Engineered and calibrated an autonomous wall- and line-following wheeled robot capable of completing the entire color-tile labyrinth course autonomously under timed competition rules.',
    highlights: [
      'Led chassis wiring, front/side ultrasonic sensor placement, and L298N dual H-bridge motor driver integration.',
      'Wrote Embedded C++ navigation logic with noise-filtered distance thresholds and differential PWM cornering.',
      'Achieved Full Misi completion across all checkpoints to finish 3rd Place overall.',
    ],
    docId: 'doc-robot',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'education-ipb',
    organization: 'IPB University (Institut Pertanian Bogor)',
    role: 'B.S. in Artificial Intelligence (Semester 5)',
    period: 'Aug 2024 – Expected 2028',
    location: 'Bogor, Indonesia',
    scopeBadge: 'AI Undergraduate',
    type: 'Work',
    summary:
      'Building strong foundations across machine learning, algorithms, spatial databases, and embedded robotics while leading engineering and student governance initiatives.',
    highlights: [
      'Core Coursework: Machine Learning, Data Structures & Algorithms, Database Systems, Spatial Data Analysis, Embedded Systems & Robotics.',
      'Delivered faculty capstone & competition builds: 191-polygon SAFRONS AI WebGIS (Team CAPS-32), 3rd-place Autonomous Labyrinth Robot, and 3rd-Winner PIMPI 2025 Business Plan (SiBar).',
      'Bilingual proficiency: Indonesian (Native) and English (Professional Working Proficiency).',
    ],
    impact: 'Seeking Software Engineer, AI Engineer, Data Analyst, or Data Engineer Internship.',
  },
  {
    id: 'rapido',
    organization: 'Rapido Research (Consulting & Research Provider)',
    role: 'Data Quality Control Analyst (Freelance — Project Elephant)',
    period: '2025 – 2026',
    location: 'Bogor · 20 Indonesian Cities',
    scopeBadge: '20 Cities Audited',
    type: 'Work',
    logo: '/docs/logo-rapido.png',
    summary:
      'Ensured analytical reliability for MSME consulting deliverables by auditing market, consumer trend, and competitor records across Indonesia.',
    highlights: [
      'Audited and validated MSME market, consumer trend, and competitor datasets spanning 20 major cities (Jabodetabek, Bandung, Yogyakarta, Semarang, Surabaya, Malang, Denpasar, etc.).',
      'Executed structured verification using standardized status codes (0 = Invalid, 1 = Valid, 2 = Brand/Owner Mismatch) to isolate bad records before downstream analysis.',
      'Collaborated in focused team QC sprints to resolve edge-case brand discrepancies quickly.',
    ],
    impact: 'Significantly reduced downstream reporting errors for multi-city MSME consulting outputs.',
  },
  {
    id: 'artesion',
    organization: 'ARTESION (AI Student Association, IPB University)',
    role: 'Supervisory Board (2026) · Head of Ops ERA · Vice Chair Election Assembly',
    period: '2025 – 2026',
    location: 'IPB University, Bogor',
    scopeBadge: '3 Leadership Roles',
    type: 'Organization',
    logo: '/docs/logo-artesion.png',
    summary:
      'Progressed from operational execution and assembly leadership into governance oversight for IPB’s Artificial Intelligence Student Association, including industry engagement such as ART-Expedition × blu by BCA Digital.',
    highlights: [
      'Supervisory Board (Badan Pengawas Himpunan, 2026): Supervised executive board governance and audited organizational programs for strict compliance with AD/ART bylaws.',
      'Head of Operational Division — ERA (Eksplor Ranah AI): Directed logistics and operations onboarding incoming AI freshmen to departmental academics and culture.',
      'Vice Chair & Minute-Taker — Presidential Election Assembly, and active participant in ART-Expedition × blu by BCA Digital company visit.',
    ],
    impact: 'Maintained accountable program governance, industry exposure, and smooth freshman onboarding.',
  },
  {
    id: 'ipmm-exploring',
    organization: 'IPMM Bogor & IGTS × Exploring IPB Regional Bukittinggi',
    role: 'Chief Executive Exploring IPB (2026) · Head of Social Welfare (2026) · Vice Lead Gebyar Nusantara (2025)',
    period: '2025 – 2026',
    location: 'Bogor & Bukittinggi, West Sumatra',
    scopeBadge: 'Best OMDA Rookie Star',
    type: 'Organization',
    logo: '/docs/logo-exploring.png',
    summary:
      'Led regional university outreach across Bukittinggi—partnering with Pegadaian and securing official backing from the Mayor of Bukittinggi—while directing student welfare at IPMM Bogor.',
    highlights: [
      'Chief Executive — IGTS × Exploring IPB Regional Bukittinggi (2026): Directed auditorium expo operations, secured sponsorship from Pegadaian, and held an official audience with the Mayor of Bukittinggi (Wali Kota Bukittinggi).',
      'Head of Social Welfare Division — IPMM Bogor (2026): Led welfare initiatives supporting Minang students at IPB and local community visits.',
      'Vice Team Leader — Gebyar Nusantara IPMM (2025): Co-led the West Sumatra cultural contingent representing Minangkabau traditional arts.',
    ],
    impact: 'Awarded Best OMDA Rookie Star (Rp 1,500,000) at Exploring IPB University Awards 2026.',
  },
  {
    id: 'tekno-karsa',
    organization: 'Tekno Karsa 1.0 — BEM Wilayah (SSMI)',
    role: 'Volunteer & Digital Literacy Facilitator',
    period: '2025',
    location: 'Desa Leuweung Kolot, Cibungbulang, Bogor',
    scopeBadge: 'Rural MSME Impact',
    type: 'Community',
    logo: '/docs/logo-ipmm.png',
    summary:
      'Bridged practical digital technology gaps for rural home-industry cassava chip producers through hands-on workshops and field visits.',
    highlights: [
      'Conducted on-site visits to cassava chip production kitchens in Desa Leuweung Kolot to understand packaging and sales bottlenecks.',
      'Designed and taught practical modules covering QRIS digital payments, village tracking applications, and e-commerce onboarding.',
      'Assisted MSME mothers step-by-step in preparing products for online marketplace distribution.',
    ],
    impact: 'Equipped village cassava chip MSMEs with cashless QRIS readiness and online sales channels.',
  },
];

export const DOCUMENTATION_ITEMS: DocumentationItem[] = [
  {
    id: 'doc-pimpi',
    title: 'SiBar — 3rd Winner PIMPI IPB 2025 Business Plan & Prototype',
    organization: 'FORCES IPB University · PIMPI 2025',
    category: 'Achievements',
    role: 'CFO & Product Prototype QC / Ideation',
    period: 'Mar – Aug 2025',
    location: 'IPB University, Bogor',
    context:
      'National-scale student agricultural innovation competition (“Agrointegration to Achieve Empowered Agriculture”) where our team created SiBar—a savory-spicy local sticky rice & beef meatball snack bar.',
    summary:
      'Full competition archive featuring the official 3rd Winner Certificate (No. 099/A.1/PIMPI/FORCES/VIII/2025), SiBar logo, 9-pillar Business Model Canvas, 11-step production SOP, and CFO team structure.',
    whatIDid: [
      'As CFO, built the complete CAPEX & OPEX financial plan (production machinery, vacuum sealer, BPOM/trademark registration, fixed/variable costs) and omnichannel revenue streams.',
      'Modeled BPS 2025 market sizing: 40M TAM (youth age 15–35), 3M SAM across 6 major cities, and 30,000 SOM repeat customers.',
      'Co-authored the 9-pillar Business Model Canvas and 11-step sticky-rice + meatball bar production pipeline (10.5 × 3.5 cm vacuum-packed format).',
      'Led functional quality control (QC) on the SiBar prototype prior to final judging to validate taste, texture, vacuum seal durability, and pitch consistency.',
    ],
    deliverables: [
      'Certificate No. 099/A.1/PIMPI/FORCES/VIII/2025 (3rd Winner)',
      'SiBar Brand Logo & 9-Pillar Business Model Canvas',
      'CAPEX/OPEX Model, TAM/SAM/SOM Sizing & 11-Step Production Flow',
    ],
    outcome: 'Awarded 3rd Winner in Business Plan Competition at PIMPI IPB 2025.',
    tools: ['Financial Modeling', 'Business Model Canvas', 'Prototype QC', 'Market Sizing'],
    media: [
      {
        src: '/docs/pimpi-certificate.jpg',
        alt: 'PIMPI 2025 3rd Winner Certificate of Award',
        caption:
          'Official Certificate of Award (No. 099/A.1/PIMPI/FORCES/VIII/2025) — 3rd Winner in Business Plan Competition, PIMPI 2025.',
      },
      {
        src: '/docs/logo-sibar.png',
        alt: 'SiBar Official Logo',
        caption: 'SiBar brand mark — Inovasi Snack Bar Pedas-Gurih Berbasis Pangan Lokal.',
      },
      {
        src: '/docs/pimpi-sibar-bmc.jpg',
        alt: 'SiBar Business Model Canvas',
        caption:
          '9-pillar Business Model Canvas detailing local farmer sourcing, value propositions, channels, CAPEX/OPEX, and revenue streams.',
      },
      {
        src: '/docs/pimpi-sibar-process.jpg',
        alt: 'SiBar 11-step production workflow',
        caption:
          '11-step production process from sticky rice soaking and spiced coconut milk blending to 10.5 × 3.5 cm molding, deep frying, and vacuum sealing.',
      },
      {
        src: '/docs/pimpi-sibar-team.jpg',
        alt: 'SiBar executive team chart',
        caption:
          'SiBar executive structure showing Ahmad Sauqhi Badrani as CFO alongside CEO Fauzan Ramadhan.',
      },
    ],
  },
  {
    id: 'doc-exploring-ipb',
    title: 'IGTS × Exploring IPB Bukittinggi — Best OMDA Rookie Star',
    organization: 'IPMM Bogor · Exploring IPB · Pegadaian · Pemkot Bukittinggi',
    category: 'Achievements',
    role: 'Chief Executive (Regional Bukittinggi) · Head of Social Welfare',
    period: '2025 – 2026',
    location: 'Bukittinggi, West Sumatra & Bogor',
    context:
      'Connecting IPB University with Bukittinggi high school students through corporate sponsorship (Pegadaian) and official institutional backing from the Mayor of Bukittinggi.',
    summary:
      'Awarded Best OMDA Rookie Star (Rp 1,500,000) at Exploring IPB University Awards—backed by Pegadaian sponsorship, Mayor of Bukittinggi audience, auditorium expo, and community visits.',
    whatIDid: [
      'Directed end-to-end event strategy, budgeting, and execution as Chief Executive of IGTS × Exploring IPB Regional Bukittinggi.',
      'Secured corporate partnership and sponsorship with Pegadaian alongside local Bukittinggi community partners.',
      'Held an official institutional audience with the Mayor of Bukittinggi (Wali Kota Bukittinggi) to secure regional endorsement and municipal support.',
      'Coordinated the main auditorium campus expo, school outreach visits, and IPMM Bogor Social Welfare programs.',
    ],
    deliverables: [
      'Best OMDA Rookie Star Award (Rp 1,500,000)',
      'Corporate Partnership with Pegadaian & Mayor of Bukittinggi Endorsement',
      'Bukittinggi Regional Auditorium Expo & Community Visits',
    ],
    outcome: 'Won Best OMDA Rookie Star (Rp 1,500,000) at Exploring IPB University Awards 2026.',
    tools: ['Event Leadership', 'Corporate Sponsorship', 'Government Liaison', 'Public Speaking'],
    media: [
      {
        src: '/docs/exploring-awards-clip.mp4',
        kind: 'video',
        poster: '/docs/exploring-awards-poster.jpg',
        alt: 'Exploring IPB University Awards Best OMDA Rookie Star video clip',
        caption:
          'Live awards clip on the Exploring IPB University Awards stage celebrating Best OMDA Rookie Star (Rp 1,500,000).',
      },
      {
        src: '/docs/exploring-mayor-audience.jpg',
        alt: 'Official audience with Mayor of Bukittinggi',
        caption:
          'Official institutional audience with the Mayor of Bukittinggi (Wali Kota Bukittinggi) securing municipal support for Exploring IPB.',
      },
      {
        src: '/docs/exploring-bukittinggi-stage.jpg',
        alt: 'Exploring IPB Bukittinggi auditorium expo sponsored by Pegadaian',
        caption:
          'Full auditorium crowd at IGTS × Exploring IPB Bukittinggi featuring corporate sponsor Pegadaian on stage.',
      },
      {
        src: '/docs/exploring-omda-award.jpg',
        alt: 'Holding Best OMDA Rookie Star award plaque',
        caption: 'Holding the Best OMDA Rookie Star (Rp 1,500,000) recognition plaque at Exploring IPB.',
      },
      {
        src: '/docs/exploring-ipb-team.jpg',
        alt: 'Exploring IPB Minang delegation celebration',
        caption: 'Delegation celebration with the IPMM Bogor / Exploring IPB Bukittinggi committee.',
      },
      {
        src: '/docs/exploring-home-visit.jpg',
        alt: 'Community visit with Bukittinggi hosts',
        caption: 'Local community and host outreach visit during Exploring IPB fieldwork in Bukittinggi.',
      },
    ],
  },
  {
    id: 'doc-safrons',
    title: 'SAFRONS — Smart Agriculture & Fertilizer WebGIS (CAPS-32)',
    organization: 'Team CAPS-32 · Faculty Capstone Project (IPB University)',
    category: 'Engineering & AI',
    role: 'Project Leader & Full-Stack Developer',
    period: '2025 – 2026',
    location: 'IPB University, Bogor',
    context:
      'Dedicated faculty capstone project (Tugas Besar) built by Team CAPS-32—completely separate from ARTESION student association work—delivering AI soil fertility zoning and precision fertilizer recommendations across Bogor.',
    summary:
      'Live WebGIS platform featuring 191 interactive Bogor soil polygons, AI fertility zone overlays, real-time pH/N/P/K & texture inspection, and Liebig’s Law commodity suitability tiers (S1–N).',
    whatIDid: [
      'Led full-stack system architecture and core development for Team CAPS-32 from lecturer brief to deployed WebGIS demonstration.',
      'Built the interactive Leaflet map dashboard, AI fertility zones (High / Medium / Low fertility), and Informasi Lahan NPK + S1 commodity suitability drawer in React 19 & TypeScript.',
      'Engineered the FastAPI + SQLAlchemy + PostGIS API powering K-Means fertility clustering and Liebig’s Law limiting-factor scoring.',
      'Shipped Beranda, Peta, Tersimpan, Tentang, and Glosarium views with cloud deployment on Vercel & Supabase.',
    ],
    deliverables: [
      'Interactive 191-polygon Bogor WebGIS dashboard (SAFRONS)',
      'Hybrid K-Means + Liebig S1–N recommendation API & PostGIS schema',
      'Public GitHub repository (jubilant-palm-tree) & production deploy',
    ],
    outcome: 'Shipped a full-stack spatial AI WebGIS evaluated by IPB University faculty.',
    tools: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL / PostGIS', 'Leaflet', 'K-Means'],
    media: [
      {
        src: '/docs/safrons-dashboard-map.jpg',
        alt: 'SAFRONS interactive Bogor AI soil fertility WebGIS map dashboard',
        caption:
          'SAFRONS Dashboard (/dashboard): 191 Bogor polygons colored by AI Soil Fertility Zones with Informasi Lahan drawer (pH, N, P, K, slope, texture, and Jagung S1 Sangat Sesuai).',
      },
      {
        src: '/docs/safrons-landing.jpg',
        alt: 'SAFRONS Smart Agriculture and Fertilizer Recommendation System home screen',
        caption:
          'SAFRONS Home Screen (Beranda) introducing the spatial soil analytics and precision fertilization platform.',
      },
      {
        src: '/docs/safrons-about-team.jpg',
        alt: 'Tentang SAFRONS and Team CAPS-32 developer overview',
        caption:
          'Tentang SAFRONS (/about): Faculty Capstone overview and Team CAPS-32 engineering contributors.',
      },
    ],
  },
  {
    id: 'doc-artesion',
    title: 'ARTESION IPB — Supervisory Board, ERA Ops & ART-Expedition',
    organization: 'ARTESION · AI Student Association, IPB University',
    category: 'Leadership & Community',
    role: 'Supervisory Board (2026) · Head of Ops ERA · Vice Chair Election Assembly',
    period: '2025 – 2026',
    location: 'IPB University & Jakarta (blu by BCA Digital)',
    context:
      'Departmental student association leadership and corporate immersion completely separate from academic capstone builds—spanning governance auditing, freshman onboarding, cohort community (SORA), and tech-industry visits.',
    summary:
      'Multi-role organizational track across ARTESION IPB: AD/ART supervisory audits, ERA (Eksplor Ranah AI) operational leadership, Election Assembly chairing, AI Cohort (SORA), and ART-Expedition × blu by BCA Digital.',
    whatIDid: [
      'Audited executive board programs and organizational governance against AD/ART bylaws as Supervisory Board (Badan Pengawas Himpunan, 2026).',
      'Led operational logistics and stage/venue readiness as Head of Operational Division for ERA (Eksplor Ranah AI) freshman onboarding.',
      'Served as Vice Chair and official minute-taker during the ARTESION Presidential Election Assembly.',
      'Represented the AI student association during ART-Expedition × blu by BCA Digital industry immersion visit.',
    ],
    deliverables: [
      'AD/ART organizational audit & Election Assembly minutes',
      'ERA (Eksplor Ranah AI) freshman onboarding operations',
      'ART-Expedition × blu by BCA Digital industry visit',
    ],
    outcome: 'Maintained accountable departmental governance and strengthened industry & cohort ties.',
    tools: ['Governance & Audit', 'Event Operations', 'Leadership', 'Industry Relations'],
    media: [
      {
        src: '/docs/artesion-art-expedition.jpg',
        alt: 'ARTESION ART-Expedition company visit at blu by BCA Digital',
        caption:
          'ARTESION IPB delegation during ART-Expedition × blu by BCA Digital corporate immersion visit.',
      },
      {
        src: '/docs/artesion-era-team.jpg',
        alt: 'ERA Eksplor Ranah AI operational division team photo',
        caption:
          'Operational division team on stage during ERA (Eksplor Ranah AI) onboarding for incoming AI freshmen.',
      },
      {
        src: '/docs/sora-ai-cohort.jpg',
        alt: 'IPB AI Cohort SORA community photo in campus hall',
        caption: 'IPB Artificial Intelligence cohort (SORA) members wearing cohort jackets in campus hall.',
      },
      {
        src: '/docs/team-portrait-campus.jpg',
        alt: 'ARTESION leadership and governance team portrait on campus',
        caption: 'Leadership and organizational governance core team portrait at IPB University.',
      },
      {
        src: '/docs/logo-artesion.png',
        alt: 'ARTESION AI Student Association emblem',
        caption: 'ARTESION — Artificial Intelligence Student Association, IPB University.',
      },
    ],
  },
  {
    id: 'doc-rapido',
    title: 'Multi-City MSME Data QC Audit (Project Elephant)',
    organization: 'Rapido Research',
    category: 'Data & Research',
    role: 'Data Quality Control Analyst',
    period: '2025 – 2026',
    location: 'Bogor · 20 Indonesian Cities',
    context:
      'Rapido Research needed verified MSME market, consumer trend, and competitor records across 20 Indonesian cities for consulting deliverables.',
    summary:
      'Collaborative data verification sprint auditing thousands of MSME records against strict city and brand-ownership validation rules.',
    whatIDid: [
      'Verified business entities, locations, and owner/brand alignment across all 20 target cities tracked on the Project Elephant sprint board.',
      'Applied standardized validation status codes (0 = Invalid, 1 = Valid, 2 = Brand/Owner Mismatch) across multi-city spreadsheets.',
      'Resolved ambiguous entries and flagged duplicate or misattributed brands before downstream consulting analysis.',
    ],
    deliverables: [
      'Validated 20-city MSME dataset',
      'Standardized QC status audit logs (0/1/2)',
      'Clean market & competitor sheets',
    ],
    outcome: 'Maintained high analytical accuracy across 20 major Indonesian cities.',
    tools: ['Data Validation', 'QC Status Codes', 'Spreadsheets', 'Market Research'],
    media: [
      {
        src: '/docs/rapido-qc-session.jpg',
        alt: 'Rapido Research Project Elephant QC session',
        caption:
          'Team QC audit sprint with whiteboard mapping the 20 Indonesian cities and validation rules (0/1/2).',
      },
    ],
  },
  {
    id: 'doc-robot',
    title: 'Autonomous Labyrinth Robot Build & Competition',
    organization: 'IPB University · AI Cohort',
    category: 'Hardware & Robotics',
    role: 'Project Leader & Embedded Programmer',
    period: '2025',
    location: 'IPB University, Bogor',
    context:
      'Timed AI Cohort robotics challenge requiring an autonomous wheeled robot to navigate walls, intersections, and color-tile zones without remote control.',
    summary:
      'End-to-end hardware wiring, ultrasonic sensor calibration, Embedded C++ control programming, and live timed competition heats.',
    whatIDid: [
      'Assembled chassis, microcontroller, L298N dual H-bridge motor driver, and front/side ultrasonic sensors.',
      'Wrote wall-following, distance-thresholding, and turning control logic in Embedded C++.',
      'Led iterative test-track runs and speed calibration between official heats as leader of Kelompok 10.',
    ],
    deliverables: [
      'Autonomous wheeled robot hardware',
      'Embedded C++ navigation firmware',
      'Full Misi completion in timed trials',
    ],
    outcome: 'Secured 3rd Place out of all competing AI student teams (Rank 3 on live leaderboard).',
    tools: ['Embedded C++', 'Ultrasonic Sensors', 'L298N Driver', 'Calibration'],
    media: [
      {
        src: '/docs/robot-hardware.jpg',
        alt: 'Close-up of wheeled robot hardware',
        caption: 'Hardware build: front & side ultrasonic sensors wired to L298N driver and controller.',
      },
      {
        src: '/docs/robot-arena-run.jpg',
        alt: 'Robot running inside labyrinth arena',
        caption: 'Live timed navigation test inside the color-tile labyrinth track.',
      },
      {
        src: '/docs/robot-leaderboard.jpg',
        alt: 'Live leaderboard showing rank 3',
        caption: 'Official live leaderboard confirming Rank 3 for Kelompok 10 (Full Misi).',
      },
      {
        src: '/docs/robot-arena-overview.jpg',
        alt: 'Kompetisi Robot Beroda arena overview',
        caption: 'Overview of the Wheeled Robot Competition arena at IPB University.',
      },
      {
        src: '/docs/robot-team.jpg',
        alt: 'Team holding competition robot',
        caption: 'Lab team photo holding our competition-ready autonomous robot.',
      },
    ],
  },
  {
    id: 'doc-tekno-karsa',
    title: 'Tekno Karsa 1.0 — Village MSME Digital Empowerment',
    organization: 'BEM Wilayah (SSMI) · IPB University',
    category: 'Leadership & Community',
    role: 'Volunteer & Digital Literacy Facilitator',
    period: '2025',
    location: 'Desa Leuweung Kolot, Cibungbulang',
    context:
      'Local cassava chip home-industry producers in Desa Leuweung Kolot relied solely on offline cash sales with limited digital visibility.',
    summary:
      'Community fieldwork helping women-led cassava chip (keripik singkong) MSMEs adopt QRIS digital payments, village apps, and online selling.',
    whatIDid: [
      'Mobilized by motorbike across village lanes to visit local cassava chip frying and packaging kitchens.',
      'Designed accessible training materials explaining QRIS cashless transactions and village tracking apps.',
      'Guided MSME mothers hands-on through product packaging presentation and e-commerce onboarding.',
    ],
    deliverables: [
      'QRIS & digital payment training sessions',
      'Village tracking app & e-commerce walkthroughs',
      'Hands-on MSME onboarding assistance',
    ],
    outcome: 'Equipped village cassava chip MSMEs for cashless QRIS payments and online marketplace sales.',
    tools: ['QRIS Onboarding', 'E-Commerce', 'Digital Literacy', 'Field Facilitation'],
    media: [
      {
        src: '/docs/tekno-karsa-banner.jpg',
        alt: 'Tekno Karsa 1.0 team and community members',
        caption: 'Tekno Karsa 1.0 volunteers and local community members in Desa Leuweung Kolot.',
      },
      {
        src: '/docs/tekno-karsa-umkm-prod.jpg',
        alt: 'Local MSME cassava chip production',
        caption: 'Field observation of local cassava chip frying and pouch packaging.',
      },
      {
        src: '/docs/tekno-karsa-umkm-group.jpg',
        alt: 'Team and MSME mothers holding packaged snacks',
        caption: 'With MSME mothers showcasing their packaged cassava chip products.',
      },
      {
        src: '/docs/tekno-karsa-field-visit.jpg',
        alt: 'Field mobilization by motorbike',
        caption: 'Field mobilization across village lanes to reach partner MSME households.',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Software & Web Engineering',
    subtitle: 'Full-stack UI architecture, REST APIs & version control',
    appliedIn: 'Applied in SAFRONS WebGIS (CAPS-32 capstone) & portfolio engineering',
    items: [
      { name: 'React 19 & TypeScript', usage: 'Interactive WebGIS UI & state architecture' },
      { name: 'Tailwind CSS & Vite', usage: 'Responsive design systems & fast builds' },
      { name: 'Python & FastAPI', usage: 'REST endpoints & ML inference APIs' },
      { name: 'SQLAlchemy & SQL', usage: 'Relational modeling & spatial queries' },
      { name: 'Git & GitHub', usage: 'Team branching, reviews & release flow' },
    ],
  },
  {
    title: 'AI, Data & Spatial Analytics',
    subtitle: 'Machine learning, quality control & market modeling',
    appliedIn: 'Applied in SAFRONS, Project Elephant (20 Cities) & SiBar PIMPI',
    items: [
      { name: 'K-Means & Rule Engines', usage: 'Soil fertility clustering + Liebig S1–N logic' },
      { name: 'PostgreSQL / PostGIS & Leaflet', usage: '191 spatial soil polygons visualization' },
      { name: 'Data Quality Control', usage: '20-city MSME verification (0/1/2 rules)' },
      { name: 'Pandas, Scikit-learn & Matplotlib', usage: 'Data pipelines, clustering & EDA charts' },
      { name: 'Excel & Google Sheets', usage: 'Multi-city auditing & CAPEX/OPEX modeling' },
    ],
  },
  {
    title: 'Hardware, Cloud & Leadership',
    subtitle: 'Embedded robotics, cloud deployment & stakeholder outreach',
    appliedIn: 'Applied in Labyrinth Robot, ARTESION, Exploring IPB & PIMPI',
    items: [
      { name: 'Embedded C++ / Arduino', usage: 'Autonomous wall & line-follower logic' },
      { name: 'Ultrasonic Sensors & L298N', usage: 'Hardware wiring & speed calibration' },
      { name: 'Vercel, Supabase & Docker', usage: 'Serverless hosting & database ops' },
      { name: 'Antigravity AI Workflow', usage: 'AI-assisted rapid prototyping & shipping' },
      { name: 'Team & Executive Leadership', usage: 'Capstone lead, CFO, BPH audit & Chief Exec' },
    ],
  },
];
