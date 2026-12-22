export interface SiteProfileData {
  id: string;
  name: string;
  role: string;
  institution: string;
  tagline: string;
  storyLead: string;
  storyBody: string;
  portraitUrl: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  location: string;
  locationNote: string;
  resumeUrl: string | null;
  published: boolean;
}

export interface InterestData {
  id: string;
  title: string;
  description: string;
  icon: string;
  sortOrder: number;
  published: boolean;
}

export interface HighlightData {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  sortOrder: number;
  published: boolean;
}

export interface ProjectData {
  id: string;
  slug: string;
  code: string;
  envLabel: string;
  status: string;
  title: string;
  shortLabel: string;
  overview: string;
  objectives: string[];
  contribution: string;
  technologies: string[];
  imageUrl: string;
  repoUrl: string | null;
  demoUrl: string | null;
  posX: number;
  posY: number;
  camX: number;
  camY: number;
  leftPct: string;
  topPct: string;
  sortOrder: number;
  published: boolean;
}

export interface SkillData {
  id: string;
  slug: string;
  title: string;
  category: string;
  catLabel: string;
  description: string;
  icon: string;
  links: string[];
  deptLinks: string[];
  x: number;
  y: number;
  leftPct: string;
  topPct: string;
  deptX: number;
  deptY: number;
  deptLeft: string;
  deptTop: string;
  sortOrder: number;
  published: boolean;
}

export interface EducationData {
  id: string;
  slug: string;
  isTimeline: boolean;
  category: string;
  status: string;
  title: string;
  degree: string;
  specialization: string;
  location: string;
  dates: string;
  description: string;
  documentsNote: string;
  documentUrl: string | null;
  x: number;
  y: number;
  nodeLeft: string;
  nodeTop: string;
  sortOrder: number;
  published: boolean;
}

export interface AchievementData {
  id: string;
  slug: string;
  category: string;
  catLabel: string;
  title: string;
  org: string;
  year: string;
  role: string;
  badgeText: string | null;
  description: string;
  contribution: string;
  proofNote: string;
  proofUrl: string | null;
  x: number;
  y: number;
  posLeft: string;
  posTop: string;
  sortOrder: number;
  published: boolean;
}

export interface CertificationData {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string | null;
  credentialUrl: string | null;
  imageUrl: string | null;
  description: string | null;
  sortOrder: number;
  published: boolean;
}

export interface ExperienceData {
  id: string;
  title: string;
  organization: string;
  roleType: string;
  duration: string;
  location: string | null;
  description: string;
  sortOrder: number;
  published: boolean;
}

export const DEFAULT_PROFILE: SiteProfileData = {
  id: 'default',
  name: 'Sai Likhitha',
  role: 'Artificial Intelligence & Data Science Student',
  institution: 'Vishnu Institute of Technology',
  tagline: 'Designing intelligent, data-driven experiences where analytical rigor meets expressive digital craft.',
  storyLead:
    'My curiosity began with a simple question: how can data tell stories that help people make wiser, more human decisions? Pursuing Artificial Intelligence and Data Science at Vishnu Institute of Technology has turned that curiosity into a hands-on journey across machine learning, exploratory data analysis, and thoughtful interface design.',
  storyBody:
    'I thrive at the intersection of structured engineering and creative problem-solving—building projects that feel intuitive, collaborative, and grounded in real-world impact.',
  portraitUrl: '/images/about/portrait.png',
  email: '[email-to-be-added]',
  linkedinUrl: '[linkedin-url-placeholder]',
  githubUrl: '[github-url-placeholder]',
  location: 'Bhimavaram, AP · India',
  locationNote: 'IST · Open to collaborate',
  resumeUrl: null,
  published: true,
};

