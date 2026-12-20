export type Project = {
  title: string
  period?: string
  summary: string
  stack: string[]
  details: string[]
  links?: { label: string; url: string }[]
  metric?: string
  flow?: string[]
}

const oldGit = 'https://github.com/soskjh5382/'
const newGit = 'https://github.com/soskjh8914/'

export const work: Project[] = [
  {
    title: 'IoT·네트워크 통합 관제 솔루션 고도화', period: '2026.09 ~ 현재',
    summary: '외부 관제 API 연동 POC 및 실시간 네트워크 대시보드 구현',
    stack: ['Java 17', 'Spring Boot', 'React', 'TypeScript', 'Chart.js', 'REST API'],
    details: [
      '외부 솔루션 업체와 기술 협의, 연동 요구사항 및 API 명세 분석',
      '실시간 트래픽, 장비 상태, 장애 경보, 통신 지연 등 시각화 위젯 7종 구현',
      'REST API 프록시, 캐싱 및 중복 호출 방지로 호출량 관리',
      '서버 측 API 키 관리 및 HTTPS 인증서 검증으로 연동 보안 강화',
      'AI를 활용한 요구사항·설계·API 명세 정합성 검토, 프로토타입 구현 및 코드 검증',
    ],
    metric: 'POC 시험 환경 외부 API 호출량 1.7~2.3회/초 (허용 한도 10회/초)',
    flow: ['React 위젯', 'Spring Boot 프록시', '외부 관제 API'],
  },
  {
    title: '한국도로공사 기술심사시스템 고도화', period: '2025.07 ~ 2026.04',
    summary: '공공 기술평가 업무 프로세스 개선 및 평가위원 섭외 자동화',
    stack: ['Java', 'Spring MVC', 'eGovFrame', 'MyBatis', 'PostgreSQL', 'Redis', 'ClipReport', 'OWASP ZAP'],
    details: [
      '고객사 업무 분석 및 평가계획·평가위원 Pool·평가방 관리 기능 고도화',
      'ARS·SMS API 연계, 조건별 선정, 예약 실행·응답 처리·재호출 기능 구현',
      '평가 유형별 점수 산정 및 결과 자동 집계, ClipReport 기반 보고서 출력',
      'SSO 인증 로직 리팩토링, 사용자 권한 제어 및 개인정보 접근 이력 관리',
      'PostgreSQL 테이블 설계, 데이터 이관 및 정합성 검증',
      '시큐어 코딩 검사 및 OWASP ZAP 웹 취약점 진단·조치',
      'AI 개발 도구를 활용한 코드 검토, 테이블 구조 검토, SQL 검증 및 쿼리 최적화',
    ],
    flow: ['평가위원 선정', 'ARS·SMS 섭외', '응답 수집·재호출'],
  },
  {
    title: 'LG U+ 사내 회의통화시스템', period: '2024.08 ~ 2024.11',
    summary: '조직·사원 관리, 엑셀 일괄 처리 및 관리자 기능 고도화',
    stack: ['Java', 'WebSquare', 'HTML', 'MariaDB', 'Git'],
    details: ['WebSquare 기반 조직·사원 정보 등록·조회·수정·삭제 기능 개발', '대용량 엑셀 업로드·다운로드 및 일괄 등록 기능을 통한 관리자 처리 절차 개선', '사용자 역할 기반 권한 설정 및 메뉴 접근 제어 구현', '문자 발송 상태·수신자·발송시간별 검색 및 발송 이력 관리 기능 개발'],
  },
  {
    title: 'KT알파 기프티쇼 운영 시스템 고도화', period: '2024.04 ~ 2024.08',
    summary: '결제, 콘텐츠 관리 및 사용자 입력 절차 개선',
    stack: ['Java', 'JSP', 'JavaScript', 'jQuery', 'MSSQL', 'Jira', 'Confluence'],
    details: ['결제 정보 임시 저장 및 MMS 미리보기 발송 기능을 통한 사용자 편의 개선', '추천 메시지 제공 및 CMS 기반 메시지 관리 기능 구축', '본인인증 기반 사용자 주소록 저장·조회·관리 기능 개발', '마이페이지 그룹·연락처와 결제 시스템 연동을 통한 중복 입력 절차 개선'],
  },
  {
    title: '승강기 정보 제공 및 테이블 예약 통합 솔루션', period: '2023.11 ~ 2024.03',
    summary: '공공데이터·지도 API 연계 및 업체 검색·예약 기능 개발',
    stack: ['Java', 'Flutter', 'MySQL', 'REST API'],
    details: ['공공데이터 API 연계를 통한 건물별 승강기 유무·규격·탑승 인원 조회 기능 개발', '지도 API 기반 주소 검색 및 위치별 승강기 정보 제공', '지역별 업체 검색 및 지도 기반 업체 정보 조회 기능 구현', '테이블 및 메뉴 예약 기능을 통한 사용자 맞춤형 예약 서비스 구현'],
  },
  {
    title: 'KT알파 기프티쇼 운영 시스템 개발', period: '2023.04 ~ 2023.10',
    summary: '상품·쿠폰 관리 및 운영 업무 자동화',
    stack: ['Java', 'JSP', 'JavaScript', 'jQuery', 'MSSQL', 'Git'],
    details: ['프로젝트 요구사항 분석 및 개발 환경·기술 구조 검토', '상품 유형·사용 조건·기간별 상품 검색 및 쿠폰 발급 정책·코드·사용 상태 관리 기능 개발', '대용량 엑셀 입출력과 일괄 처리, 회원·문의·공지·약관·FAQ 통합 관리 기능 구현', 'REST API 기반 오퍼월 광고 연계 및 실시간 광고 반영 로직 구현'],
  },
  {
    title: '스마트 아기침대 모니터링 시스템', period: '2022.03 ~ 2023.03',
    summary: '업무 분석 및 프론트엔드 개발 방향·수행 관리',
    stack: ['요구사항 분석', '기능 설계 협의', '일정 관리'],
    details: ['스마트 아기침대 모니터링 관련 업무 분석 및 기술 요구사항 정의', '고객 요구사항 명세화 및 프론트엔드 기능 설계 방향 수립', '개발 일정 수립, 단계별 진행 상황 관리 및 팀원 역할·업무 조율'],
  },
  {
    title: '모바일 헬스케어 앱 기능 개선', period: '2022.03 ~ 2022.12',
    summary: '블루투스 통신 재구현 및 모바일 앱 안정성 개선',
    stack: ['Java', 'Morpheus', 'JavaScript', 'MySQL', 'SVN'],
    details: ['사용자 요구사항 기반 헬스케어 앱 기능 개발 및 사용성 개선', '보안 요구사항 반영 및 기존 소스코드 리팩토링을 통한 코드 품질 개선', '혈압 측정기와 모바일 앱 간 Bluetooth 통신 프로세스 재구현 및 최적화', '푸시 메시지 전송 기능 개선을 통한 알림 서비스 안정성 강화'],
  },
  {
    title: '현대오토에버 서킷 주행 동영상 렌더링', period: '2022.05 ~ 2022.07',
    summary: '영상 렌더링 요구사항 분석 및 프로젝트 수행 관리',
    stack: ['기술 요구사항 정의', '업무 조율', '일정 관리'],
    details: ['고객사 요구사항 분석 및 서킷 주행 동영상 렌더링 관련 기술 요구사항 정의', '프로젝트 개발 환경 분석 및 구현 방식에 대한 기술 방향 협의', '개발 리소스 관리, 팀원 역할 분담 및 단계별 마일스톤·일정 관리'],
  },
  {
    title: '건강검진 리포트 앱 및 건강 기록 관리', period: '2021.07 ~ 2021.12',
    summary: 'OCR 기반 건강검진 결과 자동 추출 및 기록 관리',
    stack: ['Java', 'Morpheus', 'PostgreSQL', 'CLOVA OCR', 'SVN'],
    details: ['건강검진 리포트 및 개인 건강 기록 관리 시스템 설계·개발', 'CLOVA OCR API 연계, 검진 결과 데이터 자동 추출 및 데이터베이스 저장', '건강검진 이력 비교 및 사용자별 건강 변화 추적 기능 개발', '다날 본인인증 연계 및 Android·iOS 앱 등록·배포·운영 지원'],
  },
  {
    title: 'CCTV 주문관리 플랫폼', period: '2021.03 ~ 2021.07',
    summary: '대리점 주문·출고·서비스 상태 통합 관리',
    stack: ['Java', 'Spring', 'JavaScript', 'MySQL', 'SVN'],
    details: ['CCTV 설치 의뢰 및 서비스 안내 웹사이트 개발', '전국 대리점 대상 주문관리 플랫폼 설계 및 구축', '실시간 주문 현황 및 처리 상태 관리 기능 개발', '주문·출고·서비스 내역 통합 관리를 통한 대리점 간 업무 공유 개선'],
  },
  {
    title: '재가급여서비스 주문관리 시스템', period: '2020.10 ~ 2021.02',
    summary: '방문요양·이동목욕 서비스 및 차량 주문관리',
    stack: ['Java', 'Spring', 'jqGrid', 'MySQL'],
    details: ['방문요양복지서비스 업무관리 플랫폼 설계 및 구축', '이동목욕 차량 주문 및 서비스 관리 기능 개발', '고객 정보와 통계 관리 기능을 통한 업무관리 체계 개선', '사용자 요구사항 기반 차량 주문 및 서비스 처리 절차 개선'],
  },
  {
    title: '한국부동산원 녹색인증 관리 시스템', period: '2020.11 ~ 2021.01',
    summary: '녹색인증 신청·접수 및 내부 업무시스템 연계',
    stack: ['Java', 'eGovFrame', 'jqGrid', 'Oracle'],
    details: ['녹색인증 서비스 신청·접수 및 신청 이력 관리 기능 개발', '내부 업무시스템 연계 및 인증 유형별 통합 신청 프로세스 구현', '리포팅 도구 기반 인증 양식 및 업무 보고서 출력 기능 개발', '웹 표준 기반 홈페이지 리뉴얼 및 사용자 인터페이스 개선'],
  },
]

