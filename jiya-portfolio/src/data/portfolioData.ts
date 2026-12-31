export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
  liveLabel: string;
  repoLabel: string;
  theme: 'canteen' | 'agritrack' | 'skillora';
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface StatItem {
  value: string;
  label: string;
  url?: string;
}

export interface JourneyItem {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: 'teal' | 'cyan';
}

// EDIT: Update your personal details here anytime!
export const profileData = {
  brand: 'JIYA.DEV',
  initials: 'JI',
  name: 'Jiya Shah',
  tagline: 'SY Computer Engineering Student | Explorer • Builder • Learner',
  bio: 'Second-year Computer Engineering student passionate about solving real-world problems and building functional software. Currently strengthening Data Structures & Algorithms, writing code in Python & C, and crafting clean web interfaces.',
  email: 'jiya.shah@example.com',
  githubUrl: 'https://github.com/JIYA-R5',
  linkedinUrl: 'https://www.linkedin.com/in/jiya-shah-79ab51391/',
  resumeUrl: '/resume.pdf',
  highlights: [
    '🚀 3 Deployed Projects',
    '💻 120+ GitHub Contributions',
    '🧠 DSA & Hackathon Enthusiast',
  ],
};

export const projectsData: Project[] = [
  {
    id: 'svit-canteen',
    title: 'SVIT Canteen',
    description:
      'Responsive web app enabling campus students to browse daily canteen menus and pre-order meals to cut break-time wait queues.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    liveUrl: 'https://svit-canteen-frontend.vercel.app/',
    repoUrl: 'https://github.com/JIYA-R5/svit-canteen-frontend',
    liveLabel: 'Live Demo',
    repoLabel: 'Source Code',
    theme: 'canteen',
  },
  {
    id: 'agritrack',
    title: 'AgriTrack (Agritech)',
    description:
      'Flask-based smart agriculture dashboard visualizing soil moisture, temperature, and IoT sensor telemetry for data-driven crop care.',
    techStack: ['Python', 'Flask', 'Data Analysis', 'IoT'],
    liveUrl: 'https://agritech-hazel.vercel.app/',
    repoUrl: 'https://github.com/JIYA-R5/Agritech',
    liveLabel: 'View Project',
    repoLabel: 'GitHub Repo',
    theme: 'agritrack',
  },
  {
    id: 'skillora',
    title: 'Skillora (ResumeJD_Matcher)',
    description:
      'NLP-powered ATS matcher built with Streamlit that scores resume-to-JD compatibility and pinpoints missing technical keywords.',
    techStack: ['Python', 'Streamlit', 'NLP', 'ATS Matcher'],
    liveUrl: 'https://matchresume-delta.vercel.app/',
    repoUrl: 'https://github.com/JIYA-R5/resume-jd-matcher',
    liveLabel: 'Live App',
    repoLabel: 'GitHub Repo',
    theme: 'skillora',
  },
];

export const skillsData: SkillCategory[] = [
  {
    category: 'Languages',
    items: ['Python', 'C', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'Frameworks & Libs',
    items: ['React', 'Tailwind CSS', 'Flask', 'Streamlit', 'Pandas / NLP'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git & GitHub', 'Vercel', 'VS Code', 'Linux Basics'],
  },
  {
    category: 'Core CS Focus',
    items: ['DSA', 'OOP', 'DBMS', 'Problem Solving'],
  },
];

export const statsData: StatItem[] = [
  { value: '120+', label: 'GitHub Contributions', url: 'https://github.com/yourusername' },
  { value: '50+', label: 'DSA Problems Solved', url: 'https://leetcode.com/yourusername' },
  { value: '3', label: 'Live Deployed Apps' },
  { value: 'SY', label: 'Computer Engineering' },
];

export const journeyData: JourneyItem[] = [
  {
    period: '2025 – 2029 (Expected) • Current: SY',
    title: 'B.E. / B.Tech in Computer Engineering',
    subtitle: 'SVIT (Update with Full College Name) • CGPA: 8.5+ (Edit)',
    description:
      'Core coursework: Data Structures, Digital Logic, Object-Oriented Programming, and Discrete Mathematics.',
    accentColor: 'teal',
  },
  {
    period: '2025 – Present',
    title: 'Hackathons & Technical Communities',
    subtitle: 'Hands-on Prototyping & Open Source',
    description:
      'Built rapid prototypes like AgriTrack & Skillora, exploring Python backends, NLP tools, and collaborative Git workflows.',
    accentColor: 'cyan',
  },
];