// ============================================
//  JOB PORTAL - MOCK DATA
// ============================================

const JOBS_DATA = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechNova Inc.",
    companyId: 1,
    location: "San Francisco, CA",
    type: "Full-time",
    category: "Technology",
    salary: "$120K - $160K",
    salaryMin: 120000,
    salaryMax: 160000,
    remote: true,
    posted: "2 days ago",
    postedDate: new Date(Date.now() - 2 * 24 * 3600000),
    description: "We are looking for a Senior Frontend Developer to join our growing team. You'll work on cutting-edge web applications using React and modern JavaScript frameworks, collaborating with design and backend teams to deliver exceptional user experiences.",
    responsibilities: [
      "Build and maintain responsive web applications using React.js",
      "Collaborate with UI/UX designers to implement pixel-perfect interfaces",
      "Optimize application performance and ensure cross-browser compatibility",
      "Write clean, maintainable, and well-documented code",
      "Participate in code reviews and mentor junior developers"
    ],
    skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML", "Git"],
    experience: "4+ years",
    education: "Bachelor's in Computer Science or equivalent",
    benefits: ["Health insurance", "Remote work", "Stock options", "401k", "Learning budget"],
    logo: "TN",
    logoGrad: "linear-gradient(135deg, #6c63ff, #ff6584)",
    applicants: 47,
    views: 312,
    verified: true
  },
  {
    id: 2,
    title: "Data Scientist",
    company: "DataSphere Labs",
    companyId: 2,
    location: "New York, NY",
    type: "Full-time",
    category: "Data & AI",
    salary: "$130K - $170K",
    salaryMin: 130000,
    salaryMax: 170000,
    remote: false,
    posted: "1 day ago",
    postedDate: new Date(Date.now() - 1 * 24 * 3600000),
    description: "DataSphere Labs is seeking a talented Data Scientist to help us extract insights from complex datasets. You'll build machine learning models, develop predictive analytics solutions, and work closely with business stakeholders.",
    responsibilities: [
      "Develop and deploy machine learning models at scale",
      "Analyze large datasets to uncover trends and actionable insights",
      "Build data pipelines and ETL processes",
      "Create dashboards and visualizations for stakeholders",
      "Collaborate with engineering teams to productionize models"
    ],
    skills: ["Python", "Machine Learning", "SQL", "TensorFlow", "Pandas", "Statistics"],
    experience: "3+ years",
    education: "Master's in Data Science, Statistics, or related field",
    benefits: ["Health insurance", "Gym membership", "Flexible hours", "Annual bonus"],
    logo: "DS",
    logoGrad: "linear-gradient(135deg, #43e97b, #38f9d7)",
    applicants: 89,
    views: 541
  },
  {
    id: 3,
    title: "UX/UI Designer",
    company: "PixelCraft Studio",
    companyId: 3,
    location: "Remote",
    type: "Full-time",
    category: "Design",
    salary: "$85K - $115K",
    salaryMin: 85000,
    salaryMax: 115000,
    remote: true,
    posted: "3 days ago",
    postedDate: new Date(Date.now() - 3 * 24 * 3600000),
    description: "PixelCraft Studio is looking for a creative UX/UI Designer to craft beautiful and intuitive interfaces. You'll work on mobile and web products used by millions of users worldwide.",
    responsibilities: [
      "Create wireframes, prototypes, and high-fidelity mockups",
      "Conduct user research and usability testing",
      "Define and maintain design systems and component libraries",
      "Collaborate with product managers and developers",
      "Iterate on designs based on user feedback and analytics"
    ],
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "CSS", "Design Systems"],
    experience: "2+ years",
    education: "Bachelor's in Design, HCI, or equivalent",
    benefits: ["Remote work", "Creative freedom", "Latest hardware", "Conference budget"],
    logo: "PC",
    logoGrad: "linear-gradient(135deg, #f093fb, #f5576c)",
    applicants: 63,
    views: 289
  },
  {
    id: 4,
    title: "DevOps Engineer",
    company: "CloudBase Systems",
    companyId: 4,
    location: "Austin, TX",
    type: "Full-time",
    category: "Technology",
    salary: "$110K - $150K",
    salaryMin: 110000,
    salaryMax: 150000,
    remote: true,
    posted: "5 days ago",
    postedDate: new Date(Date.now() - 5 * 24 * 3600000),
    description: "CloudBase Systems is hiring a DevOps Engineer to manage and scale our cloud infrastructure. You'll work with modern DevOps tools to ensure reliable, scalable, and secure deployments.",
    responsibilities: [
      "Design and maintain CI/CD pipelines",
      "Manage Kubernetes clusters and Docker containers",
      "Monitor system performance and implement improvements",
      "Implement security best practices across infrastructure",
      "Automate workflows using Infrastructure as Code"
    ],
    skills: ["Docker", "Kubernetes", "AWS", "Terraform", "CI/CD", "Linux"],
    experience: "3+ years",
    education: "Bachelor's in Computer Science or related field",
    benefits: ["Remote work", "Health + dental", "401k matching", "Home office stipend"],
    logo: "CB",
    logoGrad: "linear-gradient(135deg, #4facfe, #00f2fe)",
    applicants: 34,
    views: 198,
    verified: true
  },
  {
    id: 5,
    title: "Product Manager",
    company: "StartupHub Co.",
    companyId: 5,
    location: "Chicago, IL",
    type: "Full-time",
    category: "Management",
    salary: "$100K - $140K",
    salaryMin: 100000,
    salaryMax: 140000,
    remote: false,
    posted: "1 week ago",
    postedDate: new Date(Date.now() - 7 * 24 * 3600000),
    description: "StartupHub Co. is looking for a passionate Product Manager to drive product vision and strategy. You'll work at the intersection of business, design, and technology to build products users love.",
    responsibilities: [
      "Define product roadmap and strategy aligned with company goals",
      "Write detailed product requirements and user stories",
      "Work with engineering and design to deliver features",
      "Analyze product metrics and user feedback",
      "Coordinate launches and go-to-market strategies"
    ],
    skills: ["Product Strategy", "Agile", "Data Analysis", "User Stories", "Roadmapping", "JIRA"],
    experience: "3+ years",
    education: "Bachelor's in Business, Engineering, or related field",
    benefits: ["Health insurance", "Equity package", "Flexible PTO", "Team retreats"],
    logo: "SH",
    logoGrad: "linear-gradient(135deg, #fa709a, #fee140)",
    applicants: 71,
    views: 423
  },
  {
    id: 6,
    title: "Backend Developer (Node.js)",
    company: "TechNova Inc.",
    companyId: 1,
    location: "San Francisco, CA",
    type: "Full-time",
    category: "Technology",
    salary: "$110K - $145K",
    salaryMin: 110000,
    salaryMax: 145000,
    remote: true,
    posted: "4 days ago",
    postedDate: new Date(Date.now() - 4 * 24 * 3600000),
    description: "Join TechNova's backend team to build scalable APIs and microservices powering millions of users. You'll work with Node.js, GraphQL, and modern cloud architecture.",
    responsibilities: [
      "Design and develop RESTful and GraphQL APIs",
      "Build microservices architecture with Node.js",
      "Optimize database queries for performance",
      "Implement authentication and security measures",
      "Write unit and integration tests"
    ],
    skills: ["Node.js", "Express", "GraphQL", "PostgreSQL", "MongoDB", "Redis"],
    experience: "3+ years",
    education: "Bachelor's in Computer Science or equivalent",
    benefits: ["Remote work", "Health insurance", "Stock options", "Unlimited PTO"],
    logo: "TN",
    logoGrad: "linear-gradient(135deg, #6c63ff, #ff6584)",
    applicants: 52,
    views: 267
  },
  {
    id: 7,
    title: "Marketing Manager",
    company: "BrandWave Agency",
    companyId: 6,
    location: "Los Angeles, CA",
    type: "Full-time",
    category: "Marketing",
    salary: "$75K - $105K",
    salaryMin: 75000,
    salaryMax: 105000,
    remote: false,
    posted: "6 days ago",
    postedDate: new Date(Date.now() - 6 * 24 * 3600000),
    description: "BrandWave Agency is seeking a creative Marketing Manager to lead digital campaigns for our clients. You'll develop comprehensive marketing strategies across social media, email, SEO, and paid media.",
    responsibilities: [
      "Develop and execute multi-channel marketing campaigns",
      "Manage SEO/SEM strategies and content marketing",
      "Analyze KPIs and optimize campaign performance",
      "Collaborate with creative team on campaign assets",
      "Build and manage client relationships"
    ],
    skills: ["Digital Marketing", "SEO", "Google Ads", "Facebook Ads", "Analytics", "Content Marketing"],
    experience: "4+ years",
    education: "Bachelor's in Marketing, Communications, or related field",
    benefits: ["Health insurance", "Creative perks", "Team events", "Performance bonus"],
    logo: "BW",
    logoGrad: "linear-gradient(135deg, #fd7943, #ffca28)",
    applicants: 28,
    views: 156,
    verified: true
  },
  {
    id: 8,
    title: "Mobile Developer (React Native)",
    company: "AppForge Labs",
    companyId: 7,
    location: "Remote",
    type: "Contract",
    category: "Technology",
    salary: "$60 - $90/hr",
    salaryMin: 60,
    salaryMax: 90,
    remote: true,
    posted: "2 days ago",
    postedDate: new Date(Date.now() - 2 * 24 * 3600000),
    description: "AppForge Labs is looking for a skilled React Native developer to build cross-platform mobile applications. This is a 6-month contract with potential for full-time conversion.",
    responsibilities: [
      "Develop iOS and Android apps using React Native",
      "Integrate RESTful APIs and third-party SDKs",
      "Optimize app performance and battery usage",
      "Write automated tests using Jest and Detox",
      "Publish and maintain apps on App Store and Google Play"
    ],
    skills: ["React Native", "JavaScript", "iOS", "Android", "Redux", "API Integration"],
    experience: "2+ years",
    education: "Bachelor's in Computer Science or equivalent",
    benefits: ["Flexible hours", "Remote work", "Competitive rates", "Possible FTE conversion"],
    logo: "AF",
    logoGrad: "linear-gradient(135deg, #30cfd0, #667eea)",
    applicants: 19,
    views: 143
  },
  {
    id: 9,
    title: "Cybersecurity Analyst",
    company: "SecureNet Corp",
    companyId: 8,
    location: "Washington, DC",
    type: "Full-time",
    category: "Security",
    salary: "$95K - $130K",
    salaryMin: 95000,
    salaryMax: 130000,
    remote: false,
    posted: "3 days ago",
    postedDate: new Date(Date.now() - 3 * 24 * 3600000),
    description: "SecureNet Corp is hiring a Cybersecurity Analyst to protect our clients' digital assets. You'll monitor systems for threats, conduct vulnerability assessments, and respond to incidents.",
    responsibilities: [
      "Monitor security infrastructure using SIEM tools",
      "Conduct vulnerability scans and penetration testing",
      "Investigate and respond to security incidents",
      "Develop security policies and procedures",
      "Train staff on security awareness"
    ],
    skills: ["SIEM", "Penetration Testing", "Network Security", "Python", "Incident Response", "CISSP"],
    experience: "3+ years",
    education: "Bachelor's in Cybersecurity, Computer Science, or related field",
    benefits: ["Top security clearance", "Continuing education", "Health benefits", "Signing bonus"],
    logo: "SN",
    logoGrad: "linear-gradient(135deg, #232526, #414345)",
    applicants: 41,
    views: 287
  }
];

