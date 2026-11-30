// ✏️ 여기만 수정하면 사이트 내용이 바뀝니다.

export const profile = {
  githubUser: 'whm1218-png',
  name: 'whm1218-png', // TODO: 본인 이름으로 변경
  school: '신구대학교',
  role: '소프트웨어 개발자 지망생',
  tagline: '아이디어를 앱과 웹으로 만들어 보는 개발자입니다.',
  about: [
    '신구대학교에서 소프트웨어를 공부하며 웹과 모바일 앱 프로젝트를 만들고 있습니다.',
    '운동 기록 앱 LiftLog처럼 실제로 쓸 수 있는 서비스를 기획부터 구현, 발표까지 직접 진행해 왔습니다.',
  ],
  skills: ['HTML', 'CSS', 'JavaScript', 'Flutter', 'Dart', 'C++', 'React', 'Git / GitHub'],
  certificates: [
    { name: '리눅스마스터 2급', desc: '리눅스 운영체제와 서버 관리 능력' },
    { name: '정보기기운용기능사', desc: '컴퓨터·정보기기 운용 및 유지보수 능력' },
    { name: '엑셀', desc: '스프레드시트 데이터 처리·분석 능력' },
  ],
  links: {
    github: 'https://github.com/whm1218-png',
    email: '', // 예: 'me@example.com' (비워두면 숨김)
  },
}

export interface ProjectOverride {
  title?: string
  description?: string
  tags?: string[]
  language?: string // GitHub의 자동 언어 감지가 틀릴 때 직접 지정
  demo?: string
  featured?: boolean
}

// GitHub 저장소 이름 -> 포트폴리오에 표시할 정보 (설명이 비어 있는 저장소를 보완)
export const overrides: Record<string, ProjectOverride> = {
  liftlog: {
    title: 'LiftLog',
    description:
      '점진적 과부하 기록과 1RM 자동 계산을 통합한 헬스 전용 모바일 앱. 기획·시연 영상·발표 자료까지 정리한 팀 프로젝트입니다.',
    tags: ['앱 기획', '1RM', '발표 자료'],
    featured: true,
  },
  'my-gym-app': {
    title: 'Health App (점진적 과부하 × 1RM)',
    description:
      'Flutter로 만든 다크 모드 기반 헬스 앱. Epley e1RM 계산과 점진적 과부하 피드백을 제공합니다.',
    language: 'Dart',
    tags: ['Flutter', 'Epley e1RM', '다크 모드'],
    featured: true,
  },
  AppProgramming_3B: {
    title: '앱 프로그래밍 3B',
    description: '앱 프로그래밍 수업에서 Dart/Flutter로 진행한 실습 및 과제 모음.',
    tags: ['Dart', '수업 과제'],
  },
  web_version: {
    title: '웹 버전',
    description: 'HTML, CSS, JavaScript로 만든 웹 버전 프로젝트.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  project_b1: {
    title: '프로젝트 B1',
    description: '프로젝트 소개 페이지와 2분 발표 스크립트.',
    tags: ['HTML', '발표'],
  },
  project_b: {
    title: '프로젝트 B',
    description: 'Flutter로 시작한 크로스 플랫폼 앱 프로젝트.',
    language: 'Dart',
    tags: ['Flutter', '크로스 플랫폼'],
  },
  TIL: {
    title: 'TIL (Today I Learned)',
    description: '매일 배운 내용을 기록하는 학습 저널.',
    tags: ['학습 기록'],
  },
}

// 포트폴리오에서 숨길 저장소 (연습용/빈 저장소 등)
export const hidden = [
  '-',
  '7-',
  'my-first-repo',
  'TIL2',
  'web_version2',
  'presentation-2min.html',
  'whm1218-png.github.io',
]
