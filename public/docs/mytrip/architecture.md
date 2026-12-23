# 시스템 설계

> 개인 Obsidian 원문 중 공개 가능한 부분을 발췌했습니다. 내부 주소, 상세 소스, 식별자 및 운영 정보는 제외했습니다. 과거 기록은 당시 검증 범위입니다.

## 시스템 구성

| 영역 | 구성 |
|---|---|
| 앱 | Flutter·Dart, Riverpod, HTTP, Secure Storage |
| 서버 | Java 17, Spring Boot 4.1.1, Gradle Wrapper, REST API |
| 데이터 | PostgreSQL, Flyway, MyBatis |
| 외부 연동 | Gemini, Google Maps·장소 검색·Routes, Frankfurter 환율 |

## 인증과 데이터 소유권

서버는 BCrypt로 비밀번호를 검증하고 JWT에서 사용자 UUID를 확인한다. 여행 조회와 변경에는 사용자 조건을 적용하며, 장소와 준비물 처리 전에는 여행 소유권을 확인한다.

## 세션 관리

- **앱 세션** — 로그인 상태에 따라 계정별 독립 Riverpod 컨테이너를 만든다. 로그아웃이나 401을 받으면 토큰과 컨테이너, 화면 이력을 함께 폐기해 이전 사용자의 데이터가 보이지 않는다. AI·환율·경로 요청도 같은 API 클라이언트를 쓴다. 앱을 재실행하면 저장 토큰으로 /me를 호출해 세션을 복원하고, 401이면 토큰을 지우고 로그인 화면으로 이동한다.

## 처리 흐름

```
Flutter / Riverpod
    → Spring Boot REST API (인증·사용자 분리)
    → PostgreSQL / Flyway
    → 외부 AI·지도·환율 서비스 (필요 시)
```

이 공개 설계는 기존 개요 문서의 발췌와 실제 기능 구조를 대조한 설명이며, 네트워크 설정·인증키·비공개 소스는 포함하지 않습니다.