export const side: Project[] = [
  {
    title: 'MyTrip', summary: 'AI 기반 여행 일정 생성 및 통합 여행 관리 앱',
    stack: ['Java 17', 'Spring Boot', 'MyBatis', 'PostgreSQL', 'Flyway', 'JWT', 'Flutter', 'Riverpod', 'Gemini API', 'Google Maps API'],
    details: ['개인 프로젝트 기획, 요구사항 정의 및 AI 개발 에이전트 활용 구현', '여행 조건·선호도 기반 Gemini 일정 생성, 장소·지도·준비물 관리', 'DB-First 모델링, Flyway 스키마 버전 관리, REST API 및 JWT 인증', 'AI 생성 코드 검토, 인증 만료·사용자별 데이터 접근 제어 및 통합 테스트'],
    flow: ['Flutter 앱', 'Spring Boot REST API', 'PostgreSQL · Gemini · Maps'],
    links: [{ label: 'Backend 소스', url: newGit + 'mytrip-api' }, { label: 'Flutter 소스', url: newGit + 'mytrip' }],
  },
  {
    title: 'Code Agent', summary: 'LLM 기반 코드베이스 분석 및 질의응답',
    stack: ['Python', 'FastAPI', 'React', 'Tool Calling', 'LLM'],
    details: ['LLM 기반 프로젝트 소스코드 분석 및 개발자 질의응답 서비스 구현', 'Tool Calling 기반 파일 탐색·검색·조회 및 멀티스텝 작업 처리 구조 구성', '실제 소스코드를 근거로 답변 생성 및 대화 맥락 관리', 'Gemini·Claude·OpenAI 모델 전환이 가능한 멀티 LLM 연동 구조'],
    links: [{ label: '소스 코드', url: oldGit + 'code-agent' }, { label: '라이브 데모', url: 'https://code-agent-frontend.onrender.com' }],
  },
  {
    title: 'Code Structure MCP', summary: '소스코드 호출 관계 및 변경 영향 분석 MCP 서버',
    stack: ['Python', 'MCP', 'Tree-sitter', 'AST'],
    details: ['MCP 기반 소스코드 분석 서버 구성 및 Claude Code 개발 환경 연동', 'Tree-sitter 기반 추상 구문 트리(AST) 분석을 통한 함수 호출 관계 추적', '소스 변경 영향 범위 분석 및 코드 구조 탐색 기능 구현', '분석 대상 경로 설정 및 허용 범위 외 파일 접근 제한'],
    links: [{ label: '소스 코드', url: oldGit + 'code-structure-mcp' }],
  },
  {
    title: 'PR Review Bot', summary: 'GitHub Pull Request 기반 AI 코드 리뷰 자동화',
    stack: ['TypeScript', 'LLM', 'GitHub Actions'],
    details: ['GitHub Pull Request의 변경 내역을 LLM으로 분석하는 리뷰 자동화 기능 구현', '예외 처리 관점의 리뷰 코멘트 자동 생성', 'GitHub Actions 기반 리뷰 실행 및 결과 등록 자동화', '평가 데이터셋 기반 리뷰 품질 검증, 응답 시간 및 API 사용 비용 측정'],
    links: [{ label: '소스 코드', url: oldGit + 'pr-review-test' }],
  },
  {
    title: 'Doc QA', summary: 'RAG 기반 PDF·텍스트 문서 질의응답',
    stack: ['React', 'Express', 'Gemini API', 'RAG', 'Embedding'],
    details: ['PDF 및 텍스트 문서 입력 기반 AI 질의응답 서비스 구현', '문서 전처리, 임베딩 및 벡터 검색을 활용한 RAG 파이프라인 구성', '검색된 문서 내용을 근거로 답변을 생성하는 검색 증강 생성 구조 적용', '문서 기반 응답 제약 및 대화 맥락 관리로 환각 현상 완화'],
    links: [{ label: '소스 코드', url: oldGit + 'doc-qa' }, { label: '라이브 데모', url: 'https://doc-qa-k3hn.onrender.com' }],
  },
  {
    title: 'Dev Toolbox', summary: '개발 업무를 지원하는 생성형 AI 도구 8종',
    stack: ['React', 'TypeScript', 'Express', 'Claude API', 'Gemini API'],
    details: ['커밋 메시지, 오류 로그, 정규식, SQL 설명 등 개발 지원 도구 8종 구현', '개발 업무 유형별 프롬프트 설계 및 AI 응답 처리', 'Claude·Gemini 모델 전환 지원 및 멀티 LLM API 연동', '서버 측 API 인증 정보 관리 및 프롬프트 인젝션 방어 기능 적용'],
    links: [{ label: '소스 코드', url: oldGit + 'dev-toolbox' }, { label: '라이브 데모', url: 'https://dev-toolbox-mckc.onrender.com' }],
  },
  {
    title: 'Reading Vault', summary: 'AI 기반 웹 콘텐츠 수집·자동 요약 및 지식 관리',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Gemini API', 'SSE'],
    details: ['URL 기반 웹 콘텐츠 수집 및 AI 자동 요약 기능 구현', 'LLM 기반 콘텐츠 제목·요약·핵심 정보·태그 자동 생성', 'PostgreSQL 기반 콘텐츠 저장, 중복 방지 및 태그별 검색·관리', '저장된 콘텐츠를 근거로 답변을 생성하는 AI 질의응답 기능 구현'],
    links: [{ label: '소스 코드', url: oldGit + 'reading-vault' }, { label: '라이브 데모', url: 'https://reading-vault-frontend.onrender.com' }],
  },
]

