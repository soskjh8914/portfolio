type LabContent = { intro: string; image?: { file: string; title: string }; technical: { title: string; text: string }[] }

export const aiLabContent: Record<string, LabContent> = {
  'code-agent': {
    intro: '질문에 필요한 소스 파일을 직접 탐색하고 읽어, 코드베이스를 근거로 개발자 질문에 답하는 도구 기반 에이전트입니다.',
    image: { file: 'code-agent.png', title: '코드베이스 질의응답 진입 화면' },
    technical: [
      { title: '도구 호출과 멀티스텝 처리', text: '파일 목록·검색·읽기 도구의 실행 결과를 LLM에 다시 전달하는 반복 구조로 필요한 근거를 수집합니다. 호출 횟수를 제한하고 한도 초과 및 빈 응답에 안내를 표시합니다.' },
      { title: '공급자와 실행 환경 분리', text: 'Gemini·Claude·OpenAI를 공통 공급자 인터페이스로 분리했습니다. 구조 분석 MCP는 별도 로컬 서버 연동 기능이며 공개 데모의 기본 코드 검색과 구분됩니다.' },
    ],
  },
  'code-structure-mcp': {
    intro: '텍스트 검색만으로는 구분하기 어려운 Python 함수 호출과 코드 변경 영향 범위를 AST 기반으로 분석하는 로컬 MCP 서버입니다.',
    technical: [
      { title: 'Python AST 구조 분석', text: 'Tree-sitter로 클래스·함수·메서드 구조를 파싱하고 호출 노드를 찾아 호출자 및 연쇄 영향 관계를 탐색합니다.' },
      { title: '분석 범위와 한계', text: '기준 폴더 밖 파일 접근을 거부하는 경로 검증을 적용했습니다. 이름 중심 정적 분석이므로 동적 호출 및 속성 접근의 정확성에는 한계가 있습니다.' },
    ],
  },
  'pr-review-bot': {
    intro: 'Pull Request 변경 코드를 Claude로 검토하고, 개발자가 확인할 수 있도록 예외 처리 위험과 리뷰 결과를 PR 코멘트로 전달하는 자동화 프로젝트입니다.',
    technical: [
      { title: '변경 코드 리뷰 자동화', text: 'GitHub Actions와 Octokit을 통해 PR 파일별 변경 내용을 조회하고 모델에 전달한 뒤 결과를 집계하여 코멘트로 작성합니다.' },
      { title: '리뷰 품질 평가', text: '별도 평가 스크립트에 오류 처리 사례를 구성하고 응답 시간·토큰 사용량과 추정 비용을 집계합니다. 실제 리뷰 등록은 권한이 있는 테스트 PR에서만 검증해야 합니다.' },
    ],
  },
  'doc-qa': {
    intro: 'PDF 또는 텍스트를 업로드하면 관련 내용을 검색하여 문서 근거에 기반한 답변을 생성하는 RAG 웹 서비스입니다.',
    image: { file: 'doc-qa.png', title: '문서 입력 및 PDF 업로드 화면' },
    technical: [
      { title: 'RAG 검색 흐름', text: '문서를 청크 단위로 나누고 임베딩한 뒤 코사인 유사도로 상위 조각을 검색합니다. 현재 저장 방식은 프로세스 메모리 기반이며 영구 벡터 DB 구축과는 구분됩니다.' },
      { title: '문서 처리와 스트리밍 개선', text: '대용량 PDF 임베딩 한도 오류에는 대기·재시도 간격을 조정하고, 표 검색 누락에는 행·열 제목과 값을 보존하도록 전처리를 개선했습니다. SSE 버퍼링 제어로 답변 지연을 개선한 기록이 있습니다.' },
    ],
  },
  'dev-toolbox': {
    intro: '개발자가 반복하는 커밋 메시지, 오류 분석, SQL 설명 등 8가지 작업을 하나의 브라우저 도구에서 지원합니다.',
    image: { file: 'dev-toolbox.png', title: '8종 개발 지원 도구 및 커밋 메시지 화면' },
    technical: [
      { title: '도구별 입력과 공급자 분리', text: '화면에서 도구별 프롬프트를 구성하고 공통 생성 API와 Claude·Gemini 호출 구현을 분리하여 화면 변경 없이 공급자를 전환하도록 구성했습니다.' },
      { title: '서버 측 AI 연동', text: '브라우저는 생성 API만 호출하고 AI 인증정보는 서버에서 관리합니다. 생성된 정규식·코드·테스트는 적용 전 개발자 검토가 필요합니다.' },
    ],
  },
  'reading-vault': {
    intro: '읽을거리 URL을 저장하고 AI로 요약·태그를 생성해, 쌓인 링크를 검색하거나 질문할 수 있는 개인 콘텐츠 보관함입니다.',
    image: { file: 'reading-vault.png', title: 'URL 등록·검색·보관함 질의 화면' },
    technical: [
      { title: '수집과 저장 분리', text: 'FastAPI가 본문 수집·Gemini 요약 및 PostgreSQL 저장을 연결합니다. 같은 URL의 중복 저장을 확인하고 제목·요약 키워드 검색을 지원합니다.' },
      { title: '저장 자료 기반 질의응답', text: '저장된 링크를 근거로 답변하도록 프롬프트를 구성하고 SSE로 스트리밍합니다. 근거 지시가 사실 정확성을 보장하는 것은 아니며 최신 배포 동작은 별도 확인 대상입니다.' },
    ],
  },
}