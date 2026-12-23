export const mytripScreens = [
  { file: 'travel-list.png', title: '여행 목록', description: '예정된 여행과 여행 관리 진입' },
  { file: 'ai-itinerary.png', title: 'AI 일정 설정', description: '여행 취향과 추천 카테고리 선택' },
  { file: 'trip-detail.png', title: '날짜별 일정 관리', description: '장소 추가 및 방문 순서 변경' },
  { file: 'map.png', title: '여행 지도', description: '등록 장소와 방문 순서 시각화' },
]

export const mytripFeatures = [
  { title: '여행 계획', text: '여행 생성·수정·삭제·복구·복제, 날짜별 방문 장소와 지도 관리' },
  { title: 'AI 일정', text: 'Gemini 기반 조건·선호도별 일정 추천, 결과 저장 및 재조회' },
  { title: '여행 중 관리', text: '준비물, 여행별 경비 및 예산, 통화 환산, 항공편·숙소 예약' },
  { title: '일정 공유', text: '텍스트·PDF·이미지 출력과 선택적 예약 정보 포함' },
]

export const mytripImplementation = [
  { title: 'DB-First 설계', text: '국가·통화·여행 유형 및 분류 기준을 DB와 API로 관리하고 Flyway로 스키마 변경 이력을 유지합니다. V14까지 적용·읽기 전용 검증 기록이 있습니다.' },
  { title: 'REST API와 인증', text: '회원가입·로그인·자동 로그인·로그아웃, JWT 검증과 사용자별 여행 데이터 소유권 확인을 구현했습니다. 토큰 버전 검사로 계정 변경 이후의 세션도 제어합니다.' },
  { title: 'AI 서비스 설계', text: '서버가 여행 조건을 조회해 Gemini 요청을 구성하고 생성 결과 ID로 중복 저장을 방지합니다. AI 생성 장소와 수동 등록 장소를 구분합니다.' },
]

export const mytripCases = [
  { title: 'JWT 만료와 계정 전환', problem: '보호 API의 401 이후 세션이 남거나 다른 계정의 캐시가 표시될 수 있었습니다.', solution: '401을 요청 시점의 세션에 연결하고 세션별 Riverpod 컨테이너와 화면 이력을 분리했습니다.', result: '만료 시 로그인 화면으로 전환하고 이전 사용자 데이터와 지연 응답을 격리합니다.', verification: '12월 16일 Flutter 7건·Spring 8건 인증 테스트 및 Android 에뮬레이터 재로그인 확인. 12월 21일 계정 전환·타 계정 404 검증.' },
  { title: 'AI 생성 결과 중복 및 수동 장소 보호', problem: 'AI 일정을 여러 번 저장하거나 교체하면 중복 생성 또는 수동 장소 삭제가 생길 수 있었습니다.', solution: '여행 소유권·사용량을 검사하고 생성 결과 ID를 이용해 중복 저장을 막으며 AI 출처의 장소만 교체합니다.', result: '재요청에 대한 안정적인 저장과 직접 등록 장소 보존을 구현했습니다.', verification: '12월 17일 격리 HTTP Mock Gemini 41항목 통과. 실제 Gemini·Places 응답 검증은 제외.' },
  { title: '날짜 이동 시 방문 순서 충돌', problem: '장소를 다른 날짜로 이동할 때 같은 방문 순서가 발생했습니다.', solution: '이동 대상 날짜의 마지막 순서 뒤에 배치하고 이동 후 목록을 재정렬했습니다.', result: '날짜별 방문 순서의 충돌을 해결했습니다.', verification: 'TripPlaceMoveTest 및 장소 이동·재조회 검증 기록 확인.' },
  { title: '경비와 예산의 정합성', problem: '외화 경비의 환산·합산과 동시 저장 시 건수 제한을 일관되게 처리해야 했습니다.', solution: '십진수 계산, 공통코드 분류, 외부 환율 조회와 DB 잠금 분리 및 서버 검증을 적용했습니다.', result: '여행별 예산·경비 입력 및 요약과 통화 환산을 구현했습니다.', verification: '12월 21일 경비 단계 Spring 전체 223건·Flutter 171건 통과 및 환율 Mock을 사용한 에뮬레이터 검증.' },
  { title: '예약 입력과 민감정보 없는 공유', problem: '시간대가 다른 항공편 검증과 공유 과정의 개인정보 노출을 방지해야 했습니다.', solution: '서버·앱 입력 규칙을 정비하고 예약 정보 공유 옵션은 기본 OFF로 두었습니다. 예약번호·연락처·내부 ID는 공유 결과에서 제외합니다.', result: '항공편·숙소 관리와 텍스트·PDF·이미지 공유를 구현했습니다.', verification: '12월 21일 격리 에뮬레이터에서 입력 오류·예약 수정·세 가지 공유 형식과 옵션 ON/OFF 확인. 실제 시스템 공유 전송은 미검증.' },
]

export const mytripProcess = [
  ['요구·설계', 'Obsidian 요구사항·설계·WBS로 작업 범위와 수용 기준 정의'],
  ['AI 협업', 'AGENTS.md 기반 맥락 제공 및 구현안 비교'],
  ['검토·검증', '생성 코드, DB 변경, 권한 및 회귀 테스트 검토'],
  ['기록·개선', '이슈와 검증 결과를 개발일지 및 WBS에 반영'],
]