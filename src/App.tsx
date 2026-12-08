import { highlight as h, profile } from './config.ts'
import Projects from './components/Projects.tsx'
import Highlight from './components/Highlight.tsx'

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export default function App() {
  const heroShot = h.images[0]

  return (
    <>
      <div className="page-bg" aria-hidden="true" />
      <header className="nav">
        <a href="#top" className="brand">
          {profile.name}
        </a>
        <nav>
          <a href="#about">소개</a>
          <a href="#highlight">대표 프로젝트</a>
          <a href="#projects">프로젝트</a>
          <a href="#certs">자격증</a>
          <a href="#contact">연락처</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">
            {profile.school}
            <span className="dot" aria-hidden="true" />
            {profile.role}
          </p>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="lead">{profile.tagline}</p>
          <div className="cta">
            <a className="btn primary" href="#highlight">
              대표 프로젝트 보기
            </a>
            <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>

          <figure className="hero-work">
            <img src={asset(heroShot.src)} alt={heroShot.alt} />
            <figcaption>
              대표 프로젝트 · {h.title}
              <span>{h.role}</span>
            </figcaption>
          </figure>
        </section>

        <section id="about" className="section">
          <div className="section-head">
            <p className="kicker">소개</p>
            <h2>무엇을 해 왔나요</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div id="skills">
              <h3 className="sub-h">기술 스택</h3>
              <div className="tags big">
                {profile.skills.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Highlight />

        <section id="certs" className="section">
          <div className="section-head">
            <p className="kicker">자격증</p>
            <h2>보유 자격</h2>
          </div>
          <div className="certs">
            {profile.certificates.map((c) => (
              <div key={c.name} className="cert">
                <strong>{c.name}</strong>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <Projects />

        <section id="contact" className="section contact-section">
          <div className="section-head">
            <p className="kicker">연락처</p>
            <h2>연락하고 싶다면</h2>
          </div>
          <p className="section-lead">GitHub로 편하게 연락 주세요.</p>
          <div className="contacts">
            <a className="contact" href={profile.links.github} target="_blank" rel="noreferrer">
              <strong>GitHub</strong>
              <span className="muted">github.com/{profile.githubUser}</span>
            </a>
            {profile.links.email && (
              <a className="contact" href={`mailto:${profile.links.email}`}>
                <strong>이메일</strong>
                <span className="muted">{profile.links.email}</span>
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} {profile.name} · {profile.school}
      </footer>
    </>
  )
}
