import { useEffect, useState } from 'react'
import { work, career, education, training, skills, aiSkills, type Project } from './portfolioData'
import { mytrip, aiLab, detailedProjects } from './projectDetails'
import ProjectDetail, { DetailCard } from './components/ProjectDetail'
import MyTripDetail from './components/MyTripDetail'
import './App.css'

const email = 'soskjh8914@naver.com'

function Tags({ items }: { items: readonly string[] }) {
  return <div className="tags">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
}
function SectionHeading({ title, note }: { title: string; note?: string }) {
  return <div className="section-heading"><h2>{title}</h2>{note && <p>{note}</p>}</div>
}
function ProjectCard({ project, featured = false, showDetails = false }: { project: Project; featured?: boolean; showDetails?: boolean }) {
  return <article className={`project-card${featured ? ' featured' : ''}`}>
    <div className="project-heading"><h3>{project.title}</h3>{project.period && <span className="period">{project.period}</span>}</div>
    <p className="project-summary">{project.summary}</p>
    {featured || showDetails ? <>
      {project.flow && <div className="flow" aria-label="주요 처리 흐름">{project.flow.map((step, i) => <span className="flow-item" key={step}>{i > 0 && <span aria-hidden="true" className="flow-arrow">→</span>}<span className="flow-node">{step}</span></span>)}</div>}
      <ul className="details">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
      {project.metric && <div className="metric">{project.metric}</div>}
    </> : <details className="project-details"><summary>주요 수행 내용</summary><ul className="details">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></details>}
    <Tags items={project.stack} />
    {project.links && <div className="project-links">{project.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</div>}
  </article>
}
function Timeline({ rows }: { rows: string[][] }) {
  return <div className="timeline">{rows.map(([name, date, description]) => <div className="timeline-row" key={name}><span className="period">{date}</span><div><h3>{name}</h3><p>{description}</p></div></div>)}</div>
}

function App() {
  const [showAll, setShowAll] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  const selected = detailedProjects.find(project => hash === '#project/' + project.id)
  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    if (selected) { window.scrollTo({ top: 0, behavior: 'instant' }); return }
    const id = hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [hash, selected])
  return <div className="site-shell">
    <nav className="site-nav" aria-label="주요 메뉴"><a className="wordmark" href="#top">김진호</a><div className="nav-links"><a href="#work">실무 프로젝트</a><a href="#mytrip">MyTrip</a><a href="#ai-lab">AI LAB</a><a href="#profile">경력·학력</a><a href="#skills">기술</a></div></nav>
    {selected ? (selected.group === 'mytrip' ? <MyTripDetail key={selected.id} project={selected}/> : <ProjectDetail key={selected.id} project={selected}/>) : <main id="top">
      <header className="hero">
        <h1>김진호<span>.</span></h1>
        <p className="hero-title">백엔드 웹 개발자 <span className="hero-divider">|</span> AI 활용 및 서비스 개발</p>
        <p className="hero-intro">공공기관과 기업의 업무시스템을 개발하며 업무 분석, 백엔드 구현, 데이터베이스 설계, 외부 API 연계 및 보안 점검을 경험했습니다.</p>
        <p className="hero-intro secondary">최근에는 기존 백엔드 개발 경험을 기반으로 AI를 활용한 요구사항 분석, 코드·SQL 검증 및 서비스 개발 역량을 확장하고 있습니다.</p>
        <div className="hero-links"><a className="primary-link" href="#work">프로젝트 보기 <span aria-hidden="true">↓</span></a><a href={`mailto:${email}`}>이메일 ↗</a></div>
      </header>
      <section id="work" className="section">
        <SectionHeading title="실무 프로젝트" note="공공·통신·커머스 업무시스템 개발" />
        <div className="project-list">{work.slice(0, 4).map((project, i) => <ProjectCard key={project.title} project={project} featured={i < 2} showDetails />)}</div>
        <button className="expand-button" type="button" aria-expanded={showAll} aria-controls="other-work" onClick={() => setShowAll(!showAll)}>{showAll ? '이전 프로젝트 접기' : `이전 프로젝트 ${work.length - 4}개 더 보기`} <span aria-hidden="true">{showAll ? '−' : '+'}</span></button>
        <div className="project-list" id="other-work" hidden={!showAll}>{work.slice(4).map(project => <ProjectCard key={project.title} project={project} showDetails />)}</div>
      </section>
      <div id="side">
        <section id="mytrip" className="section">
          <SectionHeading title="MyTrip" note="대표 개인 프로젝트" />
          <DetailCard project={mytrip} featured />
        </section>
        <section id="ai-lab" className="section">
          <SectionHeading title="AI LAB" note="AI 기술 연구 및 개발 프로젝트" />
          <div className="side-grid">{aiLab.map(project => <DetailCard key={project.id} project={project}/>)}</div>
        </section>
      </div>
      <section id="workflow" className="section">
        <SectionHeading title="AI 활용 개발 방식" />
        <p className="section-intro">AI에 구현을 맡기는 것에 그치지 않고, 요구사항과 업무 규칙을 명확히 정의하고 생성된 결과를 검토·검증합니다.</p>
        <ol className="workflow"><li><strong>요구사항 정의</strong><p>업무 규칙과 범위, 수용 기준 정리</p></li><li><strong>문서 기반 맥락 제공</strong><p>설계·API 명세·이슈를 Obsidian으로 관리</p></li><li><strong>AI 활용 구현</strong><p>Claude Code 등 AI 개발 도구로 기능 구현 및 개선</p></li><li><strong>검토 및 테스트</strong><p>생성 코드, SQL, 권한 및 API 동작 검증</p></li><li><strong>결과 반영</strong><p>검증 결과와 변경 이력, 이슈 정리</p></li></ol>
      </section>
      <section id="profile" className="section"><SectionHeading title="경력 및 학력" /><div className="profile-grid"><div><h3 className="subheading">경력</h3><Timeline rows={career} /></div><div><h3 className="subheading">학력 및 자격</h3><Timeline rows={education} /></div></div></section>
      <section id="skills" className="section">
        <SectionHeading title="기술 역량 및 교육" /><h3 className="subheading">주요 실무 활용 기술</h3>
        <div className="skill-grid">{skills.map(([group, items]) => <div className="skill-group" key={group}><h4>{group}</h4><Tags items={items} /></div>)}</div>
        <h3 className="subheading spaced">추가 개발 경험</h3><div className="skill-grid">{aiSkills.map(([group, items]) => <div className="skill-group" key={group}><h4>{group}</h4><Tags items={items} /></div>)}</div>
        <h3 className="subheading spaced">주요 수료 교육</h3><Timeline rows={training} />
      </section>
    </main>}
    <footer className="footer"><div><h2>연락처</h2><a href={`mailto:${email}`}>{email}</a></div><p>© 2026 김진호</p></footer>
  </div>
}
export default App