export const DEFAULT_INTERESTS: InterestData[] = [
  {
    id: 'int-1',
    title: 'Reading',
    description: 'Exploring books on technology, creative thinking, and personal growth.',
    icon: 'menu_book',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'int-2',
    title: 'Exploring Technology',
    description: 'Experimenting with emerging AI tools, interactive interfaces, and data workflows.',
    icon: 'hub',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'int-3',
    title: 'Learning New Things',
    description: 'Turning unfamiliar concepts into working prototypes through steady practice.',
    icon: 'lightbulb',
    sortOrder: 3,
    published: true,
  },
];

export const DEFAULT_HIGHLIGHTS: HighlightData[] = [
  {
    id: 'hl-1',
    title: 'Education',
    subtitle: 'AI & Data Science foundation',
    icon: 'school',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'hl-2',
    title: 'Teamwork',
    subtitle: 'Collaborative project builder',
    icon: 'groups',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'hl-3',
    title: 'Creativity',
    subtitle: 'Human-centered systems',
    icon: 'palette',
    sortOrder: 3,
    published: true,
  },
  {
    id: 'hl-4',
    title: 'Growth Mindset',
    subtitle: 'Continuous learning',
    icon: 'trending_up',
    sortOrder: 4,
    published: true,
  },
];

export const DEFAULT_PROJECTS: ProjectData[] = [
  {
    id: 'proj-eunoia',
    slug: 'eunoia',
    code: 'PROJECT TERMINAL // 01',
    envLabel: 'DIGITAL MEMORY ARCHIVE',
    status: 'PROTOTYPE · LOCALSTORAGE',
    title: 'EUNOIA: The Regret Archive',
    shortLabel: '01 · EUNOIA',
    overview:
      'An emotional-support and regret-sharing platform concept where people can anonymously share regrets and explore others’ experiences in a calm, non-judgmental space. The current prototype is built with HTML, CSS, JavaScript, and browser localStorage.',
    objectives: [
      'Design a safe, anonymous space for reflective writing and empathy.',
      'Organize shared experiences into gentle, searchable memory fragments using localStorage.',
    ],
    contribution: 'Concept ideation, user flow architecture, and front-end prototype using HTML, CSS, JavaScript, and localStorage.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    imageUrl: '/images/projects/eunoia.png',
    repoUrl: null,
    demoUrl: null,
    posX: 160,
    posY: 130,
    camX: 28,
    camY: 22,
    leftPct: '20%',
    topPct: '24%',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'proj-sports',
    slug: 'sports',
    code: 'PROJECT TERMINAL // 02',
    envLabel: 'SPORTS ANALYTICS ARENA',
    status: 'CONCEPT & PROTOTYPE',
    title: 'Sports Talent Assessment Platform',
    shortLabel: '02 · Sports Talent AI',
    overview:
      'An AI-powered sports talent assessment platform concept designed to evaluate athletic potential and present structured performance insights.',
    objectives: [
      'Explore how machine learning fundamentals can support objective talent scouting.',
      'Translate performance metrics into clear, coach-friendly visual feedback.',
    ],
    contribution: 'Problem framing, AI workflow concept, and analytics interface design.',
    technologies: ['Python', 'Machine Learning Fundamentals', 'Data Visualization'],
    imageUrl: '/images/projects/sports.png',
    repoUrl: null,
    demoUrl: null,
    posX: 400,
    posY: 92,
    camX: 0,
    camY: 26,
    leftPct: '50%',
    topPct: '17%',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'proj-power',
    slug: 'power',
    code: 'PROJECT TERMINAL // 03',
    envLabel: 'INTELLIGENT ENERGY FACILITY',
    status: 'WEB APP CONCEPT',
    title: 'Power Consumption Monitoring & Optimization',
    shortLabel: '03 · Power Grid',
    overview:
      'A web application concept focused on tracking electricity usage patterns and highlighting practical opportunities to reduce energy waste.',
    objectives: [
      'Visualize real-time and historical power consumption across zones.',
      'Surface clear optimization suggestions without overwhelming users.',
    ],
    contribution: 'System concept, dashboard layout design, and interactive front-end prototyping.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Data Visualization'],
    imageUrl: '/images/projects/power.png',
    repoUrl: null,
    demoUrl: null,
    posX: 640,
    posY: 140,
    camX: -28,
    camY: 20,
    leftPct: '80%',
    topPct: '26%',
    sortOrder: 3,
    published: true,
  },
  {
    id: 'proj-ecommerce',
    slug: 'ecommerce',
    code: 'PROJECT TERMINAL // 04',
    envLabel: 'CUSTOMER-INSIGHTS LAB',
    status: 'EXPLORATORY DATA ANALYSIS',
    title: 'E-Commerce Reviews Analysis',
    shortLabel: '04 · E-Commerce EDA',
    overview:
      'An exploratory data analysis project examining e-commerce customer reviews to understand rating distributions, text patterns, and sentiment cues prior to modeling.',
    objectives: [
      'Clean and inspect review text, ratings, and category distributions.',
      'Identify key patterns through exploratory data analysis.',
    ],
    contribution: 'Dataset cleaning, exploratory data analysis, and visual pattern reporting.',
    technologies: ['Python', 'Exploratory Data Analysis', 'Data Visualization'],
    imageUrl: '/images/projects/ecommerce.png',
    repoUrl: null,
    demoUrl: null,
    posX: 640,
    posY: 389,
    camX: -28,
    camY: -20,
    leftPct: '80%',
    topPct: '72%',
    sortOrder: 4,
    published: true,
  },
  {
    id: 'proj-traffic',
    slug: 'traffic',
    code: 'PROJECT TERMINAL // 05',
    envLabel: 'TRANSPORTATION OBSERVATORY',
    status: 'DATA ANALYSIS',
    title: 'US Traffic Accident Data Analysis',
    shortLabel: '05 · US Traffic Data',
    overview:
      'A data analysis project exploring a US traffic accident dataset to uncover temporal, weather, and regional patterns in road incidents.',
    objectives: [
      'Analyze accident frequency across time of day, weather conditions, and states.',
      'Present clear visual summaries of contributing factors and trends.',
    ],
    contribution: 'Data preprocessing, exploratory analysis, and visual storytelling.',
    technologies: ['Python', 'Exploratory Data Analysis', 'Data Visualization'],
    imageUrl: '/images/projects/traffic.png',
    repoUrl: null,
    demoUrl: null,
    posX: 400,
    posY: 443,
    camX: 0,
    camY: -26,
    leftPct: '50%',
    topPct: '82%',
    sortOrder: 5,
    published: true,
  },
  {
    id: 'proj-population',
    slug: 'population',
    code: 'PROJECT TERMINAL // 06',
    envLabel: 'GLOBAL DATA OBSERVATORY',
    status: 'DATA ANALYSIS',
    title: 'World Bank Population Analysis',
    shortLabel: '06 · World Bank Data',
    overview:
      'A data analysis project exploring World Bank population datasets to examine demographic growth trends and regional shifts over time.',
    objectives: [
      'Query and structure multi-country demographic records.',
      'Visualize long-term population trends across regions and income groups.',
    ],
    contribution: 'Dataset exploration, trend analysis, and comparative chart design.',
    technologies: ['Python', 'SQL', 'Exploratory Data Analysis', 'Data Visualization'],
    imageUrl: '/images/projects/population.png',
    repoUrl: null,
    demoUrl: null,
    posX: 160,
    posY: 389,
    camX: 28,
    camY: -20,
    leftPct: '20%',
    topPct: '72%',
    sortOrder: 6,
    published: true,
  },
];

