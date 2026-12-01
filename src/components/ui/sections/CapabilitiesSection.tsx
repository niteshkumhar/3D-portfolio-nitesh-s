import { useEffect, useRef } from 'react'
import type { PointerEvent } from 'react'

const skillGroups = [
  {
    number: '01',
    title: 'Programming & data',
    description: 'Languages, analysis, and the tools I use to work with data.',
    skills: ['Python', 'SQL', 'Java', 'JavaScript', 'NumPy', 'Pandas', 'EDA', 'Git / GitHub', 'Jupyter', 'Kaggle'],
    accent: 'mint',
  },
  {
    number: '02',
    title: 'Machine learning',
    description: 'Building and evaluating models, from preparation through iteration.',
    skills: ['Scikit-learn', 'TensorFlow', 'Keras', 'CNNs', 'Model evaluation', 'Predictive modeling'],
    accent: 'violet',
  },
  {
    number: '03',
    title: 'Computer vision',
    description: 'Image processing and visual inspection with practical detection workflows.',
    skills: ['OpenCV', 'YOLOv8', 'Object detection', 'Image processing', 'DeepPCB'],
    accent: 'amber',
  },
  {
    number: '04',
    title: 'Automation & AI',
    description: 'Connecting services and automating useful, human-reviewed workflows.',
    skills: ['n8n', 'Gemini APIs', 'LLM APIs', 'NLP', 'REST APIs', 'Docker', 'Kubernetes', 'DevOps'],
    accent: 'blue',
  },
  {
    number: '05',
    title: 'Web development',
    description: 'Full-stack tools for turning models and ideas into usable applications.',
    skills: ['React', 'Node.js', 'Express', 'Flask', 'HTML / CSS', 'Tailwind', 'MySQL', 'SQLite'],
    accent: 'rose',
  },
]

function tiltCard(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - 0.5
  const y = (event.clientY - bounds.top) / bounds.height - 0.5
  event.currentTarget.style.setProperty('--tilt-x', `${x * 7}deg`)
  event.currentTarget.style.setProperty('--tilt-y', `${y * -6}deg`)
}

function resetCard(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--tilt-x', '0deg')
  event.currentTarget.style.setProperty('--tilt-y', '0deg')
}

export default function CapabilitiesSection() {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = track.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let offset = 0
    let boost = 0
    let previousTime = performance.now()
    let previousScrollY = window.scrollY
    let cycleWidth = element.scrollWidth / 2
    let frame = 0

    const resize = () => {
      cycleWidth = element.scrollWidth / 2
    }

    const onWheel = (event: WheelEvent) => {
      boost = Math.min(420, boost + Math.abs(event.deltaY) * 0.45)
    }

    const onScroll = () => {
      const currentScrollY = window.scrollY
      boost = Math.min(420, boost + Math.abs(currentScrollY - previousScrollY) * 0.24)
      previousScrollY = currentScrollY
    }

    const animate = (time: number) => {
      const delta = Math.min((time - previousTime) / 1000, 0.05)
      previousTime = time
      offset += (34 + boost) * delta
      boost *= Math.exp(-delta * 1.8)
      if (cycleWidth > 0) {
        offset %= cycleWidth
        element.style.transform = `translate3d(${-offset}px, 0, 0)`
      }
      frame = requestAnimationFrame(animate)
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const cards = [...skillGroups, ...skillGroups]

  return (
    <section className="skills-section page-section content-section" id="skills">
      <div className="section-heading reveal-item">
        <div>
          <span className="section-kicker">02 / MY TOOLKIT</span>
          <h2>Skills in <span>motion.</span></h2>
        </div>
        <p>Five parts of my toolkit, always evolving. Scroll faster and the skill cards pick up speed with you.</p>
      </div>
      <div className="skills-carousel" aria-label="Horizontally scrolling skill categories">
        <div className="skills-track" ref={track}>
          {cards.map((group, index) => (
            <article
              className={`skill-card ${group.accent}`}
              key={`${group.number}-${index}`}
              aria-hidden={index >= skillGroups.length}
              onPointerMove={tiltCard}
              onPointerLeave={resetCard}
            >
              <div className="skill-card-top">
                <span>{group.number} / TOOLKIT</span>
                <span className="skill-card-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="skill-card-symbol" aria-hidden="true">{group.number}</div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-list">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="skills-note"><span>DRAG NOT REQUIRED</span><span>SCROLL TO BOOST ↗</span></div>
    </section>
  )
}
