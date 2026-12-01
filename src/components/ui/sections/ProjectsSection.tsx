import type { CSSProperties, PointerEvent } from 'react'

const projects = [
  {
    id: 'CV / 01',
    type: 'COMPUTER VISION · AOI',
    title: 'PCB-Sentry AOI',
    description: 'Automated optical inspection for PCB defects using YOLOv8 and OpenCV, working with 1,500 DeepPCB image pairs. Built a Flask dashboard with login, annotated results, prediction history, and SQLite storage.',
    metric: '~98% detection accuracy',
    githubUrl: '',
    tools: ['YOLOv8', 'OpenCV', 'Flask', 'SQLite', 'DeepPCB'],
    color: '#75e7c2',
    icon: '⌗',
  },
  {
    id: 'AUTOMATION / 02',
    type: 'AI AGENT · IN PROGRESS',
    title: 'LinkedIn Autonomous AI Agent',
    description: 'A work-in-progress n8n workflow using Gemini to draft LinkedIn content, Telegram for human approval, and Gmail API integrations.',
    metric: 'IN PROGRESS',
    githubUrl: '',
    tools: ['n8n', 'Gemini', 'Telegram', 'Gmail API'],
    color: '#a995ff',
    icon: '⟳',
  },
  {
    id: 'DEEP LEARNING / 03',
    type: 'IMAGE CLASSIFICATION',
    title: 'Plant Disease Detection',
    description: 'A convolutional neural network project for classifying plant diseases from images, built as a practical deep-learning application.',
    metric: 'CNN CLASSIFICATION',
    githubUrl: '',
    tools: ['Python', 'TensorFlow', 'Keras', 'CNN'],
    color: '#f4bc73',
    icon: '◉',
  },
  {
    id: 'AI / 04',
    type: 'NLP · VOICE ASSISTANT',
    title: 'AI Virtual Assistant',
    description: 'An Alexa/Jarvis-inspired Python assistant combining speech interaction, NLP, and live APIs to respond to useful voice-driven requests.',
    metric: 'VOICE + LIVE APIs',
    githubUrl: '',
    tools: ['Python', 'NLP', 'Speech', 'APIs'],
    color: '#82c7ff',
    icon: '⌁',
  },
  {
    id: 'FULL STACK / 05',
    type: 'TEAM PROJECT · 4 MEMBERS',
    title: 'ColivSync',
    description: 'A co-living platform for room bookings, budgets, and shared expenses. I contributed to the backend and APIs as part of a four-person team.',
    metric: 'TEAM OF 4',
    githubUrl: '',
    tools: ['Node.js', 'Express', 'SQLite', 'Tailwind'],
    color: '#f08caa',
    icon: '⌂',
  },
]

function tiltProject(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - 0.5
  const y = (event.clientY - bounds.top) / bounds.height - 0.5
  event.currentTarget.style.setProperty('--tilt-x', `${x * 4}deg`)
  event.currentTarget.style.setProperty('--tilt-y', `${y * -4}deg`)
}

function resetProject(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--tilt-x', '0deg')
  event.currentTarget.style.setProperty('--tilt-y', '0deg')
}

export default function ProjectsSection() {
  return (
    <section className="projects-section page-section content-section" id="projects">
      <div className="section-heading reveal-item">
        <div>
          <span className="section-kicker">05 / SELECTED PROJECTS</span>
          <h2>Ideas that <span>became real.</span></h2>
        </div>
        <p>A selection of work across computer vision, machine learning, automation, and full-stack development.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article
            className={`project-card ${index === 0 ? 'project-card-featured' : ''}`}
            key={project.id}
            onPointerMove={tiltProject}
            onPointerLeave={resetProject}
            style={{ '--project-color': project.color } as CSSProperties}
          >
            <div className="project-card-top">
              <span>{project.id}</span>
              <span className="project-symbol" aria-hidden="true">{project.icon}</span>
            </div>
            <div className="project-card-art" aria-hidden="true">
              <div className="project-art-grid" />
              <div className="project-art-ring" />
              <span>{project.icon}</span>
              <i className="project-art-scan" />
            </div>
            <div className="project-type">{project.type}</div>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tools">
              {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
            </div>
            <div className="project-bottom">
              <span className="metric-badge"><i /> {project.metric}</span>
              {project.githubUrl && (
                <a className="project-repo-link" href={project.githubUrl} target="_blank" rel="noreferrer">
                  VIEW SOURCE <span aria-hidden="true">↗</span>
                </a>
              )}
              <span className="project-number">0{index + 1} / 05</span>
            </div>
          </article>
        ))}
      </div>
      <p className="project-note reveal-item">Project descriptions and metrics reflect details shared in my resume.</p>
    </section>
  )
}