export const DEFAULT_SKILLS: SkillData[] = [
  {
    id: 'skill-python',
    slug: 'python',
    title: 'Python',
    category: 'languages',
    catLabel: 'PROGRAMMING LANGUAGES',
    description: 'Core language for exploring datasets, writing clean scripts, and learning machine learning workflows.',
    icon: 'data_object',
    links: ['ml', 'eda', 'tensorflow', 'sagemaker'],
    deptLinks: ['java', 'sql'],
    x: 136,
    y: 108,
    leftPct: '17%',
    topPct: '21%',
    deptX: 192,
    deptY: 167,
    deptLeft: '24%',
    deptTop: '31%',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'skill-java',
    slug: 'java',
    title: 'Java',
    category: 'languages',
    catLabel: 'PROGRAMMING LANGUAGES',
    description: 'Structured object-oriented programming for algorithmic problem-solving and foundational software design.',
    icon: 'code',
    links: ['python', 'sql', 'vscode'],
    deptLinks: ['python', 'sql'],
    x: 264,
    y: 81,
    leftPct: '33%',
    topPct: '16%',
    deptX: 608,
    deptY: 167,
    deptLeft: '76%',
    deptTop: '31%',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'skill-sql',
    slug: 'sql',
    title: 'SQL',
    category: 'languages',
    catLabel: 'PROGRAMMING LANGUAGES',
    description: 'Querying, joining, and shaping relational datasets to prepare clean inputs for analysis and models.',
    icon: 'database',
    links: ['python', 'eda', 'dataviz'],
    deptLinks: ['python', 'java'],
    x: 176,
    y: 200,
    leftPct: '22%',
    topPct: '37%',
    deptX: 400,
    deptY: 427,
    deptLeft: '50%',
    deptTop: '79%',
    sortOrder: 3,
    published: true,
  },
  {
    id: 'skill-ml',
    slug: 'ml',
    title: 'Machine Learning Fundamentals',
    category: 'ai',
    catLabel: 'AI & DATA SCIENCE',
    description: 'Understanding supervised and unsupervised learning, model evaluation, and feature preparation.',
    icon: 'neurology',
    links: ['python', 'eda', 'tensorflow', 'sagemaker'],
    deptLinks: ['eda', 'tensorflow'],
    x: 576,
    y: 97,
    leftPct: '72%',
    topPct: '19%',
    deptX: 208,
    deptY: 151,
    deptLeft: '26%',
    deptTop: '28%',
    sortOrder: 4,
    published: true,
  },
  {
    id: 'skill-eda',
    slug: 'eda',
    title: 'Exploratory Data Analysis',
    category: 'ai',
    catLabel: 'AI & DATA SCIENCE',
    description: 'Uncovering patterns, anomalies, and distributions in raw data before modeling.',
    icon: 'query_stats',
    links: ['python', 'sql', 'dataviz', 'ml'],
    deptLinks: ['ml', 'dataviz'],
    x: 592,
    y: 184,
    leftPct: '74%',
    topPct: '34%',
    deptX: 592,
    deptY: 151,
    deptLeft: '74%',
    deptTop: '28%',
    sortOrder: 5,
    published: true,
  },
  {
    id: 'skill-dataviz',
    slug: 'dataviz',
    title: 'Data Visualization',
    category: 'ai',
    catLabel: 'AI & DATA SCIENCE',
    description: 'Translating analytical findings into clear, human-readable visual stories and charts.',
    icon: 'bar_chart',
    links: ['eda', 'sql', 'html'],
    deptLinks: ['eda', 'tensorflow'],
    x: 648,
    y: 270,
    leftPct: '81%',
    topPct: '49%',
    deptX: 592,
    deptY: 410,
    deptLeft: '74%',
    deptTop: '76%',
    sortOrder: 6,
    published: true,
  },
  {
    id: 'skill-tensorflow',
    slug: 'tensorflow',
    title: 'TensorFlow',
    category: 'ai',
    catLabel: 'AI & DATA SCIENCE',
    description: 'Exploring neural network architectures and training workflows in deep learning.',
    icon: 'hub',
    links: ['python', 'ml', 'sagemaker'],
    deptLinks: ['ml', 'dataviz'],
    x: 496,
    y: 254,
    leftPct: '62%',
    topPct: '47%',
    deptX: 208,
    deptY: 410,
    deptLeft: '26%',
    deptTop: '76%',
    sortOrder: 7,
    published: true,
  },
  {
    id: 'skill-html',
    slug: 'html',
    title: 'HTML',
    category: 'web',
    catLabel: 'WEB DEVELOPMENT',
    description: 'Semantic document structure for accessible, interactive web interfaces and portfolios.',
    icon: 'layers',
    links: ['css', 'javascript', 'vscode'],
    deptLinks: ['css', 'javascript'],
    x: 128,
    y: 346,
    leftPct: '16%',
    topPct: '64%',
    deptX: 192,
    deptY: 394,
    deptLeft: '24%',
    deptTop: '73%',
    sortOrder: 8,
    published: true,
  },
  {
    id: 'skill-css',
    slug: 'css',
    title: 'CSS',
    category: 'web',
    catLabel: 'WEB DEVELOPMENT',
    description: 'Crafting responsive layouts, atmospheric lighting, and refined visual systems.',
    icon: 'style',
    links: ['html', 'javascript'],
    deptLinks: ['html', 'javascript'],
    x: 248,
    y: 383,
    leftPct: '31%',
    topPct: '71%',
    deptX: 400,
    deptY: 130,
    deptLeft: '50%',
    deptTop: '24%',
    sortOrder: 9,
    published: true,
  },
  {
    id: 'skill-javascript',
    slug: 'javascript',
    title: 'JavaScript',
    category: 'web',
    catLabel: 'WEB DEVELOPMENT',
    description: 'Bringing interactive states, dynamic data views, and spatial navigation to life.',
    icon: 'bolt',
    links: ['html', 'css', 'git'],
    deptLinks: ['html', 'css'],
    x: 160,
    y: 443,
    leftPct: '20%',
    topPct: '82%',
    deptX: 608,
    deptY: 394,
    deptLeft: '76%',
    deptTop: '73%',
    sortOrder: 10,
    published: true,
  },
  {
    id: 'skill-git',
    slug: 'git',
    title: 'Git & GitHub',
    category: 'tools',
    catLabel: 'TOOLS & PLATFORMS',
    description: 'Version control, collaborative branching, and maintaining clean project repositories.',
    icon: 'commit',
    links: ['vscode', 'javascript', 'python'],
    deptLinks: ['vscode', 'sagemaker'],
    x: 520,
    y: 389,
    leftPct: '65%',
    topPct: '71%',
    deptX: 192,
    deptY: 178,
    deptLeft: '24%',
    deptTop: '33%',
    sortOrder: 11,
    published: true,
  },
  {
    id: 'skill-vscode',
    slug: 'vscode',
    title: 'VS Code',
    category: 'tools',
    catLabel: 'TOOLS & PLATFORMS',
    description: 'Primary development workspace for coding, debugging, and notebook-driven experimentation.',
    icon: 'terminal',
    links: ['git', 'python', 'html'],
    deptLinks: ['git', 'sagemaker'],
    x: 656,
    y: 373,
    leftPct: '82%',
    topPct: '68%',
    deptX: 608,
    deptY: 178,
    deptLeft: '76%',
    deptTop: '33%',
    sortOrder: 12,
    published: true,
  },
  {
    id: 'skill-sagemaker',
    slug: 'sagemaker',
    title: 'AWS SageMaker',
    category: 'tools',
    catLabel: 'TOOLS & PLATFORMS',
    description: 'Exploring cloud-based notebooks, model training, and scalable ML workflows.',
    icon: 'cloud',
    links: ['ml', 'tensorflow', 'python'],
    deptLinks: ['git', 'vscode'],
    x: 600,
    y: 448,
    leftPct: '74%',
    topPct: '82%',
    deptX: 400,
    deptY: 427,
    deptLeft: '50%',
    deptTop: '79%',
    sortOrder: 13,
    published: true,
  },
];