const COMPANIES_DATA = [
  {
    id: 1,
    name: "TechNova Inc.",
    industry: "Technology",
    size: "500-1000",
    location: "San Francisco, CA",
    founded: 2015,
    logo: "TN",
    logoGrad: "linear-gradient(135deg, #6c63ff, #ff6584)",
    description: "TechNova is a leading technology company building the next generation of web and cloud platforms. We're passionate about innovation and helping businesses scale.",
    openJobs: 12,
    website: "https://technova.io"
  },
  {
    id: 2,
    name: "DataSphere Labs",
    industry: "Data & AI",
    size: "100-500",
    location: "New York, NY",
    founded: 2018,
    logo: "DS",
    logoGrad: "linear-gradient(135deg, #43e97b, #38f9d7)",
    description: "DataSphere Labs specializes in AI and machine learning solutions that transform raw data into business intelligence.",
    openJobs: 7,
    website: "https://datasphere.ai"
  },
  {
    id: 3,
    name: "PixelCraft Studio",
    industry: "Design",
    size: "50-100",
    location: "Remote",
    founded: 2019,
    logo: "PC",
    logoGrad: "linear-gradient(135deg, #f093fb, #f5576c)",
    description: "PixelCraft Studio is a boutique design agency creating beautiful digital experiences for startups and enterprises worldwide.",
    openJobs: 4,
    website: "https://pixelcraft.studio"
  },
  {
    id: 4,
    name: "CloudBase Systems",
    industry: "Cloud & Infrastructure",
    size: "200-500",
    location: "Austin, TX",
    founded: 2016,
    logo: "CB",
    logoGrad: "linear-gradient(135deg, #4facfe, #00f2fe)",
    description: "CloudBase provides enterprise-grade cloud infrastructure solutions with a focus on scalability and reliability.",
    openJobs: 9,
    website: "https://cloudbase.io"
  },
  {
    id: 5,
    name: "StartupHub Co.",
    industry: "Business",
    size: "10-50",
    location: "Chicago, IL",
    founded: 2020,
    logo: "SH",
    logoGrad: "linear-gradient(135deg, #fa709a, #fee140)",
    description: "StartupHub Co. accelerates early-stage startups with product development, go-to-market strategy, and funding connections.",
    openJobs: 5,
    website: "https://startuphub.co"
  },
  {
    id: 6,
    name: "BrandWave Agency",
    industry: "Marketing",
    size: "50-200",
    location: "Los Angeles, CA",
    founded: 2014,
    logo: "BW",
    logoGrad: "linear-gradient(135deg, #fd7943, #ffca28)",
    description: "BrandWave is a full-service digital marketing agency helping brands connect with their audiences through creative campaigns.",
    openJobs: 3,
    website: "https://brandwave.agency"
  }
];

