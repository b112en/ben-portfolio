import type { Project } from '@/types/project.types'

export const projectsSection = {
  label: 'Portfolio',
  title: 'Selected Work',
  subtitle:
    'A collection of software, mobile applications, infrastructure projects, and intelligent systems designed to solve real-world problems.',
} as const

export const featuredProjects: Project[] = [
  {
    id: 'timetabling',
    title: 'Intelligent School Timetabling System',
    tag: 'Final Year Project',
    problem:
      'Manual timetable creation causes scheduling conflicts, inefficient resource allocation, and significant administrative effort.',
    solution:
      'An intelligent scheduling platform that automatically generates optimized timetables while considering teachers, classrooms, subjects, and time constraints.',
    techStack: ['Vue.js', 'Spring Boot', 'Python OR-Tools', 'PostgreSQL'],
    variant: 'timetabling',
  },
  {
    id: 'ubuzimafun',
    title: 'UbuzimaFun',
    tag: 'Mobile Application',
    problem:
      'Health education is often difficult to keep engaging for young people.',
    solution:
      'A gamified learning platform using quizzes, rewards, levels, achievements, and progression systems.',
    techStack: ['Kotlin', 'Java', 'Android Studio'],
    variant: 'mobile',
  },
  {
    id: 'studytrack',
    title: 'StudyTrack',
    tag: 'Productivity Platform',
    problem:
      'Students manage tasks through scattered tools and communication channels.',
    solution:
      'A centralized platform for planning, tracking, and managing academic responsibilities.',
    techStack: ['Vue.js', 'Tailwind CSS', 'Pinia', 'Spring Boot'],
    variant: 'dashboard',
  },
  {
    id: 'infrastructure',
    title: 'Linux Infrastructure & Docker Deployment',
    tag: 'Infrastructure Engineering',
    problem:
      'Modern applications require secure, scalable deployment environments.',
    solution:
      'Built a secure Linux infrastructure with Docker orchestration, load balancing, WAF protection, SSL/TLS, and multi-server deployment.',
    techStack: [
      'Docker',
      'Traefik',
      'Ubuntu',
      'CentOS',
      'Apache2',
      'Nginx',
      'ModSecurity',
    ],
    variant: 'infrastructure',
    featured: true,
  },
  {
    id: 'taxi-booking',
    title: 'Taxi Booking System',
    tag: 'Software Engineering',
    problem: 'Manual booking management is inefficient.',
    solution:
      'A Java OOP-based system managing drivers, bookings, and fare calculations.',
    techStack: ['Java'],
    variant: 'booking',
  },
]