export const career = [
  ['이에스이(주)', '2025.08 ~ 현재', 'SOC사업본부 대리 / 백엔드 개발'],
  ['어썸데브', '2023.04 ~ 2024.11', 'IT개발 프리랜서 / 백엔드 개발'],
  ['큐빅아이엔씨', '2020.10 ~ 2023.03', 'IT개발 대리 / SI 및 웹 서비스 개발'],
]
export const education = [
  ['한국방송통신대학교 컴퓨터과학과', '2025.09 ~ 재학 중', 'AI 리터러시, 딥러닝 등 전공 수강'],
  ['신구대학교 컴퓨터멀티미디어과', '2009.03 ~ 2013.02', '졸업'],
  ['정보처리기사', '2019.11', '국가기술자격'],
]
export const training = [
  ['Local LLM 파인튜닝 및 서비스 구축', '2026.11 ~ 12', 'KOSA · LoRA, QLoRA, LLM 운영, 문서 QA'],
  ['AI/AX 프로덕트 매니지먼트', '2026.11', 'KOSA · 고객 요구사항, 개발 프로세스, 로드맵'],
  ['스마트시티 교통 분야 AI', '2025.09', '부산벤처기업협회 · 시계열 예측, Python, YOLO'],
  ['AWS 기반 CI/CD 환경 구축', '2025.06 ~ 07', '구디아카데미 · Linux, Docker, 온프레미스 및 AWS 배포'],
  ['자바(JAVA) 기반 응용SW 개발자 양성과정', '2019.12 ~ 2020.06', '중앙정보기술인재개발원 · 6개월(900시간) · Java, Servlet/JSP, Spring, MyBatis, DB, 웹 개발 실무 프로젝트'],
]
export const skills = [
  ['백엔드', ['Java', 'Spring', 'Spring Boot', 'eGovFrame', 'MyBatis', 'REST API']],
  ['데이터베이스', ['PostgreSQL', 'MySQL', 'Oracle', 'MSSQL', 'MariaDB', 'Redis']],
  ['웹 개발', ['JSP', 'JavaScript', 'jQuery', 'HTML', 'WebSquare']],
  ['협업 및 품질', ['Git', 'SVN', 'Jira', 'Confluence', 'SQL 검증', '보안 점검']],
] as const
export const aiSkills = [
  ['AI 활용', ['LLM API', 'RAG', 'AI Agent', 'MCP', 'Prompt Engineering', 'Context Engineering']],
  ['AI 활용 프로젝트 경험', ['React', 'TypeScript', 'Flutter', 'Python']],
] as const