const CATEGORIES = [
  { name: "Technology", icon: "💻", count: 47 },
  { name: "Design", icon: "🎨", count: 23 },
  { name: "Data & AI", icon: "🤖", count: 31 },
  { name: "Marketing", icon: "📣", count: 18 },
  { name: "Management", icon: "📊", count: 15 },
  { name: "Finance", icon: "💰", count: 12 },
  { name: "Security", icon: "🔒", count: 9 },
  { name: "Healthcare", icon: "🏥", count: 7 }
];

const AI_SKILL_COURSES = {
  "React": [
    { platform: "Udemy", name: "The Complete React Developer Course", url: "#", tag: "Bestseller" },
    { platform: "Coursera", name: "React Basics by Meta", url: "#", tag: "Free Audit" },
    { platform: "freeCodeCamp", name: "React Full Course 2024", url: "#", tag: "Free" }
  ],
  "TypeScript": [
    { platform: "Udemy", name: "Understanding TypeScript", url: "#", tag: "Popular" },
    { platform: "Pluralsight", name: "TypeScript Fundamentals", url: "#", tag: "30-day trial" }
  ],
  "Python": [
    { platform: "Coursera", name: "Python for Everybody by Michigan", url: "#", tag: "Free Audit" },
    { platform: "Udemy", name: "100 Days of Code: Python Bootcamp", url: "#", tag: "Bestseller" },
    { platform: "freeCodeCamp", name: "Python Full Course 2024", url: "#", tag: "Free" }
  ],
  "Machine Learning": [
    { platform: "Coursera", name: "Machine Learning Specialization by DeepLearning.AI", url: "#", tag: "Most Popular" },
    { platform: "fast.ai", name: "Practical Deep Learning for Coders", url: "#", tag: "Free" }
  ],
  "Docker": [
    { platform: "Udemy", name: "Docker & Kubernetes: The Practical Guide", url: "#", tag: "Bestseller" },
    { platform: "Docker.com", name: "Docker Official Getting Started", url: "#", tag: "Free" }
  ],
  "Kubernetes": [
    { platform: "Linux Foundation", name: "Certified Kubernetes Administrator (CKA)", url: "#", tag: "Certification" },
    { platform: "Udemy", name: "Kubernetes Mastery", url: "#", tag: "Popular" }
  ],
  "AWS": [
    { platform: "AWS", name: "AWS Cloud Practitioner Essentials", url: "#", tag: "Official" },
    { platform: "A Cloud Guru", name: "AWS Solutions Architect", url: "#", tag: "Certification" }
  ],
  "Figma": [
    { platform: "Figma", name: "Learn Figma: Official Courses", url: "#", tag: "Free" },
    { platform: "Udemy", name: "Figma UI UX Design Essentials", url: "#", tag: "Popular" }
  ],
  "SQL": [
    { platform: "Codecademy", name: "Learn SQL", url: "#", tag: "Free Trial" },
    { platform: "Khan Academy", name: "Intro to SQL", url: "#", tag: "Free" }
  ],
  "Node.js": [
    { platform: "Udemy", name: "The Complete Node.js Developer Course", url: "#", tag: "Bestseller" },
    { platform: "freeCodeCamp", name: "Node.js Full Course 2024", url: "#", tag: "Free" }
  ],
  "TensorFlow": [
    { platform: "Coursera", name: "DeepLearning.AI TensorFlow Developer", url: "#", tag: "Certification" },
    { platform: "TensorFlow.org", name: "Learn TensorFlow: Official Tutorials", url: "#", tag: "Free" }
  ],
  "Penetration Testing": [
    { platform: "Offensive Security", name: "OSCP Certification", url: "#", tag: "Certification" },
    { platform: "TryHackMe", name: "Complete Beginner Path", url: "#", tag: "Free Tier" }
  ],
  "React Native": [
    { platform: "Udemy", name: "React Native - The Practical Guide", url: "#", tag: "Bestseller" },
    { platform: "freeCodeCamp", name: "React Native Course 2024", url: "#", tag: "Free" }
  ],
  "default": [
    { platform: "Coursera", name: "IBM Professional Certificate Programs", url: "#", tag: "Popular" },
    { platform: "Udemy", name: "Skill-Specific Bootcamps", url: "#", tag: "Various" },
    { platform: "LinkedIn Learning", name: "Professional Skills Development", url: "#", tag: "Free Trial" }
  ]
};

