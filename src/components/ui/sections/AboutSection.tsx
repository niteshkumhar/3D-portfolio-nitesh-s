export default function AboutSection() {
  return (
    <section className="about-section page-section content-section" id="about">
      <div className="about-layout">
        <div className="about-intro reveal-item">
          <span className="section-kicker">01 / A LITTLE ABOUT ME</span>
          <h2>From curiosity<br />to <span>working code.</span></h2>
          <p>
            I’m Nitesh, a data science student who likes understanding how things work —
            then building something useful with what I learn.
          </p>
          <p>
            My current focus is machine learning and computer vision, with a growing interest
            in automation and full-stack applications. I value clear thinking, steady learning,
            and projects that solve real problems.
          </p>
          <a className="inline-link" href="#education">A bit about my journey <span>↓</span></a>
        </div>
        <div className="about-side reveal-item">
          <div className="about-note">
            <span className="note-label">RIGHT NOW</span>
            <strong>MCA · Data Science</strong>
            <span>Alliance University, Bengaluru</span>
            <span className="note-accent">2026 — 2028</span>
          </div>
          <div className="about-note">
            <span className="note-label">MY APPROACH</span>
            <strong>Build, measure, improve.</strong>
            <span>From experiments and models to practical applications.</span>
          </div>
          <div className="about-location"><span>⌖</span> BENGALURU, KARNATAKA, INDIA</div>
        </div>
      </div>
    </section>
  )
}
