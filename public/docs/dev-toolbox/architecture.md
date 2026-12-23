# Dev Toolbox 시스템 설계

> 기존 README와 실제 로컬 소스의 구성 및 진입점을 확인하여 작성한 공개용 기술 문서입니다.

## 처리 흐름

```
React 도구 UI → Express /api/generate → 공급자별 프롬프트 호출
```

## 주요 구성

- 커밋 메시지, 에러, 정규식, 코드, SQL, cron, 테스트, JSON
- 소스 구조 참고: `server/index.ts, providers/claude.ts, providers/gemini.ts`

이 문서는 내부 구조 설명이며 코드나 환경변수 값을 복사하지 않았습니다.

## 공통 생성 API와 공급자 분리

- 프론트엔드가 선택한 도구의 입력을 프롬프트로 구성하고 Express 생성 API를 호출합니다.
- 서버는 빈 입력을 검사하고 설정에 따라 Claude 또는 Gemini 공급자 함수로 요청을 전달합니다.
- 인증정보는 서버에서 관리합니다. 생성 결과의 보안성이나 정확성을 보장하는 것은 아니며 사용자 검토가 필요합니다.
