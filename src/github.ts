export interface Repo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  fork: boolean
  stargazers_count: number
  pushed_at: string
  topics?: string[]
}

const CACHE_MS = 10 * 60 * 1000 // 10분 (API 비로그인 제한: 시간당 60회)

export async function fetchRepos(user: string): Promise<Repo[]> {
  const key = `repos:${user}`
  try {
    const cached = localStorage.getItem(key)
    if (cached) {
      const { t, data } = JSON.parse(cached) as { t: number; data: Repo[] }
      if (Date.now() - t < CACHE_MS) return data
    }
  } catch {
    /* 캐시 무시 */
  }

  const res = await fetch(
    `https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`,
  )
  if (!res.ok) throw new Error(`GitHub API 오류 (${res.status})`)
  const data = (await res.json()) as Repo[]

  try {
    localStorage.setItem(key, JSON.stringify({ t: Date.now(), data }))
  } catch {
    /* 저장 실패 무시 */
  }
  return data
}
