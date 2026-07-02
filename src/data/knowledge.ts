export interface PersonalInfo {
  name: string
  title: string
  location: string
  email: string
  education: string
  educationDetails: string
  careerGoals: string
  summary: string
}

export interface Skill {
  name: string
  category: string
  description: string
  keywords: string[]
}

export interface KnowledgeProject {
  id: string
  name: string
  tag: string
  summary: string
  technologies: string[]
  keywords: string[]
}

export interface Experience {
  id: string
  role: string
  organization: string
  description: string
  keywords: string[]
}

export interface SocialLink {
  platform: string
  url: string
  keywords: string[]
}

export interface KnowledgeEntry {
  id: string
  keywords: string[]
  response: string
}

export interface KnowledgeBase {
  personal: PersonalInfo
  skills: Skill[]
  projects: KnowledgeProject[]
  experience: Experience[]
  links: SocialLink[]
  intents: KnowledgeEntry[]
}

export const welcomeMessage = `Hello, I'm Ben AI.

I can answer questions about:

• Ben's skills
• Projects
• Experience
• Education
• Technologies
• Contact information

Try asking:

"What projects has Ben built?"`

export const suggestedQuestions = [
  'Who is Ben?',
  'Tell me about the Timetabling System',
  'What technologies does Ben use?',
  'Does Ben know Docker?',
  'Why should I hire Ben?',
  'How can I contact Ben?',
] as const

