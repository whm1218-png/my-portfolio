import { highlight, profile } from './config.ts'
import Projects from './components/Projects.tsx'
import Highlight from './components/Highlight.tsx'

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export default function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">
          {profile.name}
        </a>
        <nav>
          <a href="#highlight">잼박스</a>
          <a href="#about">소개</a>
          <a href="#certs">자격증</a>
          <a href="#projects">프로젝트</a>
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
              <span className="accent">{profile.name}</span>입니다.
            </h1>
            <p className="lead">{profile.tagline}</p>
            <div className="cta">
              <a className="btn primary" href="#highlight">
                잼박스 프로젝트 보기
              </a>
              <a className="btn" href={highlight.demo} target="_blank" rel="noreferrer">
                서비스 바로가기
              </a>
            </div>
            <ul className="hero-certs">
              {profile.certificates.map((c) => (
                <li key={c.name}>{c.name}</li>
              ))}
            </ul>
          </div>

          <a className="hero-preview" href="#highlight" aria-label="잼박스 프로젝트로 이동">
            <div className="browser">
              <div className="browser-bar">
                <span />
                <span />
                <span />
              </div>
              <img src={asset(highlight.images[0].src)} alt={highlight.images[0].alt} />
            </div>
            <div className="hero-preview-label">
              <span className="badge">메인 프로젝트</span>
              <strong>{highlight.title}</strong>
              <span className="muted">
                {highlight.team.split(' · ')[0]} · {highlight.role}
              </span>
            </div>
          </a>
        </section>

        <Highlight />

        <section id="about" className="section">
          <h2>소개</h2>
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h3 className="sub-h">기술 스택</h3>
          <div className="tags big">
            {profile.skills.map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
        </section>

        <section id="certs" className="section">
          <h2>자격증</h2>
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

        <section id="contact" className="section">
          <h2>연락처</h2>
          <p className="muted">프로젝트나 협업에 관심이 있으시면 편하게 연락 주세요.</p>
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
            <a className="contact" href={highlight.demo} target="_blank" rel="noreferrer">
              <span className="contact-icon" aria-hidden="true">
                J
              </span>
              <span>
                <strong>잼박스 서비스</strong>
                <span className="muted">{highlight.demo.replace('https://', '')}</span>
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
        © {new Date().getFullYear()} {profile.name}. {profile.school} 포트폴리오.
      </footer>
    </>
  )
}
