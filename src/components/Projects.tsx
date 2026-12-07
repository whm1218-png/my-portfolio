import { useEffect, useMemo, useState } from 'react'
import { hidden, overrides, profile } from '../config.ts'
import { fetchRepos, type Repo } from '../github.ts'

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'done'; repos: Repo[] }

const dateFmt = new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long' })

export default function Projects() {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [filter, setFilter] = useState('전체')

  useEffect(() => {
    fetchRepos(profile.githubUser)
      .then((repos) => setState({ status: 'done', repos }))
      .catch((e: Error) => setState({ status: 'error', message: e.message }))
  }, [])

  const repos = useMemo(() => {
    if (state.status !== 'done') return []
    return state.repos
      .filter((r) => !r.fork && !hidden.includes(r.name))
      .sort((a, b) => {
        const fa = overrides[a.name]?.featured ? 1 : 0
        const fb = overrides[b.name]?.featured ? 1 : 0
        if (fa !== fb) return fb - fa
        return b.pushed_at.localeCompare(a.pushed_at)
      })
  }, [state])

  const langOf = (r: Repo) => overrides[r.name]?.language ?? r.language

  const languages = useMemo(
    () => ['전체', ...Array.from(new Set(repos.map(langOf).filter(Boolean) as string[]))],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [repos],
  )

  const shown = filter === '전체' ? repos : repos.filter((r) => langOf(r) === filter)

  return (
    <section id="projects" className="section">
      <p className="kicker">04 · 다른 프로젝트</p>
      <h2>GitHub에 올린 작업들</h2>
      <p className="section-lead">GitHub 저장소와 자동으로 연동되어 최신 상태를 보여줍니다.</p>

      {state.status === 'loading' && <p className="muted">불러오는 중...</p>}
      {state.status === 'error' && (
        <p className="error">
          GitHub에서 프로젝트를 불러오지 못했습니다: {state.message}.{' '}
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub에서 직접 보기
          </a>
        </p>
      )}

      {state.status === 'done' && (
        <>
          <div className="filters">
            {languages.map((l) => (
              <button
                key={l}
                className={l === filter ? 'chip active' : 'chip'}
                onClick={() => setFilter(l)}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="grid">
            {shown.map((r) => {
              const o = overrides[r.name]
              const demo = o?.demo ?? r.homepage
              return (
                <article key={r.id} className={o?.featured ? 'card featured' : 'card'}>
                  {o?.featured && <span className="badge">주요</span>}
                  <h3>{o?.title ?? r.name}</h3>
                  <p>{o?.description ?? r.description ?? '설명을 준비 중입니다.'}</p>
                  <div className="tags">
                    {langOf(r) && <span className="tag lang">{langOf(r)}</span>}
                    {(o?.tags ?? r.topics ?? [])
                      .filter((t) => t.toLowerCase() !== langOf(r)?.toLowerCase())
                      .map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                  </div>
                  <div className="card-foot">
                    <span className="muted">
                      최근 업데이트 {dateFmt.format(new Date(r.pushed_at))}
                    </span>
                    <span className="links">
                      {demo && (
                        <a href={demo} target="_blank" rel="noreferrer">
                          데모
                        </a>
                      )}
                      <a href={r.html_url} target="_blank" rel="noreferrer">
                        GitHub
                      </a>
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
          {shown.length === 0 && <p className="muted">표시할 프로젝트가 없습니다.</p>}
        </>
      )}
    </section>
  )
}