export const knowledgeBase: KnowledgeBase = {
  personal: {
    name: 'Ben Nziza',
    title: 'Full Stack Developer',
    location: 'Kigali, Rwanda',
    email: 'hello@bennziza.com',
    education: 'Software Engineering Student',
    educationDetails:
      'Ben is pursuing a degree in Software Engineering, combining academic rigor with hands-on project experience across web, mobile, and infrastructure development.',
    careerGoals:
      'To build intelligent, scalable software systems that solve real-world problems — from optimized scheduling platforms to secure cloud infrastructure — while growing as a full-stack engineer and DevOps practitioner.',
    summary:
      "Ben Nziza is a Full Stack Developer, Software Engineering Student, and Linux & DevOps Enthusiast based in Kigali, Rwanda. He builds web applications, mobile apps, intelligent systems, and modern infrastructure solutions.",
  },

  skills: [
    {
      name: 'React',
      category: 'Frontend',
      description:
        'Experience building interactive user interfaces and component-driven architectures for modern web applications.',
      keywords: ['react', 'frontend', 'javascript', 'jsx'],
    },
    {
      name: 'Vue.js',
      category: 'Frontend',
      description:
        'Proficient in Vue.js for building reactive SPAs, including projects like StudyTrack and the Timetabling System frontend.',
      keywords: ['vue', 'vuejs', 'vue.js', 'pinia', 'frontend'],
    },
    {
      name: 'Java',
      category: 'Backend',
      description:
        'Strong foundation in Java OOP, used in Spring Boot backends, Android development, and the Taxi Booking System.',
      keywords: ['java', 'oop', 'backend', 'jvm'],
    },
    {
      name: 'Spring Boot',
      category: 'Backend',
      description:
        'Builds RESTful APIs and backend services with Spring Boot for projects including StudyTrack and the Timetabling System.',
      keywords: ['spring', 'spring boot', 'backend', 'api', 'rest'],
    },
    {
      name: 'Docker',
      category: 'DevOps',
      description:
        'Experienced with containerization, multi-container orchestration, and production Docker deployments with Traefik reverse proxy.',
      keywords: ['docker', 'container', 'containers', 'devops', 'deployment'],
    },
    {
      name: 'Linux',
      category: 'DevOps',
      description:
        'Proficient in Linux server administration across Ubuntu and CentOS, including security hardening and multi-server deployments.',
      keywords: ['linux', 'ubuntu', 'centos', 'server', 'sysadmin', 'devops'],
    },
    {
      name: 'PostgreSQL',
      category: 'Database',
      description:
        'Designs and manages relational databases, used in the Timetabling System for storing scheduling data and constraints.',
      keywords: ['postgresql', 'postgres', 'database', 'sql'],
    },
    {
      name: 'Android Development',
      category: 'Mobile',
      description:
        'Builds native Android applications using Kotlin and Java, including the gamified UbuzimaFun health education app.',
      keywords: ['android', 'kotlin', 'mobile', 'app'],
    },
  ],

  projects: [
    {
      id: 'timetabling',
      name: 'Intelligent School Timetabling System',
      tag: 'Final Year Project',
      summary:
        'An intelligent scheduling platform that automatically generates optimized school timetables using Vue.js, Spring Boot, Python OR-Tools, and PostgreSQL. It eliminates scheduling conflicts and reduces administrative overhead.',
      technologies: ['Vue.js', 'Spring Boot', 'Python OR-Tools', 'PostgreSQL'],
      keywords: ['timetabling', 'timetable', 'scheduling', 'school', 'or-tools', 'final year'],
    },
    {
      id: 'studytrack',
      name: 'StudyTrack',
      tag: 'Productivity Platform',
      summary:
        'A centralized academic productivity platform for planning, tracking, and managing student responsibilities. Built with Vue.js, Tailwind CSS, Pinia, and Spring Boot.',
      technologies: ['Vue.js', 'Tailwind CSS', 'Pinia', 'Spring Boot'],
      keywords: ['studytrack', 'study track', 'productivity', 'tasks', 'academic'],
    },
    {
      id: 'ubuzimafun',
      name: 'UbuzimaFun',
      tag: 'Mobile Application',
      summary:
        'A gamified health education Android app using quizzes, rewards, levels, and achievements to make learning engaging for young people. Built with Kotlin, Java, and Android Studio.',
      technologies: ['Kotlin', 'Java', 'Android Studio'],
      keywords: ['ubuzimafun', 'health', 'mobile', 'gamification', 'android', 'quiz'],
    },
    {
      id: 'infrastructure',
      name: 'Linux Infrastructure & Docker Deployment',
      tag: 'Infrastructure Engineering',
      summary:
        'A production-grade Linux infrastructure with Docker orchestration, Traefik load balancing, WAF protection via ModSecurity, SSL/TLS, and multi-server deployment across Ubuntu and CentOS.',
      technologies: ['Docker', 'Traefik', 'Ubuntu', 'CentOS', 'Apache2', 'Nginx', 'ModSecurity'],
      keywords: ['infrastructure', 'docker', 'linux', 'deployment', 'traefik', 'nginx', 'waf', 'security'],
    },
    {
      id: 'taxi-booking',
      name: 'Taxi Booking System',
      tag: 'Software Engineering',
      summary:
        'A Java OOP-based taxi booking system managing drivers, bookings, and automated fare calculations with clean object-oriented design.',
      technologies: ['Java'],
      keywords: ['taxi', 'booking', 'java', 'oop'],
    },
  ],

  experience: [
    {
      id: 'petno',
      role: 'Software Developer',
      organization: 'PETNO Trust Company',
      description:
        'Contributed to software development initiatives, applying full-stack skills to deliver business solutions in a professional environment.',
      keywords: ['petno', 'trust', 'company', 'work', 'job', 'professional'],
    },
    {
      id: 'mentoring',
      role: 'Academic Mentor',
      organization: 'University Peer Mentoring',
      description:
        'Mentored fellow students in software engineering concepts, programming fundamentals, and project development best practices.',
      keywords: ['mentor', 'mentoring', 'academic', 'teaching', 'tutor'],
    },
    {
      id: 'covid',
      role: 'COVID-19 Volunteer',
      organization: 'Community Health Initiative',
      description:
        'Volunteered during the COVID-19 pandemic, contributing to community health awareness and support efforts in Kigali.',
      keywords: ['covid', 'volunteer', 'community', 'health'],
    },
  ],

  links: [
    {
      platform: 'GitHub',
      url: 'https://github.com/bennziza',
      keywords: ['github', 'code', 'repository', 'repos'],
    },
    {
      platform: 'GitLab',
      url: 'https://gitlab.com/bennziza',
      keywords: ['gitlab'],
    },
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/bennziza',
      keywords: ['linkedin', 'professional', 'network'],
    },
  ],

  intents: [
    {
      id: 'greeting',
      keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon'],
      response:
        "Hello! I'm Ben AI, Ben Nziza's portfolio assistant. Ask me about his projects, skills, experience, or how to get in touch.",
    },
    {
      id: 'thanks',
      keywords: ['thank', 'thanks', 'appreciate'],
      response:
        "You're welcome! Feel free to ask anything else about Ben's work or experience.",
    },
    {
      id: 'fallback',
      keywords: [],
      response:
        "I'm not sure about that specific question, but I can help with Ben's projects, skills, experience, education, technologies, or contact information. Try one of the suggested questions below!",
    },
  ],
}
