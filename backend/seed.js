/**
 * seed.js  —  Populate MongoDB with the original JobPortal mock data
 * Run: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User    = require('./models/User');
const Job     = require('./models/Job');
const Company = require('./models/Company');
const Application = require('./models/Application');

const COMPANIES = [
  { name: 'TechNova Inc.', industry: 'Technology', size: '500-1000', location: 'San Francisco, CA', founded: 2015, logo: 'TN', logoGrad: 'linear-gradient(135deg, #6c63ff, #ff6584)', description: 'TechNova is a leading technology company building the next generation of web and cloud platforms.', openJobs: 12, website: 'https://technova.io', verified: true },
  { name: 'DataSphere Labs', industry: 'Data & AI', size: '100-500', location: 'New York, NY', founded: 2018, logo: 'DS', logoGrad: 'linear-gradient(135deg, #43e97b, #38f9d7)', description: 'DataSphere Labs specializes in AI and machine learning solutions.', openJobs: 7, website: 'https://datasphere.ai' },
  { name: 'PixelCraft Studio', industry: 'Design', size: '50-100', location: 'Remote', founded: 2019, logo: 'PC', logoGrad: 'linear-gradient(135deg, #f093fb, #f5576c)', description: 'PixelCraft Studio is a boutique design agency creating beautiful digital experiences.', openJobs: 4, website: 'https://pixelcraft.studio' },
  { name: 'CloudBase Systems', industry: 'Cloud & Infrastructure', size: '200-500', location: 'Austin, TX', founded: 2016, logo: 'CB', logoGrad: 'linear-gradient(135deg, #4facfe, #00f2fe)', description: 'CloudBase provides enterprise-grade cloud infrastructure solutions.', openJobs: 9, website: 'https://cloudbase.io', verified: true },
  { name: 'StartupHub Co.', industry: 'Business', size: '10-50', location: 'Chicago, IL', founded: 2020, logo: 'SH', logoGrad: 'linear-gradient(135deg, #fa709a, #fee140)', description: 'StartupHub Co. accelerates early-stage startups.', openJobs: 5, website: 'https://startuphub.co' },
  { name: 'BrandWave Agency', industry: 'Marketing', size: '50-200', location: 'Los Angeles, CA', founded: 2014, logo: 'BW', logoGrad: 'linear-gradient(135deg, #fd7943, #ffca28)', description: 'BrandWave is a full-service digital marketing agency.', openJobs: 3, website: 'https://brandwave.agency', verified: true },
  { name: 'AppForge Labs', industry: 'Technology', size: '10-50', location: 'Remote', founded: 2021, logo: 'AF', logoGrad: 'linear-gradient(135deg, #30cfd0, #667eea)', description: 'AppForge Labs builds cross-platform mobile apps.', openJobs: 2, website: 'https://appforge.io' },
  { name: 'SecureNet Corp', industry: 'Security', size: '200-500', location: 'Washington, DC', founded: 2012, logo: 'SN', logoGrad: 'linear-gradient(135deg, #232526, #414345)', description: "SecureNet Corp protects clients' digital assets.", openJobs: 5, website: 'https://securenet.com' }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ Connected to MongoDB');

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Job.deleteMany({}),
    Company.deleteMany({}),
    Application.deleteMany({})
  ]);
  console.log('🗑️  Cleared existing data');

  // Insert companies
  const companies = await Company.insertMany(COMPANIES);
  console.log(`✅ Inserted ${companies.length} companies`);

  // Map company name to ObjectId
  const companyMap = {};
  companies.forEach(c => { companyMap[c.name] = c._id; });

  // Create demo users (plain-text passwords — bcrypt pre-save hook hashes them)
  const seekerUser = await User.create({
    type: 'seeker', name: 'Alex Johnson', email: 'alex@example.com',
    password: 'password123', avatar: 'AJ', title: 'Frontend Developer',
    location: 'San Francisco, CA',
    skills: ['JavaScript', 'React', 'CSS', 'HTML'],
    education: 'B.Sc Computer Science, Stanford University',
    bio: 'Passionate frontend developer with 3 years of experience.'
  });

  const companyUser = await User.create({
    type: 'company', name: 'TechNova Inc.', email: 'hr@technova.io',
    password: 'password123', avatar: 'TN',
    companyId: companyMap['TechNova Inc.'],
    industry: 'Technology', location: 'San Francisco, CA'
  });

  const adminUser = await User.create({
    type: 'admin', name: 'Admin', email: 'admin@jobspark.com',
    password: 'admin123', avatar: 'AD'
  });

  console.log('✅ Inserted 3 demo users');

  // Jobs data
  const JOBS = [
    { title: 'Senior Frontend Developer', company: 'TechNova Inc.', companyId: companyMap['TechNova Inc.'], postedBy: companyUser._id, location: 'San Francisco, CA', type: 'Full-time', category: 'Technology', salary: '$120K - $160K', salaryMin: 120000, salaryMax: 160000, remote: true, description: 'We are looking for a Senior Frontend Developer to join our growing team. You\'ll work on cutting-edge web applications using React and modern JavaScript frameworks.', responsibilities: ['Build and maintain responsive web applications using React.js', 'Collaborate with UI/UX designers to implement pixel-perfect interfaces', 'Optimize application performance and ensure cross-browser compatibility', 'Write clean, maintainable, and well-documented code', 'Participate in code reviews and mentor junior developers'], skills: ['React', 'JavaScript', 'TypeScript', 'CSS', 'HTML', 'Git'], experience: '4+ years', education: "Bachelor's in Computer Science or equivalent", benefits: ['Health insurance', 'Remote work', 'Stock options', '401k', 'Learning budget'], logo: 'TN', logoGrad: 'linear-gradient(135deg, #6c63ff, #ff6584)', applicants: 47, views: 312, verified: true },
    { title: 'Data Scientist', company: 'DataSphere Labs', companyId: companyMap['DataSphere Labs'], location: 'New York, NY', type: 'Full-time', category: 'Data & AI', salary: '$130K - $170K', salaryMin: 130000, salaryMax: 170000, remote: false, description: 'DataSphere Labs is seeking a talented Data Scientist to help us extract insights from complex datasets.', responsibilities: ['Develop and deploy machine learning models at scale', 'Analyze large datasets to uncover trends and actionable insights', 'Build data pipelines and ETL processes', 'Create dashboards and visualizations for stakeholders', 'Collaborate with engineering teams to productionize models'], skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow', 'Pandas', 'Statistics'], experience: '3+ years', education: "Master's in Data Science, Statistics, or related field", benefits: ['Health insurance', 'Gym membership', 'Flexible hours', 'Annual bonus'], logo: 'DS', logoGrad: 'linear-gradient(135deg, #43e97b, #38f9d7)', applicants: 89, views: 541 },
    { title: 'UX/UI Designer', company: 'PixelCraft Studio', companyId: companyMap['PixelCraft Studio'], location: 'Remote', type: 'Full-time', category: 'Design', salary: '$85K - $115K', salaryMin: 85000, salaryMax: 115000, remote: true, description: 'PixelCraft Studio is looking for a creative UX/UI Designer to craft beautiful and intuitive interfaces.', responsibilities: ['Create wireframes, prototypes, and high-fidelity mockups', 'Conduct user research and usability testing', 'Define and maintain design systems and component libraries', 'Collaborate with product managers and developers', 'Iterate on designs based on user feedback and analytics'], skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'CSS', 'Design Systems'], experience: '2+ years', education: "Bachelor's in Design, HCI, or equivalent", benefits: ['Remote work', 'Creative freedom', 'Latest hardware', 'Conference budget'], logo: 'PC', logoGrad: 'linear-gradient(135deg, #f093fb, #f5576c)', applicants: 63, views: 289 },
    { title: 'DevOps Engineer', company: 'CloudBase Systems', companyId: companyMap['CloudBase Systems'], location: 'Austin, TX', type: 'Full-time', category: 'Technology', salary: '$110K - $150K', salaryMin: 110000, salaryMax: 150000, remote: true, description: 'CloudBase Systems is hiring a DevOps Engineer to manage and scale our cloud infrastructure.', responsibilities: ['Design and maintain CI/CD pipelines', 'Manage Kubernetes clusters and Docker containers', 'Monitor system performance and implement improvements', 'Implement security best practices across infrastructure', 'Automate workflows using Infrastructure as Code'], skills: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'CI/CD', 'Linux'], experience: '3+ years', education: "Bachelor's in Computer Science or related field", benefits: ['Remote work', 'Health + dental', '401k matching', 'Home office stipend'], logo: 'CB', logoGrad: 'linear-gradient(135deg, #4facfe, #00f2fe)', applicants: 34, views: 198, verified: true },
    { title: 'Product Manager', company: 'StartupHub Co.', companyId: companyMap['StartupHub Co.'], location: 'Chicago, IL', type: 'Full-time', category: 'Management', salary: '$100K - $140K', salaryMin: 100000, salaryMax: 140000, remote: false, description: 'StartupHub Co. is looking for a passionate Product Manager to drive product vision and strategy.', responsibilities: ['Define product roadmap and strategy aligned with company goals', 'Write detailed product requirements and user stories', 'Work with engineering and design to deliver features', 'Analyze product metrics and user feedback', 'Coordinate launches and go-to-market strategies'], skills: ['Product Strategy', 'Agile', 'Data Analysis', 'User Stories', 'Roadmapping', 'JIRA'], experience: '3+ years', education: "Bachelor's in Business, Engineering, or related field", benefits: ['Health insurance', 'Equity package', 'Flexible PTO', 'Team retreats'], logo: 'SH', logoGrad: 'linear-gradient(135deg, #fa709a, #fee140)', applicants: 71, views: 423 },
    { title: 'Backend Developer (Node.js)', company: 'TechNova Inc.', companyId: companyMap['TechNova Inc.'], postedBy: companyUser._id, location: 'San Francisco, CA', type: 'Full-time', category: 'Technology', salary: '$110K - $145K', salaryMin: 110000, salaryMax: 145000, remote: true, description: "Join TechNova's backend team to build scalable APIs and microservices powering millions of users.", responsibilities: ['Design and develop RESTful and GraphQL APIs', 'Build microservices architecture with Node.js', 'Optimize database queries for performance', 'Implement authentication and security measures', 'Write unit and integration tests'], skills: ['Node.js', 'Express', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Redis'], experience: '3+ years', education: "Bachelor's in Computer Science or equivalent", benefits: ['Remote work', 'Health insurance', 'Stock options', 'Unlimited PTO'], logo: 'TN', logoGrad: 'linear-gradient(135deg, #6c63ff, #ff6584)', applicants: 52, views: 267 },
    { title: 'Marketing Manager', company: 'BrandWave Agency', companyId: companyMap['BrandWave Agency'], location: 'Los Angeles, CA', type: 'Full-time', category: 'Marketing', salary: '$75K - $105K', salaryMin: 75000, salaryMax: 105000, remote: false, description: 'BrandWave Agency is seeking a creative Marketing Manager to lead digital campaigns.', responsibilities: ['Develop and execute multi-channel marketing campaigns', 'Manage SEO/SEM strategies and content marketing', 'Analyze KPIs and optimize campaign performance', 'Collaborate with creative team on campaign assets', 'Build and manage client relationships'], skills: ['Digital Marketing', 'SEO', 'Google Ads', 'Facebook Ads', 'Analytics', 'Content Marketing'], experience: '4+ years', education: "Bachelor's in Marketing, Communications, or related field", benefits: ['Health insurance', 'Creative perks', 'Team events', 'Performance bonus'], logo: 'BW', logoGrad: 'linear-gradient(135deg, #fd7943, #ffca28)', applicants: 28, views: 156, verified: true },
    { title: 'Mobile Developer (React Native)', company: 'AppForge Labs', companyId: companyMap['AppForge Labs'], location: 'Remote', type: 'Contract', category: 'Technology', salary: '$60 - $90/hr', salaryMin: 60, salaryMax: 90, remote: true, description: 'AppForge Labs is looking for a skilled React Native developer to build cross-platform mobile applications.', responsibilities: ['Develop iOS and Android apps using React Native', 'Integrate RESTful APIs and third-party SDKs', 'Optimize app performance and battery usage', 'Write automated tests using Jest and Detox', 'Publish and maintain apps on App Store and Google Play'], skills: ['React Native', 'JavaScript', 'iOS', 'Android', 'Redux', 'API Integration'], experience: '2+ years', education: "Bachelor's in Computer Science or equivalent", benefits: ['Flexible hours', 'Remote work', 'Competitive rates', 'Possible FTE conversion'], logo: 'AF', logoGrad: 'linear-gradient(135deg, #30cfd0, #667eea)', applicants: 19, views: 143 },
    { title: 'Cybersecurity Analyst', company: 'SecureNet Corp', companyId: companyMap['SecureNet Corp'], location: 'Washington, DC', type: 'Full-time', category: 'Security', salary: '$95K - $130K', salaryMin: 95000, salaryMax: 130000, remote: false, description: "SecureNet Corp is hiring a Cybersecurity Analyst to protect our clients' digital assets.", responsibilities: ['Monitor security infrastructure using SIEM tools', 'Conduct vulnerability scans and penetration testing', 'Investigate and respond to security incidents', 'Develop security policies and procedures', 'Train staff on security awareness'], skills: ['SIEM', 'Penetration Testing', 'Network Security', 'Python', 'Incident Response', 'CISSP'], experience: '3+ years', education: "Bachelor's in Cybersecurity, Computer Science, or related field", benefits: ['Top security clearance', 'Continuing education', 'Health benefits', 'Signing bonus'], logo: 'SN', logoGrad: 'linear-gradient(135deg, #232526, #414345)', applicants: 41, views: 287 }
  ];

  const jobs = await Job.insertMany(JOBS);
  console.log(`✅ Inserted ${jobs.length} jobs`);

  await mongoose.disconnect();
  console.log('\n🎉 Seed complete! Demo credentials:');
  console.log('   Seeker  → alex@example.com    / password123');
  console.log('   Company → hr@technova.io      / password123');
  console.log('   Admin   → admin@jobspark.com  / admin123');
}

seed().catch(err => { console.error(err); process.exit(1); });
