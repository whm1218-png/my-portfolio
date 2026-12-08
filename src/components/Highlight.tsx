import { highlight as h } from '../config.ts'

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export default function Highlight() {
  const [main, ...rest] = h.images

  return (
    <section id="highlight" className="section">
      <div className="section-head">
        <p className="kicker">대표 프로젝트</p>
        <h2>팀으로 만든 서비스</h2>
      </div>
      <p className="section-lead">
        {h.team}에서 <strong>{h.role}</strong>를 맡았습니다.
      </p>

      <article className="highlight">
        <div className="hl-panel">
          <div className="hl-head">
            <div>
              <span className="badge">Featured</span>
              <h3>{h.title}</h3>
              <p className="hl-sub">{h.subtitle}</p>
            </div>
            <a className="btn primary" href={h.demo} target="_blank" rel="noreferrer">
              서비스 바로가기
            </a>
          </div>

          <dl className="hl-meta">
            <div>
              <dt>팀</dt>
              <dd>{h.team}</dd>
            </div>
            <div>
              <dt>기간</dt>
              <dd>{h.period}</dd>
            </div>
            <div>
              <dt>내 역할</dt>
              <dd>{h.role}</dd>
            </div>
          </dl>

          <div className="hl-shots">
            <img className="shot main" src={asset(main.src)} alt={main.alt} loading="lazy" />
            <div className="shot-side">
              {rest.map((img) => (
                <img
                  key={img.src}
                  className={'mobile' in img && img.mobile ? 'shot mobile' : 'shot'}
                  src={asset(img.src)}
                  alt={img.alt}
                  loading="lazy"
                />
              ))}
            </div>
          </div>

          <p className="hl-summary">{h.summary}</p>

          <div className="hl-cols">
            <div>
              <h4>담당한 일</h4>
              <ul className="hl-list">
                {h.contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>주요 기능</h4>
              <div className="tags">
                {h.features.map((f) => (
                  <span key={f} className="tag">
                    {f}
                  </span>
                ))}
              </div>
              <h4>기술 스택</h4>
              <div className="tags">
                {h.stack.map((s) => (
                  <span key={s} className="tag lang">
                    {s}
                  </span>
                ))}
              </div>
              <h4>팀 구성</h4>
              <ul className="members">
                {h.members.map((m) => (
                  <li key={m.name} className={'me' in m && m.me ? 'me' : undefined}>
                    <strong>{m.name}</strong>
                    <span>{m.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="muted hl-foot">
            웹 서비스:{' '}
            <a href={h.demo} target="_blank" rel="noreferrer">
              {h.demo.replace('https://', '')}
            </a>{' '}
            · {h.repoNote}
          </p>
        </div>
      </article>
    </section>
  )
}
