import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '../../uploads');

const detectLocalAsset = (extensions, preferredPrefixes = [], excludePrefixes = []) => {
  if (!fs.existsSync(uploadsDir)) return '';
  const files = fs.readdirSync(uploadsDir).filter((file) => {
    if (file.startsWith('.')) return false;
    const lower = file.toLowerCase();
    if (excludePrefixes.some((prefix) => lower.startsWith(prefix))) return false;
    return extensions.some((ext) => lower.endsWith(ext));
  });

  if (files.length === 0) return '';

  const preferred = files.find((file) => {
    const lower = file.toLowerCase();
    return preferredPrefixes.some((prefix) => lower.startsWith(prefix));
  });

  const chosen = preferred || files[0];
  return `/uploads/${encodeURIComponent(chosen)}`;
};

const uploadedFileExists = (urlPath) => {
  if (!urlPath || !urlPath.startsWith('/uploads/')) return false;
  const decodedName = decodeURIComponent(path.basename(urlPath));
  return fs.existsSync(path.join(uploadsDir, decodedName));
};

const PROJECTS_SEED = [
  {
    title: 'Krushi Seva Kendra Management System',
    slug: 'krushi-seva-kendra-management-system',
    summary:
      'Developing a management system to automate daily operations, inventory, and agricultural product stock management.',
    description:
      '• Developing a management system to automate daily operations, inventory, and agricultural product stock management.\n• Implementing billing with GST calculation, quotation generation, customer credit/installment tracking, supplier records, and expense management.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'SQLite', 'Tailwind CSS'],
    githubUrl: '',
    liveUrl: '',
    screenshots: ['/uploads/project-krushi-seva-kendra.jpg'],
    category: 'Management System (Ongoing)',
    featured: true,
    order: 1,
  },
  {
    title: 'Trip Management System (CloudTrip)',
    slug: 'trip-management-system-cloudtrip',
    summary:
      'Full-stack system for trip booking and management with user registration, login, trip search, booking, booking history, and live trip tracking.',
    description:
      '• Developed a full-stack system for trip booking and management with user registration, login, trip search, booking, and booking history.\n• Designed MySQL database tables and RESTful APIs; integrated frontend and backend and implemented live trip tracking with Google Maps API.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    githubUrl: '',
    liveUrl: '',
    screenshots: ['/uploads/project-cloudtrip.jpg'],
    category: 'Management System',
    featured: true,
    order: 2,
  },
  {
    title: 'Mess Management System',
    slug: 'mess-management-system',
    summary:
      'Full-stack system to manage student meal records, attendance, expense tracking, and automated monthly billing.',
    description:
      '• Developed a full-stack system to manage student meal records, attendance, and monthly billing.\n• Implemented admin features for meal management, user records, and expense tracking.\n• Created RESTful APIs and integrated MongoDB for data storage and CRUD operations.\n• Designed a responsive dashboard using React.js and Tailwind CSS, with automated billing and meal tracking.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    githubUrl: '',
    liveUrl: '',
    screenshots: ['/uploads/project-mess-management.svg'],
    category: 'Management System',
    featured: true,
    order: 3,
  },
];