// Storage helpers
const Storage = {
  get: (key) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch { return null; }
  },
  set: (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { }
  },
  remove: (key) => {
    try { localStorage.removeItem(key); } catch { }
  }
};

// Mock users DB
function initUserDB() {
  if (!Storage.get('jp_users')) {
    Storage.set('jp_users', [
      {
        id: 1,
        type: 'seeker',
        name: 'Alex Johnson',
        email: 'alex@example.com',
        password: 'password123',
        avatar: 'AJ',
        title: 'Frontend Developer',
        location: 'San Francisco, CA',
        skills: ['JavaScript', 'React', 'CSS', 'HTML'],
        education: "B.Sc Computer Science, Stanford University",
        bio: "Passionate frontend developer with 3 years of experience building modern web applications.",
        appliedJobs: [],
        savedJobs: []
      },
      {
        id: 2,
        type: 'company',
        name: 'TechNova Inc.',
        email: 'hr@technova.io',
        password: 'password123',
        avatar: 'TN',
        companyId: 1,
        industry: "Technology",
        location: "San Francisco, CA",
        postedJobs: [1, 6]
      },
      {
        id: 999,
        type: 'admin',
        name: 'Admin',
        email: 'admin@jobspark.com',
        password: 'admin123',
        avatar: 'AD'
      }
    ]);
  }
}

initUserDB();