export const DEFAULT_EDUCATION: EducationData[] = [
  {
    id: 'edu-undergrad',
    slug: 'undergrad',
    isTimeline: true,
    category: 'UNDERGRADUATE EDUCATION',
    status: 'Currently Pursuing',
    title: 'Vishnu Institute of Technology',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Artificial Intelligence & Data Science',
    location: 'Bhimavaram, Andhra Pradesh',
    dates: 'Currently pursuing',
    description:
      'Pursuing undergraduate studies in Artificial Intelligence and Data Science, building foundations in programming, data analysis, and intelligent systems.',
    documentsNote: 'Supporting transcripts and certificates will be attached once verified.',
    documentUrl: null,
    x: 168,
    y: 125,
    nodeLeft: '21%',
    nodeTop: '25%',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'edu-intermediate',
    slug: 'intermediate',
    isTimeline: true,
    category: 'INTERMEDIATE EDUCATION',
    status: 'Completed',
    title: 'Intermediate Archive',
    degree: 'Intermediate / Higher Secondary',
    specialization: 'Pre-University Studies',
    location: 'Andhra Pradesh',
    dates: 'Details editable via Admin Dashboard',
    description:
      'Pre-university academic stage establishing analytical, mathematical, and scientific foundations ahead of engineering studies.',
    documentsNote: 'Intermediate pass certificate and marks memo slot — to be attached once verified.',
    documentUrl: null,
    x: 144,
    y: 265,
    nodeLeft: '18%',
    nodeTop: '53%',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'edu-school',
    slug: 'school',
    isTimeline: true,
    category: 'SCHOOL EDUCATION',
    status: 'Completed',
    title: 'School Foundation',
    degree: 'Secondary School Education',
    specialization: 'Foundational Studies',
    location: 'Andhra Pradesh',
    dates: 'Details editable via Admin Dashboard',
    description:
      'Early academic foundation that sparked curiosity in problem-solving, technology, and structured learning.',
    documentsNote: 'School completion certificate slot — to be attached once verified.',
    documentUrl: null,
    x: 176,
    y: 395,
    nodeLeft: '22%',
    nodeTop: '79%',
    sortOrder: 3,
    published: true,
  },
  {
    id: 'edu-tech-learning',
    slug: 'tech_learning',
    isTimeline: false,
    category: 'LEARNING PATHWAY · 01',
    status: 'Active Pathway',
    title: 'Technical Learning',
    degree: 'Core Engineering Concepts',
    specialization: 'Systems, Tools & Workflows',
    location: 'Knowledge Core Stream',
    dates: 'Ongoing across academic & personal study',
    description:
      'Exploring how software systems, web interfaces, and data pipelines fit together through structured coursework and technical documentation.',
    documentsNote: 'Coursework notes and technical learning logs can be linked here.',
    documentUrl: null,
    x: 544,
    y: 90,
    nodeLeft: '68%',
    nodeTop: '18%',
    sortOrder: 4,
    published: true,
  },
  {
    id: 'edu-prog-foundations',
    slug: 'prog_foundations',
    isTimeline: false,
    category: 'LEARNING PATHWAY · 02',
    status: 'Active Pathway',
    title: 'Programming Foundations',
    degree: 'Python, Java & SQL',
    specialization: 'Logic, Data Structures & Querying',
    location: 'Knowledge Core Stream',
    dates: 'Continuous practice',
    description:
      'Strengthening algorithmic thinking and clean problem-solving across Python, Java, and relational databases with SQL.',
    documentsNote: 'Programming coursework and coding certificates can be linked here.',
    documentUrl: null,
    x: 632,
    y: 180,
    nodeLeft: '79%',
    nodeTop: '36%',
    sortOrder: 5,
    published: true,
  },
  {
    id: 'edu-ai-ds',
    slug: 'ai_ds',
    isTimeline: false,
    category: 'LEARNING PATHWAY · 03',
    status: 'Primary Focus',
    title: 'Artificial Intelligence & Data Science',
    degree: 'B.Tech Specialization',
    specialization: 'Machine Learning, EDA & Data Analysis',
    location: 'Vishnu Institute of Technology',
    dates: 'Currently pursuing',
    description:
      'Studying exploratory data analysis, statistical reasoning, and machine learning models to turn raw data into meaningful insights.',
    documentsNote: 'AI & Data Science lab records and certifications can be linked here.',
    documentUrl: null,
    x: 616,
    y: 275,
    nodeLeft: '77%',
    nodeTop: '55%',
    sortOrder: 6,
    published: true,
  },
  {
    id: 'edu-practical',
    slug: 'practical_projects',
    isTimeline: false,
    category: 'LEARNING PATHWAY · 04',
    status: 'Hands-On',
    title: 'Practical Projects & Experimentation',
    degree: 'Applied Learning',
    specialization: 'Prototypes, Hackathons & Real Builds',
    location: 'ProjectVerse & Skill Lab',
    dates: 'Iterative experimentation',
    description:
      'Translating classroom concepts into real experiments—from data visualizations to full web platforms and hackathon prototypes.',
    documentsNote: 'Project documentation and demo links are archived in ProjectVerse.',
    documentUrl: null,
    x: 576,
    y: 370,
    nodeLeft: '72%',
    nodeTop: '74%',
    sortOrder: 7,
    published: true,
  },
  {
    id: 'edu-self-learning',
    slug: 'self_learning',
    isTimeline: false,
    category: 'LEARNING PATHWAY · 05',
    status: 'Lifelong Habit',
    title: 'Continuous Self-Learning',
    degree: 'Independent Exploration',
    specialization: 'Community Programs & New Technologies',
    location: 'LIKHITHA.OS Knowledge Archive',
    dates: 'Ongoing',
    description:
      'Learning beyond the syllabus through developer communities, cloud study tracks, and curious self-directed exploration.',
    documentsNote: 'Self-learning badges and program certificates can be linked here.',
    documentUrl: null,
    x: 400,
    y: 430,
    nodeLeft: '50%',
    nodeTop: '86%',
    sortOrder: 8,
    published: true,
  },
];

