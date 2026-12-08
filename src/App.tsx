import { profile } from './config.ts'
import Projects from './components/Projects.tsx'
import Highlight from './components/Highlight.tsx'

export default function App() {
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
          <div className="hero-copy">
            <p className="eyebrow">
              {profile.school}
              <span className="dot" aria-hidden="true" />
              {profile.role}
            </p>
            <p className="hero-name">{profile.name}</p>
            <h1 className="hero-headline">{profile.headline}</h1>
            <p className="lead">{profile.tagline}</p>
            <div className="hero-intro">
              {profile.about.slice(0, 2).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="cta">
              <a className="btn primary" href="#highlight">
                대표 프로젝트 보기
              </a>
              <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>

          <aside className="hero-focus" aria-label="기획·QA에서 중요하게 보는 것">
            <p className="focus-label">기획 · QA에서 중요하게 보는 것</p>
            <ol className="focus-list">
              {profile.focus.map((item, i) => (
                <li key={item.title}>
                  <span className="focus-no">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </section>

        <section id="about" className="section">
          <div className="section-head">
            <p className="kicker">소개</p>
            <h2>지금까지의 방향</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>{profile.about[2]}</p>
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
