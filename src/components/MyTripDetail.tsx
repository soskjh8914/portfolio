import { useState } from 'react'
import type { DetailedProject } from '../projectDetails'
import { mytripScreens, mytripFeatures, mytripImplementation, mytripCases, mytripProcess } from '../mytripContent'
import MarkdownViewer from './MarkdownViewer'
import ZoomableImage from './ZoomableImage'

export default function MyTripDetail({ project }: { project: DetailedProject }) {
  const [documentFile, setDocumentFile] = useState(project.documents[0].file)
  const document = project.documents.find(item => item.file === documentFile) ?? project.documents[0]
  return <main className="project-page mytrip-page" id="top">
    <a href="#mytrip" className="back-link">← 전체 프로젝트 목록</a>
    <header className="project-page-heading mytrip-heading">
      <p className="project-group">대표 개인 프로젝트</p>
      <h1>{project.title}</h1>
      <p className="project-summary">AI 기반 통합 여행 관리 앱</p>
      <p className="section-intro">여행 계획부터 일정 추천, 장소·경비·예약 관리, 일정 공유까지 하나의 앱에서 관리할 수 있도록 기획하고 구현했습니다.</p>
      <button type="button" className="detail-link" onClick={() => { const docs = window.document.getElementById('mytrip-documents') as HTMLDetailsElement | null; if (docs) { docs.open = true; docs.scrollIntoView({ block: 'start' }); docs.querySelector('summary')?.focus({ preventScroll: true }) } }}>개발 문서 열람 ↓</button>
    </header>
    <section className="mytrip-section">
      <h2>앱 구현 화면</h2>
      <p className="section-intro">기존 PPT V9 수록 화면 · 이전 구현 시점</p>
      <div className="mytrip-screens">{mytripScreens.map(screen => <figure key={screen.file}><ZoomableImage src={`${import.meta.env.BASE_URL}images/mytrip/${screen.file}`} alt={screen.title + ' 앱 화면'} width={546} height={1100}/><figcaption><strong>{screen.title}</strong><span>{screen.description}</span></figcaption></figure>)}</div>
    </section>
    <section className="mytrip-section">
      <h2>주요 기능</h2>
      <div className="mytrip-grid">{mytripFeatures.map(item => <article className="mytrip-item" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>
    <section className="mytrip-section">
      <h2>시스템 아키텍처</h2>
      <div className="mytrip-architecture" aria-label="Flutter 앱에서 REST API를 통해 Spring Boot 서버로 요청, 서버에서 데이터베이스 및 외부 API 연계">
        <div className="mytrip-node"><strong>Flutter 앱</strong><span>화면 · Riverpod 상태 관리</span></div>
        <span className="mytrip-connector">↔ REST / JWT ↔</span>
        <div className="mytrip-node"><strong>Spring Boot API</strong><span>인증 · 업무 로직 · MyBatis</span></div>
        <span className="mytrip-connector">↔</span>
        <div className="mytrip-branches"><div className="mytrip-node"><strong>PostgreSQL</strong><span>영속 데이터 · Flyway</span></div><div className="mytrip-node"><strong>Gemini · Google Maps</strong><span>AI 일정 · 장소·지도 연계</span></div></div>
      </div>
      <h3 className="mytrip-subtitle">기술 스택</h3>
      <div className="tags">{project.stack.map(item => <span key={item} className="tag">{item}</span>)}</div>
    </section>
    <section className="mytrip-section">
      <h2>핵심 기술 구현</h2>
      <div className="mytrip-grid">{mytripImplementation.map(item => <article className="mytrip-item" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>
    <section className="mytrip-section">
      <h2>AI 활용 개발 프로세스</h2>
      <ol className="mytrip-process">{mytripProcess.map(([title, text]) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ol>
    </section>
    <section className="mytrip-section">
      <h2>주요 문제 해결 사례</h2>
      <div className="mytrip-cases">{mytripCases.map(item => <article className="mytrip-item mytrip-case" key={item.title}><h3>{item.title}</h3><dl><dt>문제</dt><dd>{item.problem}</dd><dt>해결</dt><dd>{item.solution}</dd><dt>결과</dt><dd>{item.result}</dd><dt>검증</dt><dd>{item.verification}</dd></dl></article>)}</div>
    </section>
    <section className="mytrip-section">
      <h2>개발 및 테스트 검증</h2>
      <p className="section-intro">2026.12.21 개발일지 기준 · 당시 격리 환경 검증 기록</p>
      <div className="mytrip-metrics"><div><strong>272</strong><span>Spring 자동 테스트</span></div><div><strong>218</strong><span>Flutter 자동 테스트</span></div><div><strong>0</strong><span>Flutter 정적 분석 오류</span></div></div>
      <p className="section-intro mytrip-verification">Android 에뮬레이터에서 예약·공유·경비·계정 전환을 확인했습니다. 소스 비공개, 실제 스마트폰 최종 검증·시스템 공유 실제 전송·상용 출시는 아직 진행하지 않았습니다.</p>
    </section>
    <section className="mytrip-section mytrip-documents">
      <h2>Obsidian 개발 문서</h2>
      <details id="mytrip-documents"><summary>공개 개발 문서 {project.documents.length}개 열람</summary>
        <div className="doc-layout">
          <aside className="doc-list" aria-label="MyTrip 개발 문서"><h2>문서 목록</h2>{project.documents.map(item => <button type="button" key={item.file} className={item.file === document.file ? 'active' : ''} aria-pressed={item.file === document.file} onClick={() => setDocumentFile(item.file)}>{item.title}</button>)}</aside>
          <MarkdownViewer key={document.file} projectId={project.id} document={document}/>
        </div>
      </details>
    </section>
    <a href="#mytrip" className="back-link mytrip-bottom">← 전체 프로젝트 목록</a>
  </main>
}