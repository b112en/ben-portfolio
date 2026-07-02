import {
  knowledgeBase,
  suggestedQuestions,
  type KnowledgeBase,
} from '@/data/knowledge'

interface MatchResult {
  score: number
  response: string
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function safeBuilder(key: string): string | null {
  try {
    return responses.get(key)?.() ?? null
  } catch {
    return null
  }
}

function scoreKeywords(query: string, keywords: string[]): number {
  const normalizedQuery = normalize(query)
  let score = 0

  for (const keyword of keywords) {
    const normalizedKeyword = normalize(keyword)
    if (normalizedQuery === normalizedKeyword) {
      score += 10
    } else if (normalizedQuery.includes(normalizedKeyword)) {
      score += normalizedKeyword.split(' ').length > 1 ? 5 : 3
    } else if (normalizedKeyword.split(' ').every((word) => normalizedQuery.includes(word))) {
      score += 4
    }
  }

  return score
}

function formatProjectsList(): string {
  return knowledgeBase.projects
    .map(
      (p) =>
        `**${p.name}** (${p.tag})\n${p.summary}\nTechnologies: ${p.technologies.join(', ')}`,
    )
    .join('\n\n')
}

function formatSkillsList(): string {
  const grouped = knowledgeBase.skills.reduce<Record<string, string[]>>(
    (acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = []
      acc[skill.category].push(skill.name)
      return acc
    },
    {},
  )

  return Object.entries(grouped)
    .map(([category, skills]) => `**${category}:** ${skills.join(', ')}`)
    .join('\n')
}

function formatExperienceList(): string {
  return knowledgeBase.experience
    .map((e) => `**${e.role}** at ${e.organization}\n${e.description}`)
    .join('\n\n')
}

function formatLinks(): string {
  return knowledgeBase.links
    .map((l) => `• **${l.platform}:** ${l.url}`)
    .join('\n')
}

function buildResponses(base: KnowledgeBase): Map<string, () => string> {
  const { personal, projects, skills } = base
  const getProject = (id: string) => projects.find((proj) => proj.id === id)
  const getSkill = (name: string) => skills.find((s) => s.name === name)

  return new Map([
    [
      'who-is-ben',
      () =>
        `${personal.summary}\n\n**Location:** ${personal.location}\n**Role:** ${personal.title}\n**Education:** ${personal.education}`,
    ],
    [
      'projects',
      () =>
        `Ben has built ${projects.length} notable projects:\n\n${formatProjectsList()}`,
    ],
    [
      'timetabling',
      () => {
        const p = getProject('timetabling')
        if (!p) return 'Timetabling project details are currently unavailable.'
        return `**${p.name}** (${p.tag})\n\n${p.summary}\n\n**Technologies:** ${p.technologies.join(', ')}\n\nThis project uses constraint programming with Python OR-Tools to solve complex scheduling optimization problems automatically.`
      },
    ],
    [
      'studytrack',
      () => {
        const p = getProject('studytrack')
        if (!p) return 'StudyTrack details are currently unavailable.'
        return `**${p.name}** (${p.tag})\n\n${p.summary}\n\n**Technologies:** ${p.technologies.join(', ')}`
      },
    ],
    [
      'ubuzimafun',
      () => {
        const p = getProject('ubuzimafun')
        if (!p) return 'UbuzimaFun details are currently unavailable.'
        return `**${p.name}** (${p.tag})\n\n${p.summary}\n\n**Technologies:** ${p.technologies.join(', ')}`
      },
    ],
    [
      'infrastructure',
      () => {
        const p = getProject('infrastructure')
        if (!p) return 'Infrastructure project details are currently unavailable.'
        return `**${p.name}** (${p.tag})\n\n${p.summary}\n\n**Technologies:** ${p.technologies.join(', ')}\n\nThis project demonstrates production-level DevOps skills beyond typical student work — including WAF protection, SSL/TLS, and multi-server orchestration.`
      },
    ],
    [
      'docker',
      () => {
        const dockerSkill = getSkill('Docker')
        const infra = getProject('infrastructure')
        if (!dockerSkill || !infra) {
          return 'Ben has hands-on Docker experience through containerized deployments and infrastructure work.'
        }
        return `${dockerSkill.description}\n\nBen applied Docker extensively in the **${infra.name}** project, orchestrating multiple containers with Traefik for load balancing and routing.\n\n**Related technologies:** ${infra.technologies.join(', ')}`
      },
    ],
    [
      'technologies',
      () =>
        `Ben works with a diverse technology stack:\n\n${formatSkillsList()}\n\nAsk me about any specific technology for more details!`,
    ],
    [
      'skills',
      () =>
        `Ben's core skills span full-stack development and DevOps:\n\n${skills.map((s) => `**${s.name}** (${s.category}) — ${s.description}`).join('\n\n')}`,
    ],
    [
      'hire',
      () =>
        `Ben brings a rare combination of skills for a software engineering student:\n\n• **Full-stack development** — React, Vue.js, Spring Boot, PostgreSQL\n• **Mobile development** — Kotlin, Java, Android\n• **DevOps & Infrastructure** — Docker, Linux, Traefik, WAF, SSL/TLS\n• **Problem-solving** — Intelligent systems with OR-Tools optimization\n• **Professional experience** — PETNO Trust Company\n• **Leadership** — Academic mentoring and community volunteering\n\n${personal.careerGoals}`,
    ],
    [
      'contact',
      () =>
        `You can reach Ben through:\n\n**Email:** ${personal.email}\n**Location:** ${personal.location}\n\n**Social Links:**\n${formatLinks()}`,
    ],
    [
      'education',
      () =>
        `**${personal.education}**\n\n${personal.educationDetails}\n\n**Career Goals:** ${personal.careerGoals}`,
    ],
    [
      'experience',
      () => `Ben's professional and community experience:\n\n${formatExperienceList()}`,
    ],
    [
      'links',
      () => `Connect with Ben:\n\n${formatLinks()}`,
    ],
  ])
}

const responses = buildResponses(knowledgeBase)

const intentMatchers: Array<{ id: string; keywords: string[] }> = [
  { id: 'who-is-ben', keywords: ['who is ben', 'about ben', 'tell me about ben', 'who are you', 'introduce'] },
  {
    id: 'projects',
    keywords: [
      'projects',
      'project',
      'built',
      'portfolio',
      'what has ben',
      'what did ben',
      'work has',
    ],
  },
  {
    id: 'timetabling',
    keywords: ['timetabling', 'timetable', 'scheduling system', 'school timetable', 'or-tools'],
  },
  { id: 'studytrack', keywords: ['studytrack', 'study track', 'productivity'] },
  { id: 'ubuzimafun', keywords: ['ubuzimafun', 'health app', 'gamified'] },
  {
    id: 'infrastructure',
    keywords: ['infrastructure', 'deployment', 'traefik', 'nginx', 'waf', 'modsecurity'],
  },
  {
    id: 'docker',
    keywords: ['docker', 'container', 'containers', 'know docker', 'docker experience'],
  },
  {
    id: 'technologies',
    keywords: ['technologies', 'tech stack', 'technology', 'what does ben use', 'tools'],
  },
  { id: 'skills', keywords: ['skills', 'expertise', 'proficient', 'competencies'] },
  {
    id: 'hire',
    keywords: ['hire', 'hiring', 'why should', 'why hire', 'employ', 'recruit'],
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'reach', 'get in touch', 'connect with ben'],
  },
  { id: 'education', keywords: ['education', 'university', 'student', 'degree', 'studying'] },
  {
    id: 'experience',
    keywords: ['experience', 'work history', 'petno', 'mentor', 'volunteer', 'job'],
  },
  { id: 'links', keywords: ['github', 'gitlab', 'linkedin', 'social', 'profile'] },
]

