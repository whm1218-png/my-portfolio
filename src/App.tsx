import { profile } from './config.ts'
import Projects from './components/Projects.tsx'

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
          <a href="#projects">프로젝트</a>
          <a href="#contact">연락처</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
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
            <a className="btn primary" href="#projects">
              프로젝트 보기
            </a>
            <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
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
        © {new Date().getFullYear()} {profile.name}. {profile.school} 포트폴리오 과제.
      </footer>
    </>
  )
}