export const DEFAULT_ACHIEVEMENTS: AchievementData[] = [
  {
    id: 'ach-failathon',
    slug: 'failathon',
    category: 'competitions',
    catLabel: 'COMPETITIONS & HACKATHONS',
    title: 'Failathon 2024',
    org: 'Failathon',
    year: '2024',
    role: '3rd place among 90 teams',
    badgeText: '3rd / 90 Teams',
    description: 'Competitive hackathon milestone where our team earned 3rd place out of 90 participating teams.',
    contribution: 'Collaborated with teammates on ideation, problem framing, and presenting our solution.',
    proofNote: 'Certificate / proof image will be added when available.',
    proofUrl: null,
    x: 160,
    y: 119,
    posLeft: '20%',
    posTop: '22%',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'ach-rnd',
    slug: 'rnd',
    category: 'competitions',
    catLabel: 'COMPETITIONS & HACKATHONS',
    title: 'R&D Hackathon 2024',
    org: 'R&D Hackathon',
    year: '2024',
    role: 'Participant',
    badgeText: null,
    description: 'Participated in R&D Hackathon 2024 to explore research-driven problem solving and prototyping.',
    contribution: 'Contributed to team brainstorming, concept exploration, and solution presentation.',
    proofNote: 'Certificate / proof image will be added when available.',
    proofUrl: null,
    x: 136,
    y: 238,
    posLeft: '17%',
    posTop: '44%',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'ach-techxplore',
    slug: 'techxplore',
    category: 'competitions',
    catLabel: 'COMPETITIONS & HACKATHONS',
    title: 'TechXplore AI&DS 2025',
    org: 'TechXplore AI&DS',
    year: '2025',
    role: 'Participant',
    badgeText: null,
    description: 'Presented the Power Consumption Monitoring & Optimization web application concept at TechXplore AI&DS.',
    contribution: 'Worked on concept design, problem framing, and technical presentation.',
    proofNote: 'Certificate / proof image will be added when available.',
    proofUrl: null,
    x: 384,
    y: 86,
    posLeft: '48%',
    posTop: '16%',
    sortOrder: 3,
    published: true,
  },
  {
    id: 'ach-sih',
    slug: 'sih',
    category: 'competitions',
    catLabel: 'COMPETITIONS & HACKATHONS',
    title: 'Smart India Hackathon 2025',
    org: 'Smart India Hackathon',
    year: '2025',
    role: 'Participant',
    badgeText: null,
    description: 'Participated in Smart India Hackathon 2025 with the Sports Talent Assessment Platform concept.',
    contribution: 'Collaborated on solution ideation, user flow framing, and concept presentation.',
    proofNote: 'Certificate / proof image will be added when available.',
    proofUrl: null,
    x: 176,
    y: 356,
    posLeft: '22%',
    posTop: '66%',
    sortOrder: 4,
    published: true,
  },
  {
    id: 'ach-nss',
    slug: 'nss',
    category: 'volunteering',
    catLabel: 'VOLUNTEERING & COMMUNITY',
    title: 'NSS Volunteer',
    org: 'National Service Scheme (NSS)',
    year: 'Ongoing',
    role: 'Volunteer',
    badgeText: null,
    description: 'Active student volunteer contributing to community service and campus outreach initiatives.',
    contribution: 'Participated in volunteering activities, teamwork, and community support.',
    proofNote: 'Certificate / proof image will be added when available.',
    proofUrl: null,
    x: 352,
    y: 443,
    posLeft: '44%',
    posTop: '82%',
    sortOrder: 5,
    published: true,
  },
  {
    id: 'ach-isro',
    slug: 'isro',
    category: 'volunteering',
    catLabel: 'VOLUNTEERING & COMMUNITY',
    title: 'ISRO Space Model Exhibition Volunteer',
    org: 'ISRO Space Model Exhibition',
    year: 'Volunteering',
    role: 'Exhibition Volunteer',
    badgeText: null,
    description: 'Volunteered at the ISRO Space Model Exhibition, supporting visitors and event coordination.',
    contribution: 'Assisted with event organization and guiding attendees through exhibition displays.',
    proofNote: 'Certificate / proof image will be added when available.',
    proofUrl: null,
    x: 592,
    y: 410,
    posLeft: '74%',
    posTop: '76%',
    sortOrder: 6,
    published: true,
  },
  {
    id: 'ach-gsa',
    slug: 'gsa',
    category: 'programs',
    catLabel: 'GOOGLE PROGRAMS & RECOGNITION',
    title: 'Google Student Ambassador Program 2026',
    org: 'Google',
    year: '2026',
    role: 'Google Student Ambassador',
    badgeText: null,
    description: 'Selected for the Google Student Ambassador Program 2026 to represent and engage with the student tech community.',
    contribution: 'Details of campus initiatives and sessions will be updated as the program progresses.',
    proofNote: 'Certificate / proof image will be added when available.',
    proofUrl: null,
    x: 616,
    y: 151,
    posLeft: '77%',
    posTop: '28%',
    sortOrder: 7,
    published: true,
  },
  {
    id: 'ach-gcaf',
    slug: 'gcaf',
    category: 'programs',
    catLabel: 'GOOGLE PROGRAMS & RECOGNITION',
    title: 'Google Cloud Arcade Facilitator Program 2026',
    org: 'Google Cloud',
    year: '2026',
    role: 'Arcade Facilitator',
    badgeText: null,
    description: 'Part of the Google Cloud Arcade Facilitator Program 2026 supporting peer learning in cloud technologies.',
    contribution: 'Details of facilitator milestones and community support will be updated as the program progresses.',
    proofNote: 'Certificate / proof image will be added when available.',
    proofUrl: null,
    x: 624,
    y: 281,
    posLeft: '78%',
    posTop: '52%',
    sortOrder: 8,
    published: true,
  },
];

export const DEFAULT_CERTIFICATIONS: CertificationData[] = [];
export const DEFAULT_EXPERIENCES: ExperienceData[] = [];
