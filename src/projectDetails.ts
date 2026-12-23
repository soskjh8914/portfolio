import { side, type Project } from './portfolioData'

export type PublicDocument = { file: string; title: string; basis: string }
export type DetailedProject = Project & {
  id: string
  group: 'mytrip' | 'ai-lab'
  architecture: string[]
  ai: string[]
  solutions: string[]
  documents: PublicDocument[]
}
const excerpt = '개인 Obsidian 문서 공개 발췌'
const source = 'README·실제 소스 기반 공개 기술 문서'
const doc = (file: string, title: string, basis = source): PublicDocument => ({ file, title, basis })
const lab = (id: string, index: number, architecture: string[], ai: string[], solutions: string[], extra: PublicDocument[] = []): DetailedProject => ({
  ...side[index], id, group: 'ai-lab', architecture, ai, solutions,
  documents: [doc('overview.md', '프로젝트 개요 및 구현 범위', excerpt + ' · README'), doc('architecture.md', '시스템 설계 및 처리 흐름'), doc('ai-and-quality.md', 'AI 활용 및 품질 검토'), ...extra],
})
export const mytrip: DetailedProject = {
  ...side[0], id: 'mytrip', group: 'mytrip',
  summary: 'AI 기반 통합 여행 관리 서비스',
  architecture: ['Flutter · Riverpod', 'Spring Boot REST API · JWT', 'PostgreSQL · Flyway / 외부 AI·지도 API'],
  ai: ['요구사항·설계·WBS·이슈를 Obsidian에서 관리하고 AGENTS.md로 AI 협업 범위를 정의', 'Gemini 기반 일정 추천과 장소 연결을 구현하고 모의 응답으로 저장·재조회 검증', '생성 코드를 검토하고 인증, DB 정합성, 오류 및 회귀 테스트 수행'],
  solutions: ['계정 전환 시 이전 사용자 데이터가 표시되던 문제: 세션마다 독립 Riverpod 컨테이너를 구성하여 캐시와 화면 이력을 폐기', '토큰 만료 후 보호 API 401: 기존 세션 종료 및 로그인 화면 전환, 에뮬레이터 재로그인 검증', '날짜 이동 시 장소 순서 충돌: 대상 날짜의 마지막 순서에 배치하고 이동·정렬 검증'],
  documents: [
    doc('overview.md', '프로젝트 개요', excerpt),
    doc('requirements.md', '요구사항 및 검증 기준', excerpt),
    doc('architecture.md', '시스템 설계', excerpt + ' · 최신 로컬 문서 대조'),
    doc('database.md', 'DB 설계 개요', '개발 문서 및 마이그레이션 구조 기반 공개 설명'),
    doc('api.md', 'API 설계 개요', '실제 기능·검증 기록 기반 공개 설명'),
    doc('wbs.md', 'WBS 및 진행현황', excerpt),
    doc('development-log.md', '개발일지', excerpt),
    doc('issues.md', '이슈관리 및 문제 해결', excerpt),
    doc('tests.md', '테스트 결과', excerpt),
    doc('agents.md', 'AI 개발 협업 규칙 (AGENTS.md)', '실제 작업 지침 공개 발췌'),
  ],
}
export const aiLab: DetailedProject[] = [
  lab('code-agent', 1, ['React 채팅 UI', 'FastAPI 에이전트', 'LLM · 파일 도구 · 로컬 MCP'], ['LLM이 필요한 파일 도구를 선택하고 결과를 근거로 답변', '공급자 분리로 Gemini·Claude·OpenAI 전환'], ['호출 한도 초과와 빈 응답에 사용자 안내를 추가한 기록', '구조 분석 MCP는 로컬 전용이며 공개 데모와 구분'], [doc('development-log.md', '개발 및 문제 해결 기록', excerpt)]),
  lab('code-structure-mcp', 2, ['MCP 클라이언트', 'Python MCP 서버', 'Tree-sitter AST 분석'], ['AI 코딩 도구에서 구조 분석 도구 호출', '텍스트 검색과 달리 호출 문법을 구분하는 분석 지원'], ['동적 호출·속성 접근의 분석 한계 명시', '분석 기준 폴더 밖 접근 거부 설계; 실제 실행 검증은 별도 필요']),
  lab('pr-review-bot', 3, ['GitHub Pull Request', 'GitHub Actions · Octokit', 'Claude 리뷰 · PR 코멘트'], ['변경 코드의 예외 처리 위험을 LLM으로 분석', '평가 데이터셋과 응답 시간·비용 측정'], ['평가셋과 비용·시간 측정 도입 기록', '실제 PR 리뷰 작성은 권한 및 승인된 테스트 PR 환경 필요'], [doc('development-log.md', '학습·평가 기록', excerpt)]),
  lab('doc-qa', 4, ['React 문서 UI', 'Express 전처리 · 벡터 검색', 'Gemini · SSE'], ['문서 조각 임베딩 및 근거 검색', '검색 결과와 대화 문맥을 이용해 답변 생성'], ['큰 PDF의 임베딩 호출 한도 초과: 대기·재시도 간격 조정', '표 검색 누락: 행·열 제목과 값을 보존; SSE 지연은 버퍼링 제어'], [doc('development-log.md', '개발 및 문제 해결 기록', excerpt)]),
  lab('dev-toolbox', 5, ['React 개발 도구 UI', 'Express · 도구별 프롬프트', 'Claude / Gemini'], ['개발 입력 유형별 프롬프트로 8종 보조 기능 제공', '서버에서 공급자를 선택하여 AI 응답 처리'], ['공급자별 호출 코드 분리로 모델 전환 지원', '서버 측 인증정보 관리, AI 생성 결과는 개발자 검토 필요'], [doc('development-log.md', '학습 및 설계 기록', excerpt)]),
  lab('reading-vault', 6, ['React 보관함', 'FastAPI · 본문 수집 · Gemini', 'PostgreSQL · SSE'], ['URL 콘텐츠에서 제목·요약·태그 생성', '저장한 링크를 근거로 질의응답 및 스트리밍'], ['동일 URL 중복 방지와 키워드·태그 검색 구현', '근거 없는 답변 완화 설계; 별도 해결 일지 및 최신 DB 동작은 미확인']),
]
export const detailedProjects = [mytrip, ...aiLab]