export const seedDatabase = async () => {
  const detectedPhoto = detectLocalAsset(
    ['.jpg', '.jpeg', '.png', '.webp'],
    ['profile', 'avatar', 'atharv', 'whatsapp'],
    ['project-']
  );
  const detectedResume = detectLocalAsset(['.pdf'], ['resume', 'cv', 'atharv']);

  // 1. Seed or sync Profile, Education, and Certificates
  const existingProfile = await Profile.findOne();
  if (!existingProfile) {
    await Profile.create({
      name: 'Atharv Manik Pawar',
      role: 'Full Stack Developer',
      email: 'atharvapawar0860@gmail.com',
      phone: '8010656042',
      location: 'Maharashtra, India',
      github: 'https://github.com/atharv4507a',
      linkedin: 'https://linkedin.com/in/atharvpawar45',
      about:
        'I am a Full Stack Developer with experience in building responsive web applications using React.js, Node.js, Express.js and MongoDB. I enjoy developing practical management systems, creating modern user interfaces and integrating frontend applications with backend APIs. I am passionate about learning new technologies and building scalable applications.',
      profileImageUrl: detectedPhoto,
      resumePdfUrl: detectedResume,
      education: [
        {
          degree: 'B.E. Computer Engineering',
          institution: 'D.Y. Patil Agriculture and Technical University, Talsande',
          duration: '2022–2026',
          details: '',
        },
      ],
      certificates: [
        {
          title: 'Java Programming: Beginner to Master',
          issuer: 'Udemy',
          date: '',
          credentialUrl: '',
        },
        {
          title: 'Experiential Learning',
          issuer: 'Ministry of Electronics and Information Technology, Government of India',
          date: '',
          credentialUrl: '',
        },
      ],
    });
    console.log('Seeded profile, education, and certificates');
  } else {
    let changed = false;
    const isProjectImage = existingProfile.profileImageUrl?.startsWith('/uploads/project-');
    if (
      detectedPhoto &&
      (!existingProfile.profileImageUrl || isProjectImage || !uploadedFileExists(existingProfile.profileImageUrl))
    ) {
      existingProfile.profileImageUrl = detectedPhoto;
      changed = true;
    }
    if (detectedResume && (!existingProfile.resumePdfUrl || !uploadedFileExists(existingProfile.resumePdfUrl))) {
      existingProfile.resumePdfUrl = detectedResume;
      changed = true;
    }
    if (changed) {
      await existingProfile.save();
      console.log('Synced profile photo and resume PDF from uploads folder');
    }
  }

  // 2. Seed Technical Skills
  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    const skills = [
      { name: 'HTML5', category: 'Frontend', proficiency: 92, order: 1 },
      { name: 'CSS3', category: 'Frontend', proficiency: 90, order: 2 },
      { name: 'JavaScript', category: 'Frontend', proficiency: 90, order: 3 },
      { name: 'React.js', category: 'Frontend', proficiency: 90, order: 4 },
      { name: 'Tailwind CSS', category: 'Frontend', proficiency: 92, order: 5 },
      { name: 'Node.js', category: 'Backend', proficiency: 88, order: 6 },
      { name: 'Express.js', category: 'Backend', proficiency: 88, order: 7 },
      { name: 'REST APIs', category: 'Backend', proficiency: 90, order: 8 },
      { name: 'MongoDB', category: 'Database', proficiency: 88, order: 9 },
      { name: 'MySQL', category: 'Database', proficiency: 82, order: 10 },
      { name: 'SQLite', category: 'Database', proficiency: 80, order: 11 },
      { name: 'Git', category: 'Tools & Deployment', proficiency: 88, order: 12 },
      { name: 'GitHub', category: 'Tools & Deployment', proficiency: 90, order: 13 },
      { name: 'Postman', category: 'Tools & Deployment', proficiency: 88, order: 14 },
      { name: 'Jira', category: 'Tools & Deployment', proficiency: 80, order: 15 },
      { name: 'VS Code', category: 'Tools & Deployment', proficiency: 95, order: 16 },
      { name: 'Vercel', category: 'Tools & Deployment', proficiency: 85, order: 17 },
      { name: 'Netlify', category: 'Tools & Deployment', proficiency: 85, order: 18 },
    ];
    await Skill.insertMany(skills);
    console.log('Seeded 18 technical skills');
  }

  // 3. Seed Work Experience (separate entries, not merged)
  const expCount = await Experience.countDocuments();
  if (expCount === 0) {
    await Experience.insertMany([
      {
        role: 'Junior Software Developer',
        company: 'CloudRegex Infotech Pvt. Ltd.',
        location: 'Baramati',
        duration: 'September 2025 – August 2026',
        employmentType: 'Full-Time',
        highlights: [
          'Developed business management applications and responsive interfaces.',
          'Worked on inventory, billing and management modules.',
          'Integrated frontend applications with backend APIs and databases.',
          'Performed debugging, testing and deployment.',
        ],
        order: 1,
      },
      {
        role: 'Software Developer Intern',
        company: 'CloudRegex Infotech Pvt. Ltd.',
        location: 'Baramati',
        duration: '1 June 2025 – 31 August 2025',
        employmentType: 'Internship',
        highlights: [],
        order: 2,
      },
    ]);
    console.log('Seeded work experience entries');
  }

  // 4. Seed or sync Featured Projects with authentic details
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(PROJECTS_SEED);
    console.log('Seeded 3 featured projects');
  } else {
    for (const item of PROJECTS_SEED) {
      const existing = await Project.findOne({ slug: item.slug });
      if (existing) {
        let updated = false;
        if (!existing.summary && existing.technologies.length === 0) {
          existing.summary = item.summary;
          existing.description = item.description;
          existing.technologies = item.technologies;
          existing.category = item.category;
          updated = true;
        }
        if (!existing.screenshots || existing.screenshots.length === 0) {
          existing.screenshots = item.screenshots;
          updated = true;
        }
        if (updated) await existing.save();
      }
    }
  }
};
