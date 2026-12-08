import { highlight as h } from '../config.ts'

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export default function Highlight() {
  const [main, recommend, mobile] = h.images

  return (
    <section id="highlight" className="section feature-section">
      <div className="section-head">
        <p className="kicker">대표 프로젝트</p>
        <h2>팀으로 만든 서비스</h2>
      </div>
      <p className="section-lead">
        {h.team}에서 <strong>{h.role}</strong>를 맡았습니다. 아래는 서비스 소개와 제가 담당한 일입니다.
      </p>

      <article className="feature">
        <div className="feature-top">
          <div className="feature-intro">
            <p className="feature-eyebrow">Featured · {h.period}</p>
            <h3>{h.title}</h3>
            <p className="feature-sub">{h.subtitle}</p>
            <p className="feature-summary">{h.summary}</p>
            <dl className="feature-meta">
              <div>
                <dt>팀</dt>
                <dd>{h.team}</dd>
              </div>
              <div>
                <dt>내 역할</dt>
                <dd>{h.role}</dd>
              </div>
            </dl>
            <a className="btn primary" href={h.demo} target="_blank" rel="noreferrer">
              서비스 바로가기
            </a>
          </div>

          <div className="feature-visual" aria-hidden="false">
            <div className="shot-frame">
              <div className="shot-chrome" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <img src={asset(recommend.src)} alt={recommend.alt} loading="lazy" />
            </div>
            <img className="shot-phone" src={asset(mobile.src)} alt={mobile.alt} loading="lazy" />
          </div>
        </div>

        <div className="feature-bottom">
          <div>
            <h4>담당한 일</h4>
            <ul className="feature-list">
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

        <figure className="feature-wide">
          <img src={asset(main.src)} alt={main.alt} loading="lazy" />
          <figcaption>
            웹 홈 화면 ·{' '}
            <a href={h.demo} target="_blank" rel="noreferrer">
              {h.demo.replace('https://', '')}
            </a>{' '}
            · {h.repoNote}
          </figcaption>
        </figure>
      </article>
    </section>
  )
}
