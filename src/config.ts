// ✏️ 여기만 수정하면 사이트 내용이 바뀝니다.

export const profile = {
  githubUser: 'whm1218-png',
  name: '황종현',
  school: '신구대학교',
  role: '기획 · QA',
  headline: '사용자를 대신해 먼저 검증합니다',
  tagline: '화면이 예쁘기만 한지보다, 흐름이 막히지 않는지를 먼저 봅니다.',
  about: [
    '신구대학교에서 소프트웨어를 공부하며 웹·앱 서비스의 기획과 QA를 중심으로 프로젝트를 해 왔습니다.',
    '로그인부터 핵심 기능까지 실제 사용자처럼 직접 써 보고, 어색한 입력·끊기는 흐름·재현되는 이슈를 찾아 팀에 전달하는 일을 맡습니다.',
    '팀 뇌파민의 잼박스(JamBox)에서 기획·QA를 담당했고, LiftLog처럼 실제로 쓸 수 있는 서비스를 기획부터 발표까지 진행해 왔습니다.',
  ],
  focus: [
    {
      title: '먼저 써 보기',
      desc: '회원가입·로그인·핵심 화면을 실제 사용자처럼 따라가며 끊기는 지점을 확인합니다.',
    },
    {
      title: '불편을 언어로',
      desc: '막연한 “이상해요” 대신, 재현 경로와 기대 동작을 정리해 팀에 전달합니다.',
    },
    {
      title: '흐름 다듬기',
      desc: '입력 형식·선택 입력·오류 메시지처럼 UX를 조금 더 자연스럽게 만드는 아이디어를 제안합니다.',
    },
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

// 대표 프로젝트 (다른 계정의 비공개 저장소라 GitHub 자동 연동 대신 직접 작성)
export const highlight = {
  title: '잼박스 (JamBox)',
  subtitle: '일상 속 즐거움을 설계하는 오락·레저 서비스',
  team: '뇌파민 (Neuromin) · 3인 팀 프로젝트',
  period: '2026.09 ~ 2026.11',
  role: '기획 · QA',
  summary:
    '내 주변 놀거리 추천, 오늘 뭐하지? 뽑기, 친구와 같이 정하기(투표), 전국 축제 정보와 GPS 축제 도장판, 놀이 일지와 도감·배지까지 제공하는 웹 + 모바일 앱 서비스입니다. 하나의 모노레포에서 웹과 Android·iOS 앱을 함께 개발해 AWS에 실제 배포했습니다.',
  features: ['장소 추천 지도', '오늘 뭐하지? 뽑기', '같이 정하기 투표', '축제 도장판', '놀이 일지·도감', 'AI 화면 팁'],
  members: [
    { name: '문학철', role: '팀장' },
    { name: '김성진', role: '팀원 · 앱' },
    { name: '황종현', role: '팀원 · 기획 · QA', me: true },
  ],
  contributions: [
    '웹·앱 로그인·회원가입 흐름 QA 검증 (이메일·전화번호·SNS 로그인, 비회원, 오류 케이스)',
    '전화번호 형식(지역번호 대응)·닉네임 선택 입력 등 UX 개선 아이디어 제공',
    '프로필 사진·본인 확인 등 계정 기능 기획 아이디어 제안',
    '발견한 이슈(로그인 풀림 등) 피드백 및 재현 확인',
  ],
  stack: ['C# / .NET 10', 'Blazor', '.NET MAUI', 'ASP.NET Core', 'PostgreSQL (RDS)', 'AWS EC2·S3', 'Supabase Auth', 'Amazon Bedrock'],
  images: [
    { src: 'jambox/web-home.jpg', alt: '잼박스 웹 홈 화면' },
    { src: 'jambox/web-recommend.jpg', alt: '잼박스 장소 추천 지도 화면' },
    { src: 'jambox/mobile-home.jpg', alt: '잼박스 모바일 앱 홈 화면', mobile: true },
  ],
  demo: 'https://43-200-152-229.sslip.io',
  repoNote: '저장소는 비공개 (팀장 계정)',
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
  'my-portfolio',
]
