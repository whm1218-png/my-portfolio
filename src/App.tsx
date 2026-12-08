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
          <span className="brand-sub">포트폴리오</span>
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
          <div className="hero-text">
            <p className="eyebrow">
              {profile.school} · {profile.role}
            </p>
            <h1>
              안녕하세요,
              <br />
              <span className="name-mark">{profile.name}</span>입니다.
            </h1>
            <p className="lead">{profile.tagline}</p>
            <div className="cta">
              <a className="btn primary" href="#highlight">
                대표 프로젝트 보기
              </a>
              <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>
          <div className="hero-portrait">
            <img
              className="avatar"
              src={`https://github.com/${profile.githubUser}.png?size=400`}
              alt={`${profile.name} 프로필 사진`}
              width={220}
              height={220}
            />
            <ul className="hero-certs" aria-label="보유 자격증">
              {profile.certificates.map((c) => (
                <li key={c.name}>{c.name}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="section">
          <p className="kicker">소개</p>
          <h2>무엇을 해 왔나요</h2>
          <div className="about-grid">
            <div className="about-copy">
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div id="skills" className="skills-panel">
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
          <p className="kicker">자격증</p>
          <h2>보유 자격</h2>
          <div className="certs">
            {profile.certificates.map((c) => (
              <div key={c.name} className="cert">
                <span className="cert-icon" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Projects />

        <section id="contact" className="section contact-section">
          <p className="kicker">연락처</p>
          <h2>연락하고 싶다면</h2>
          <p className="section-lead">GitHub로 편하게 연락 주세요.</p>
          <div className="contacts">
            <a className="contact" href={profile.links.github} target="_blank" rel="noreferrer">
              <span className="contact-icon" aria-hidden="true">
                GH
              </span>
              <span>
                <strong>GitHub</strong>
                <span className="muted">github.com/{profile.githubUser}</span>
              </span>
            </a>
            {profile.links.email && (
              <a className="contact" href={`mailto:${profile.links.email}`}>
                <span className="contact-icon" aria-hidden="true">
                  @
                </span>
                <span>
                  <strong>이메일</strong>
                  <span className="muted">{profile.links.email}</span>
                </span>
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
