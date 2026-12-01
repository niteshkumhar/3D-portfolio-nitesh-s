const education = [
  {
    period: '2026 — 2028',
    qualification: 'Master of Computer Applications',
    focus: 'Data Science',
    institution: 'Alliance University',
    location: 'Bengaluru, Karnataka',
    status: 'IN PROGRESS',
  },
  {
    period: 'COMPLETED MAY 2026',
    qualification: 'Bachelor of Science',
    focus: 'Bsc IT 8.5',
    institution: 'GLS University',
    location: 'Ahmedabad, Gujarat',
  },
  {
    period: 'COMPLETED MAY 2023',
    qualification: 'Higher Secondary Certificate',
    focus: 'Commerce · 70%',
    institution: 'Arbuda Sanskar Schools',
    location: '',
  },
  {
    period: 'COMPLETED MAY 2021',
    qualification: 'Secondary School Certificate',
    focus: '85%',
    institution: 'Arbuda Sanskar Schools',
    location: '',
  },
]

export default function EducationSection() {
  return (
    <section className="education-section page-section content-section" id="education">
      <div className="section-heading reveal-item">
        <div>
          <span className="section-kicker">03 / EDUCATION</span>
          <h2>Learning is <span>ongoing.</span></h2>
        </div>
        <p>A path from information technology into data science, with plenty still to explore.</p>
      </div>
      <div className="education-list">
        {education.map((item, index) => (
          <article className="education-item reveal-item" key={item.qualification}>
            <div className="education-index">0{index + 1}</div>
            <div className="education-main">
              <span className="education-period">{item.period}</span>
              <h3>{item.qualification}</h3>
              <p>{item.institution}{item.location ? ` · ${item.location}` : ''}</p>
            </div>
            <div className="education-focus">
              <span>{item.focus}</span>
              {item.status && <b>{item.status}</b>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
