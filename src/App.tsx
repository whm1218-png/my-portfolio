import { highlight as h, profile } from './config.ts'
import Projects from './components/Projects.tsx'
import Highlight from './components/Highlight.tsx'

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export default function App() {
  const [web, , mobile] = h.images

  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">
          <span className="brand-mark">J</span>
          {profile.name} <span className="brand-sub">포트폴리오</span>
        </a>
        <nav>
          <a href="#highlight">서비스</a>
          <a href="#role">내 역할</a>
          <a href="#about">소개</a>
          <a href="#projects">프로젝트</a>
          <a href="#contact">연락처</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="hero-meta">
              <span className="pill">대표 프로젝트</span>
              {h.team.split(' · ')[0]} · {h.period}
            </p>
            <h1>
              {h.headline[0]}
              <br />
              <mark>{h.headline[1]}</mark>
            </h1>
            <p className="lead">
              <strong>잼박스(JamBox)</strong> — {h.subtitle}.
              <br />
              {profile.name}은 이 서비스의 <strong>{h.role}</strong>를 맡았습니다.
            </p>
            <div className="cta">
              <a className="btn primary" href={h.demo} target="_blank" rel="noreferrer">
                잼박스 써 보기 ↗
              </a>
              <a className="btn" href="#highlight">
                자세히 보기
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="browser">
              <div className="browser-bar">
                <span />
                <span />
                <span />
              </div>
              <img src={asset(web.src)} alt="" />
            </div>
            <img className="phone" src={asset(mobile.src)} alt="" />
          </div>
        </section>

        <ul className="stats">
          {h.stats.map((s) => (
            <li key={s.value}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        <Highlight />

        <section id="about" className="section">
          <p className="kicker">03 · 만든 사람</p>
          <h2>{profile.name}</h2>
          <p className="section-lead">{profile.tagline}</p>

          <div className="about-grid">
            <div>
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="muted">
                {profile.school} · {profile.role}
              </p>
              <h3 className="sub-h">기술 스택</h3>
              <div className="tags">
                {profile.skills.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div id="certs" className="certs">
              <h3 className="sub-h first">자격증</h3>
              {profile.certificates.map((c) => (
                <div key={c.name} className="cert">
                  <span className="cert-icon" aria-hidden="true">
                    ✓
                  </span>
                  <div>
                    <strong>{c.name}</strong>
                    <p>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Projects />

        <section id="contact" className="section contact-section">
          <p className="kicker">05 · 연락처</p>
          <h2>함께 만들고 싶은 서비스가 있다면</h2>
          <p className="section-lead">편하게 연락 주세요.</p>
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
            <a className="contact" href={h.demo} target="_blank" rel="noreferrer">
              <span className="contact-icon" aria-hidden="true">
                J
              </span>
              <span>
                <strong>잼박스 서비스</strong>
                <span className="muted">{h.demo.replace('https://', '')}</span>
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