function matchSuggestedQuestion(query: string): string | null {
  const normalized = normalize(query)
  const suggestedMap = new Map<string, string>([
    [normalize('Who is Ben?'), 'who-is-ben'],
    [normalize('Tell me about the Timetabling System'), 'timetabling'],
    [normalize('What technologies does Ben use?'), 'technologies'],
    [normalize('Does Ben know Docker?'), 'docker'],
    [normalize('Why should I hire Ben?'), 'hire'],
    [normalize('How can I contact Ben?'), 'contact'],
  ])

  for (const question of suggestedQuestions) {
    if (normalize(question) === normalized) {
      const responseId = suggestedMap.get(normalized)
      if (!responseId) return null
      return safeBuilder(responseId)
    }
  }

  return null
}

function matchBroadPortfolioQuestion(query: string): string | null {
  const normalized = normalize(query)
  const broadKeywords = [
    'portfolio',
    'about ben',
    'everything',
    'all projects',
    'all skills',
    'tell me about ben',
    'what can ben do',
    'what does ben do',
    'summary',
  ]

  if (!broadKeywords.some((keyword) => normalized.includes(keyword))) {
    return null
  }

  return [
    safeBuilder('who-is-ben'),
    safeBuilder('skills'),
    safeBuilder('projects'),
    safeBuilder('experience'),
    safeBuilder('contact'),
  ]
    .filter((part): part is string => Boolean(part))
    .join('\n\n')
}

function matchIntent(query: string): MatchResult {
  let bestMatch: MatchResult = { score: 0, response: '' }

  for (const matcher of intentMatchers) {
    const score = scoreKeywords(query, matcher.keywords)
    if (score > bestMatch.score) {
      const builder = responses.get(matcher.id)
      if (builder) {
        bestMatch = { score, response: builder() }
      }
    }
  }

  // Score individual skills
  for (const skill of knowledgeBase.skills) {
    const score = scoreKeywords(query, skill.keywords)
    if (score > bestMatch.score) {
      bestMatch = {
        score,
        response: `**${skill.name}** (${skill.category})\n\n${skill.description}`,
      }
    }
  }

  // Score individual projects
  for (const project of knowledgeBase.projects) {
    const score = scoreKeywords(query, [...project.keywords, project.name])
    if (score > bestMatch.score) {
      bestMatch = {
        score,
        response: `**${project.name}** (${project.tag})\n\n${project.summary}\n\n**Technologies:** ${project.technologies.join(', ')}`,
      }
    }
  }

  // Score intents (greeting, thanks)
  for (const intent of knowledgeBase.intents) {
    if (intent.id === 'fallback') continue
    const score = scoreKeywords(query, intent.keywords)
    if (score > bestMatch.score) {
      bestMatch = { score, response: intent.response }
    }
  }

  return bestMatch
}

export function retrieveResponse(query: string): string {
  try {
    const suggested = matchSuggestedQuestion(query)
    if (suggested) return suggested

    const broad = matchBroadPortfolioQuestion(query)
    if (broad) return broad

    const match = matchIntent(query)
    if (match.score > 0) return match.response

    return (
      knowledgeBase.intents.find((i) => i.id === 'fallback')?.response ??
      "I can answer questions about Ben's portfolio, projects, skills, experience, education, and contact details."
    )
  } catch {
    return (
      knowledgeBase.intents.find((i) => i.id === 'fallback')?.response ??
      "I can answer questions about Ben's portfolio, projects, skills, experience, education, and contact details."
    )
  }
}

export function simulateTypingDelay(message: string): number {
  const base = 400
  const perChar = 8
  return Math.min(base + message.length * perChar, 1500)
}
