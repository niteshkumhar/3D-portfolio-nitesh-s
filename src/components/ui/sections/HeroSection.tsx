import type { PointerEvent } from 'react'

function tiltPortrait(event: PointerEvent<HTMLDivElement>) {
  const bounds = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - 0.5
  const y = (event.clientY - bounds.top) / bounds.height - 0.5
  event.currentTarget.style.setProperty('--portrait-tilt-x', `${x * 9}deg`)
  event.currentTarget.style.setProperty('--portrait-tilt-y', `${y * -7}deg`)
}

function resetPortrait(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.setProperty('--portrait-tilt-x', '0deg')
  event.currentTarget.style.setProperty('--portrait-tilt-y', '0deg')
}

export default function HeroSection() {
  return (
    <section className="hero-section page-section" id="home">
      <div className="hero-copy">
        <div className="eyebrow reveal-item">
          <span className="eyebrow-line" />
          DATA SCIENCE · MACHINE LEARNING
          <span className="eyebrow-location">BENGALURU, INDIA</span>
        </div>
        <h1 className="hero-title reveal-item">
          Nitesh
          <span>Kumhar<span className="hero-title-period">.</span></span>
        </h1>
        <p className="hero-role reveal-item">I build with data, vision, and a little bit of curiosity.</p>
        <p className="hero-description reveal-item">
          MCA Data Science student focused on machine learning, computer vision, and automation.
          I enjoy turning practical problems into thoughtful, working software.
        </p>
        <div className="hero-actions reveal-item">
          <a className="button button-primary" href="#projects">
            Explore my projects <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-socials reveal-item">
          <a href="https://www.linkedin.com/in/niteshkumhar14/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a href="https://github.com/niteshkumhar" target="_blank" rel="noreferrer">GITHUB ↗</a>
        </div>
        <div className="hero-meta reveal-item">
          <span><i className="pulse-dot" /> OPEN TO INTERNSHIPS &amp; COLLABORATION</span>
          <span>SCROLL TO EXPLORE <b>↓</b></span>
        </div>
      </div>

      <div
        className="hero-visual"
        onPointerMove={tiltPortrait}
        onPointerLeave={resetPortrait}
      >
        <div className="portrait-glow" />
        <div className="portrait-frame">
          <div className="portrait-photo">
            <img
              className="hero-portrait"
              src="/images/1000145412.jpg"
              alt="Portrait of Nitesh Kumhar"
              draggable="false"
            />
          </div>
          <div className="portrait-caption portrait-caption-top">
            <span className="caption-dot" /> DATA SCIENCE · AI
          </div>
          <div className="portrait-caption portrait-caption-bottom">
            <span>01</span> NITESH KUMHAR <span className="caption-year">MCA ’28</span>
          </div>
        </div>
      </div>

      <div className="hero-index">SCROLL <span>↓</span></div>
    </section>
  )
}
