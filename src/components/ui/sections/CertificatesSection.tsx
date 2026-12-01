const highlights = [
  {
    label: 'TRAINING',
    title: 'AI & Machine Learning',
    detail: 'Internshala · Six-week training · Sep–Oct 2025 · 96%',
    color: 'mint',
  },
  {
    label: 'COURSEWORK',
    title: 'Machine Learning & Full-Stack Development',
    detail: 'Coursera courses in machine learning and full-stack development.',
    color: 'violet',
  },
  {
    label: 'TECHNICAL LEARNING',
    title: 'Cloud, containers & DevOps',
    detail: 'Google learning courses covering Kubernetes, Docker, DevOps, and cluster management.',
    color: 'amber',
  },
  {
    label: 'HACKATHON',
    title: 'Smart India Hackathon',
    detail: 'Proposed an AI-assisted urban parcel-mapping concept.',
    color: 'blue',
  },
  {
    label: 'PARTICIPATION',
    title: 'HackOut’25 · DA-IICT',
    detail: 'Participant in the HackOut’25 hackathon.',
    color: 'rose',
  },
  {
    label: 'COMMUNITY',
    title: 'Kaggle contributor',
    detail: 'Learning and contributing through the Kaggle data-science community.',
    color: 'mint',
  },
]

export default function CertificatesSection() {
  return (
    <section className="certificates-section page-section content-section" id="certificates">
      <div className="section-heading reveal-item">
        <div>
          <span className="section-kicker">04 / CERTIFICATES &amp; MILESTONES</span>
          <h2>Learning, <span>put into practice.</span></h2>
        </div>
        <p>Training, technical learning, and a few experiences that keep me building.</p>
      </div>
      <div className="certificate-grid">
        {highlights.map((item, index) => (
          <article className={`certificate-card ${item.color} reveal-item`} key={item.title}>
            <div className="certificate-top"><span>0{index + 1}</span><span>{item.label}</span></div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <span className="certificate-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  )
}
