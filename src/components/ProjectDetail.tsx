import { useState } from 'react'
import type { DetailedProject } from '../projectDetails'
import MarkdownViewer from './MarkdownViewer'
import ZoomableImage from './ZoomableImage'
import { mytripFeatures } from '../mytripContent'
import { aiLabContent } from '../aiLabContent'

function ProjectTags({ items }: { items: string[] }) {
  return <div className="tags">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
}
export function DetailCard({ project, featured = false }: { project: DetailedProject; featured?: boolean }) {
  return <a className={`project-card detail-card${featured ? ' featured' : ''}`} href={`#project/${project.id}`}>
    <div className="project-heading"><h3>{project.title}</h3>{featured && <span className="period">대표 개인 프로젝트 · 소스 비공개</span>}</div>
    <p className="project-summary">{project.summary}</p>
    {featured && project.group === 'mytrip' && <div className="mytrip-card-features">{mytripFeatures.map(item => <div key={item.title}><strong>{item.title}</strong><span>{item.text}</span></div>)}</div>}
    {project.group === 'ai-lab' && <p className="lab-card-core">{project.details[1] ?? project.details[0]}</p>}
    <ProjectTags items={project.stack}/>
    <span className="detail-cta">프로젝트 상세 보기 <span aria-hidden="true">→</span></span>
  </a>
}
export default function ProjectDetail({ project }: { project: DetailedProject }) {
  const [documentFile, setDocumentFile] = useState(project.documents[0].file)
  const document = project.documents.find(item => item.file === documentFile) ?? project.documents[0]
  const content = aiLabContent[project.id]
  return <main className="project-page lab-page" id="top">
    <a href="#ai-lab" className="back-link">← 전체 프로젝트 목록</a>
    <header className="project-page-heading mytrip-heading">
      <p className="project-group">AI LAB</p>
      <h1>{project.title}</h1>
      <p className="project-summary">{project.summary}</p>
      <p className="section-intro">{content.intro}</p>
    </header>
    {content.image && <section className="mytrip-section lab-image-section">
      <h2>구현 화면</h2>
      <figure className="lab-screen">
        <ZoomableImage src={`${import.meta.env.BASE_URL}images/ai-lab/${content.image.file}`} alt={content.image.title}/>
        <figcaption>{content.image.title} · 기존 PPT V9 수록 화면</figcaption>
      </figure>
    </section>}
    <section className="mytrip-section">
      <h2>주요 구현 기능</h2>
      <ul className="details">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
    </section>
    <section className="mytrip-section">
      <h2>시스템 아키텍처</h2>
      <div className="flow lab-flow" aria-label="시스템 아키텍처">{project.architecture.map((step, i) => <span className="flow-item" key={step}>{i > 0 && <span className="flow-arrow" aria-hidden="true">→</span>}<span className="flow-node">{step}</span></span>)}</div>
      <h3 className="mytrip-subtitle">기술 스택</h3><ProjectTags items={project.stack}/>
    </section>
    <section className="mytrip-section">
      <h2>핵심 기술 및 문제 해결</h2>
      <div className="mytrip-grid">{content.technical.map(item => <article className="mytrip-item" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>
    <section className="mytrip-section">
      <h2>AI 활용 방식</h2><ul className="details">{project.ai.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    <section className="mytrip-section mytrip-documents">
      <h2>Obsidian 개발 문서</h2>
      <details><summary>공개 개발 문서 {project.documents.length}개 열람</summary>
        <div className="doc-layout">
          <aside className="doc-list" aria-label="공개 개발 문서"><h2>문서 목록</h2>{project.documents.map(item => <button type="button" key={item.file} className={item.file === document.file ? 'active' : ''} aria-pressed={item.file === document.file} onClick={() => setDocumentFile(item.file)}>{item.title}</button>)}</aside>
          <MarkdownViewer key={document.file} projectId={project.id} document={document}/>
        </div>
      </details>
    </section>
    {project.links?.length ? <section className="mytrip-section"><h2>GitHub 및 데모</h2><div className="project-links lab-links">{project.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div></section> : null}
    <a href="#ai-lab" className="back-link mytrip-bottom">← 전체 프로젝트 목록</a>
  </main>
}