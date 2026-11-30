import { profile } from './config.ts'
import Projects from './components/Projects.tsx'
import Highlight from './components/Highlight.tsx'

export default function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">
          {profile.name}
        </a>
        <nav>
          <a href="#about">소개</a>
          <a href="#skills">기술</a>
          <a href="#certs">자격증</a>
          <a href="#highlight">프로젝트</a>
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
                프로젝트 보기
              </a>
              <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
            <ul className="hero-certs">
              {profile.certificates.map((c) => (
                <li key={c.name}>{c.name}</li>
              ))}
            </ul>
          </div>
          <img
            className="avatar"
            src={`https://github.com/${profile.githubUser}.png?size=400`}
            alt={`${profile.name} 프로필 사진`}
            width={220}
            height={220}
          />
        </section>

        <section id="about" className="section">
          <h2>소개</h2>
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section id="skills" className="section">
          <h2>기술 스택</h2>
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

        <Highlight />

        <Projects />

        <section id="contact" className="section">
          <h2>연락처</h2>
          <p>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              github.com/{profile.githubUser}
            </a>
          </p>
          {profile.links.email && (
            <p>
              <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
            </p>
          )}
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} {profile.name}. {profile.school} 포트폴리오.
      </footer>
    </>
  )
}
