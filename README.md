# 김진호 | 백엔드 웹 개발자

공공기관과 기업의 업무시스템에서 요구사항 분석, 백엔드 개발, 데이터베이스 설계, 외부 API 연계 및 보안 점검을 경험했습니다. 최근에는 기존 백엔드 개발 경험을 기반으로 AI 활용 개발과 LLM 연계 서비스 개발 역량을 확장하고 있습니다.

**포트폴리오:** [kjh-pp.vercel.app](https://kjh-pp.vercel.app)

## 주요 실무 프로젝트

| 프로젝트 | 기간 | 주요 수행 내용 |
|---|---|---|
| IoT·네트워크 통합 관제 솔루션 고도화 | 2026.09 ~ 현재 | 외부 API 연동 POC, 실시간 네트워크 대시보드·Flow Map POC 구현, API 프록시·캐싱 및 보안 |
| 한국도로공사 기술심사시스템 고도화 | 사업 2025.07 ~ 2026.04 / 참여 2025.08 ~ 2026.04 | 평가위원 섭외 ARS·SMS 자동화, SSO·권한 관리, 데이터 이관, 보고서 및 보안 점검 |
| LG U+ 사내 회의통화시스템 | 2024.08 ~ 2024.11 | 조직·사원 관리, 엑셀 일괄 처리, 관리자 권한 및 발송 이력 관리 |
| KT알파 기프티쇼 운영 시스템 고도화 | 2024.04 ~ 2024.08 | 결제·MMS 개선, CMS 메시지 관리, 주소록 및 본인인증 연계 |
| 승강기 정보 제공 및 테이블 예약 통합 솔루션 | 2023.11 ~ 2024.03 | 공공데이터·지도 API 연계, 업체 검색 및 예약 |
| KT알파 기프티쇼 운영 시스템 개발 | 2023.04 ~ 2023.10 | 상품·쿠폰 관리, 엑셀 일괄 처리, REST API 기반 광고 연계 |

이전 실무 프로젝트와 상세 수행 내용은 웹 포트폴리오에서 확인할 수 있습니다.

## 대표 개인 프로젝트 — MyTrip

MyTrip은 AI 기반 통합 여행 관리 서비스입니다. Flutter·Riverpod, Java·Spring Boot, PostgreSQL·Flyway, MyBatis, JWT, Gemini 및 지도 API를 활용합니다. 소스는 비공개이며 실제 스마트폰 최종 검증 및 상용 출시 전입니다.

## AI LAB

| 프로젝트 | 구현 범위 |
|---|---|
| Code Agent | LLM 코드베이스 분석 및 질의응답, 로컬 MCP 연동 |
| Code Structure MCP | Python 호출 관계와 변경 영향 분석 |
| PR Review Bot | GitHub PR 기반 AI 코드 리뷰 자동화 |
| Doc QA | PDF·텍스트 기반 RAG 질의응답 |
| Dev Toolbox | 생성형 AI 개발 도구 8종 |
| Reading Vault | 콘텐츠 수집·요약·검색 및 질의응답 |

사이트 내 프로젝트 카드를 선택하면 상세 화면으로 이동합니다. MyTrip과 AI LAB 6개 상세 페이지는 스크롤형 본문으로 구성합니다. 구현 화면은 클릭하여 확대할 수 있으며, 개발 문서 영역을 펼치면 공개용 Markdown 파일을 선택해 열람할 수 있습니다.

대표 GitHub 프로필 링크는 제거했습니다. 이전 soskjh5382 프로젝트 주소는 Chrome에서 현재 soskjh8914 공개 저장소로 리다이렉트되는 것을 확인하여 프로젝트별 실제 주소로 정리했습니다. Code Agent 및 Doc QA의 화면 데모는 2026-12-22 접속 확인 기록을 근거로 표시합니다. 2026-12-23 외부 재접속은 환경 제약으로 확인하지 못했습니다. Dev Toolbox(요청 제한)와 Reading Vault(백엔드 연결 실패) 데모는 제외했습니다. 외부 AI 요청이나 DB 저장까지 검증한 것은 아닙니다.

## 공개 개발 문서 관리

- src/portfolioData.ts: 실무 경력 및 기존 프로젝트 데이터
- src/projectDetails.ts: MyTrip·AI LAB 상세 정보, 문서 목록 및 분류
- src/components/ProjectDetail.tsx: 공통 프로젝트 카드 및 AI LAB 스크롤형 상세
- src/components/MyTripDetail.tsx: 대표 프로젝트 상세 페이지
- src/mytripContent.ts, src/aiLabContent.ts: 구현 화면 및 핵심 기술 정리
- src/components/ZoomableImage.tsx: 공통 이미지 확대 및 닫기
- public/images/: 기존 PPT V9 수록 화면의 공개용 복사본
- src/components/MarkdownViewer.tsx: 공개 Markdown 파일을 요청하고 안전한 React 노드로 렌더링
- public/docs/: 개인 Obsidian 문서의 공개 발췌와 README·소스 기반 기술 문서

공개 문서는 사전 검토한 복사본만 사용합니다. 원본 Vault, 비공개 소스, 회사 문서, API 키 및 서버 주소는 포함하지 않습니다. 뷰어는 제목, 리스트, 표, 인용, 코드, 강조 등 공개 문서에 사용된 문법을 지원하고 HTML을 실행하지 않습니다.

## 기술 역량

- **백엔드:** Java, Spring, Spring Boot, eGovFrame, MyBatis, REST API
- **데이터베이스:** PostgreSQL, MySQL, Oracle, MSSQL, MariaDB, Redis
- **웹 개발:** JSP, JavaScript, jQuery, HTML, WebSquare, React, TypeScript
- **협업 및 품질:** Git, SVN, Jira, Confluence, Sparrow, OWASP ZAP, SQL 검증, 보안 점검
- **AI 활용:** LLM API, RAG, AI Agent, MCP, Prompt Engineering, Context Engineering
- **AI 활용 프로젝트 경험:** React, TypeScript, Flutter, Python

## AI 활용 개발 방식

요구사항과 업무 규칙을 명확히 정의하고, 설계·API 명세·이슈를 문서로 관리합니다. AI 개발 도구를 활용하여 구현한 결과는 코드·SQL·권한·API 동작을 검토하고 테스트한 뒤 변경 기록과 문서에 반영합니다.

## 경력 및 학력

| 구분 | 내용 |
|---|---|
| 경력 | 이에스이(주) (2025.08 ~ 현재), 어썸데브 (2023.04 ~ 2024.11), 큐빅아이엔씨 (2020.10 ~ 2023.03) |
| 학력 | 한국방송통신대학교 컴퓨터과학과 재학, 신구대학교 컴퓨터멀티미디어과 졸업 |
| 자격 | 정보처리기사 |

## 로컬 실행

React, TypeScript, Vite 기반의 포트폴리오입니다. 프로젝트 및 경력 데이터는 `src/portfolioData.ts`에서 관리합니다.

```bash
npm ci
npm run dev
npm run lint
npm run build
```

## 연락처

- 이메일: [soskjh8914@naver.com](mailto:soskjh8914@naver.com)
- MyTrip: 개인 개발 프로젝트, 저장소 비공개. 실제 스마트폰 최종 검증 및 상용 출시 전.
