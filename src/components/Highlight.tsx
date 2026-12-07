import { highlight as h } from '../config.ts'

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export default function Highlight() {
  const recommend = h.images[1]

  return (
    <>
      <section id="highlight" className="section">
        <p className="kicker">01 · 서비스 소개</p>
        <h2>잼박스는 이런 서비스예요</h2>
        <p className="section-lead">{h.summary}</p>

        <div className="features">
          {h.featureCards.map((f, i) => (
            <div key={f.title} className="feature">
              <span className="feature-no">{String(i + 1).padStart(2, '0')}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>

        <figure className="wide-shot">
          <img src={asset(recommend.src)} alt={recommend.alt} loading="lazy" />
          <figcaption>장소 추천 화면 — 지도와 목록이 번호로 짝지어져 있어요.</figcaption>
        </figure>
      </section>

      <section id="role" className="section">
        <p className="kicker">02 · 내 역할</p>
        <h2>저는 기획 · QA를 맡았어요</h2>

        <div className="role-grid">
          <div className="role-card">
            <h3>담당한 일</h3>
            <ul className="checklist">
              {h.contributions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="role-side">
            <div className="role-card">
              <h3>팀 구성</h3>
              <ul className="members">
                {h.members.map((m) => (
                  <li key={m.name} className={'me' in m && m.me ? 'me' : undefined}>
                    <strong>{m.name}</strong>
                    <span>{m.role}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="role-card">
              <h3>기술 스택</h3>
              <div className="tags">
                {h.stack.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="muted repo-note">
          웹 서비스{' '}
          <a href={h.demo} target="_blank" rel="noreferrer">
            {h.demo.replace('https://', '')}
          </a>{' '}
          · {h.repoNote}
        </p>
      </section>
    </>
  )
}
