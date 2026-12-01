import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { projectOverview } from '../data/content'

type Sector = {
  id: string
  title: string
  label: string
  description: string
  image: string
  photos?: { src: string; alt: string; caption: string }[]
  imageVariants?: string[]
}
type ContentCard = { title: string; text: string }
type PathwayProfile = {
  duration: string
  audience: ContentCard[]
  methodFit: string
  objectives: ContentCard[]
  evaluation: ContentCard[]
  challenges: ContentCard[]
}
type SectorProfiles = Record<string, PathwayProfile>
type NeedsFlow = {
  hazard: string
  exposure: string
  risk: string
  knowledge: string
  training: string
  evaluation: string
}
type NeedsDetails = Record<string, { title: string; sections: (NeedsFlow & { title: string })[] }>
const needsFlowLabels = [
  { label: 'Hazard', key: 'hazard' },
  { label: 'Exposure', key: 'exposure' },
  { label: 'Risk', key: 'risk' },
  { label: 'Required knowledge / skill', key: 'knowledge' },
  { label: 'Training', key: 'training' },
  { label: 'Evaluation / consequence', key: 'evaluation' }
] as const

function PageIntro({ label, title, lead }: { label: string; title: string; lead: string }) {
  return <><p className="eyebrow">{label}</p><h1>{title}</h1><p className="lead">{lead}</p></>
}
function sectorImage(industry: Sector, photoIndex: number) {
  if (industry.imageVariants?.length) return industry.imageVariants[photoIndex % industry.imageVariants.length]
  if (industry.photos?.length) return industry.photos[photoIndex % industry.photos.length].src
  return industry.image
}
export function SectorPhotoStrip({ industries, photoIndex = 0 }: { industries: Sector[]; photoIndex?: number }) {
  if (!industries.length) return null
  return <div className="sector-photo-strip" role="group" aria-label="Workplaces represented in FireReady">
    {industries.map(industry => <figure key={industry.id}><img src={sectorImage(industry, photoIndex)} alt=""/><figcaption>{industry.title}</figcaption></figure>)}
  </div>
}
export function HomeWelcome() {
  return <section className="home-welcome">
    <div><p className="eyebrow">For employers and safety officers</p><h2>Choose your workplace and open Training Module to begin.</h2><p>Try answering each scenario before reading the suggested response.</p><div className="actions"><Link className="button" to="/needs-analysis">Explore the needs analysis <ArrowRight size={15}/></Link><Link className="button ghost" to="/learn">Explore training modules <ArrowRight size={15}/></Link></div></div>
    <div className="home-team"><p className="eyebrow">Project team</p><p><strong>{projectOverview.team.join(', ')}</strong></p><p>{projectOverview.affiliation}</p><p>{projectOverview.projectDate}</p></div>
  </section>
}

export function IntroductionPage({
  cycle,
  programPlanning,
  industries
}: {
  cycle: readonly (readonly [string, string, string])[]
  programPlanning: {
    purpose: string
    planning: string
    employerUse: string
  }
  industries: Sector[]
}) {
  return <section className="section page"><div className="container">
    <PageIntro label="Program overview" title="Introduction" lead="FireReady Workplace combines workplace fire-safety awareness with practical situations, short lessons, discussion and knowledge checks."/>
    <SectorPhotoStrip industries={industries} photoIndex={4}/>
    <div className="program-summary-grid">
      <article><h2>Program purpose</h2><p>{programPlanning.purpose}</p></article>
      <article><h2>Planning and project work</h2><p>{programPlanning.planning}</p><p className="source-note">The existing project describes these planning steps; it does not include a separate project-management definition or identify named project-management roles.</p></article>
      <article><h2>Employer use</h2><p>{programPlanning.employerUse}</p></article>
    </div>
    <section className="assignment-section">
      <p className="eyebrow">Experiential learning</p><h2>Kolb's learning cycle</h2>
      <p>The existing program presents this four-stage cycle. A separate definition of experiential learning and a full Kolb citation are not included in the current website content.</p>
      <div className="cycle">{cycle.map(step => <article key={step[0]}><span>{step[0]}</span><h3>{step[1]}</h3><p>{step[2]}</p></article>)}</div>
    </section>
    <p className="source-note">The existing program's audience information is consolidated in <Link className="text" to="/audiences">Target Audience</Link>.</p>
  </div></section>
}

export function NeedsAnalysisPage({ industries, details }: { industries: Sector[]; details: NeedsDetails }) {
  return <section className="section page"><div className="container">
    <PageIntro label="Across five sectors" title="Needs Analysis" lead="Each pathway follows hazard, exposure, risk, required knowledge, training and evaluation. These are potential learning needs—not worker deficiencies or findings from a completed site audit."/>
    <div className="sector-analysis-list">{industries.map(industry => {
      const detail = details[industry.id]
      return <section className="sector-analysis" key={industry.id}>
        <div className="sector-page-header"><img src={sectorImage(industry, 0)} alt={`${industry.title} workplace`}/><div><p className="eyebrow">{industry.label}</p><h2>{industry.title}</h2><h3>{detail.title}</h3></div></div>
        <div className="source-detail-grid">{detail.sections.map(section => <article key={section.title}><h4>{section.title}</h4><dl className="needs-flow">{needsFlowLabels.map((step, index) => <div key={step.key}><dt><span>{String(index + 1).padStart(2, '0')}</span>{step.label}</dt><dd>{section[step.key]}</dd></div>)}</dl></article>)}</div>
      </section>
    })}</div>
    <p className="source-note"><strong>Citation review:</strong> The existing project does not map every needs-analysis statement to a source. The Forestry text on this page was supplied without citations, so none have been added to it. Links on <Link className="text" to="/resources">Resources</Link> are retained but are not verified as support for each individual claim. Match statements to the group’s original research before submission.</p>
  </div></section>
}

export function AudiencesPage({ industries, profiles }: { industries: Sector[]; profiles: SectorProfiles }) {
  return <section className="section page"><div className="container">
    <PageIntro label="Learners across five sectors" title="Target Audience" lead="Audience descriptions from the five existing industry pathways are collected in one place."/>
    <div className="sector-audience-list">{industries.map(industry => <section className="sector-audience" key={industry.id}>
      <div className="sector-page-header"><img src={sectorImage(industry, 1)} alt={`${industry.title} workplace`}/><div><p className="eyebrow">{industry.label}</p><h2>{industry.title}</h2></div></div>
      <div className="course-card-grid">{profiles[industry.id].audience.map(card => <article key={card.title}><h3>{card.title}</h3><p>{card.text}</p></article>)}</div>
    </section>)}</div>
    <p className="source-note">The existing content names roles and audience learning needs, but does not provide persona pain points, workforce-size figures or an audience-validation study. These details remain for the group to develop if required.</p>
  </div></section>
}

export function MethodsPage({
  industries,
  profiles,
  methods
}: {
  industries: Sector[]
  profiles: SectorProfiles
  methods: readonly (readonly [string, string, string, string])[]
}) {
  return <section className="section page"><div className="container">
    <PageIntro label="Delivery approaches" title="Training Methods" lead="The existing project compares the delivery methods below and describes how they fit each sector."/>
    <div className="method-table method-table-scroll"><div className="method-row method-head"><b>Existing method</b><b>Description</b><b>Benefits</b><b>Limitations</b></div>
      {methods.map(row => <div className="method-row" key={row[0]}>{row.map((cell, index) => index === 0 ? <b key={cell}>{cell}</b> : <span key={cell}>{cell}</span>)}</div>)}
    </div>
    <div className="sector-fit-list">{industries.map(industry => <article className="sector-fit" key={industry.id}>
      <div className="sector-page-header"><img src={sectorImage(industry, 2)} alt={`${industry.title} workplace`}/><div><p className="eyebrow">{industry.label}</p><h2>{industry.title}</h2><p>{profiles[industry.id].methodFit}</p></div></div>
    </article>)}</div>
  </div></section>
}

export function LearningDesignPage({
  industries,
  profiles,
  designPrinciples
}: {
  industries: Sector[]
  profiles: SectorProfiles
  designPrinciples: readonly (readonly [string, string])[]
}) {
  const objectiveGroups = new Map<string, { title: string; text: string; sectors: string[] }>()
  for (const industry of industries) {
    for (const objective of profiles[industry.id].objectives) {
      const key = `${objective.title}\n${objective.text}`
      const existing = objectiveGroups.get(key)
      if (existing) existing.sectors.push(industry.title)
      else objectiveGroups.set(key, { ...objective, sectors: [industry.title] })
    }
  }
  return <section className="section page"><div className="container">
    <PageIntro label="Existing objectives" title="Objectives and Design" lead="This section gathers the objectives and design decisions already present in the five pathway profiles. Existing targets are retained as targets, not presented as achieved results."/>
    <SectorPhotoStrip industries={industries} photoIndex={5}/>
    <div className="objective-list">{Array.from(objectiveGroups.values()).map((objective, index) => <article className="objective-card" key={`${objective.title}-${index}`}>
      <p className="eyebrow">{objective.sectors.join(' · ')}</p><h2>{objective.title}</h2><p>{objective.text}</p>
    </article>)}</div>
    <section className="assignment-section">
      <p className="eyebrow">Existing design principles</p><h2>Design choices used across the site.</h2>
      <div className="course-card-grid">{designPrinciples.map(principle => <article key={principle[0]}><h3>{principle[0]}</h3><p>{principle[1]}</p></article>)}</div>
    </section>
    <p className="source-note">The project contains measurable objectives and program targets, but does not provide a complete SMART breakdown for every pathway. No missing criteria have been filled in here.</p>
  </div></section>
}

export function TrainingHub({ industries, profiles, ruralModules }: {
  industries: Sector[]
  profiles: SectorProfiles
  ruralModules: readonly ContentCard[]
}) {
  return <section className="section page"><div className="container">
    <PageIntro label="Courses by industry" title="Training Module" lead="One training hub with the existing courses, lessons, quizzes, videos and activities organized by industry."/>
    <div className="industry-grid">{industries.map(industry => <Link className="industry-card" to={`/learn/${industry.id}`} key={industry.id}>
      <img src={sectorImage(industry, 1)} alt=""/><div className="industry-card-copy"><small>{industry.label}</small><h2>{industry.title}</h2><p>{profiles[industry.id].duration}</p><strong>Open course <ArrowRight size={14}/></strong></div>
    </Link>)}</div>
    <section className="rural-program-overview">
      <p className="eyebrow">Existing rural wildfire program sequence</p><h2>Four blended-program modules.</h2>
      <div className="course-card-grid">{ruralModules.map(module => <article key={module.title}><h3>{module.title}</h3><p>{module.text}</p></article>)}</div>
      <p className="program-duration-note">The existing program describes an 8-hour blended delivery and a retention assessment 5–7 days later. These are program specifications, not measured outcomes.</p>
    </section>
    <p className="source-note">Each course page preserves its existing sector lessons, pathway-specific modules, quizzes, scenario practice and media. The High-Rise course has four lessons; the other pathways use their existing module sequences.</p>
  </div></section>
}

export function EvaluationDetails({ industries, profiles }: { industries: Sector[]; profiles: SectorProfiles }) {
  return <section className="assignment-section">
    <p className="eyebrow">Existing pathway evaluation content</p><h2>Evaluation methods and targets by sector.</h2>
    <div className="sector-evaluation-list">{industries.map(industry => <article className="sector-evaluation" key={industry.id}>
      <div className="sector-page-header"><img src={sectorImage(industry, 3)} alt={`${industry.title} workplace`}/><div><p className="eyebrow">{industry.label}</p><h3>{industry.title}</h3></div></div>
      <div className="course-card-grid">{profiles[industry.id].evaluation.map(item => <article key={item.title}><h4>{item.title}</h4><p>{item.text}</p></article>)}</div>
    </article>)}</div>
  </section>
}

export function ChallengesPage({ industries, profiles }: { industries: Sector[]; profiles: SectorProfiles }) {
  const [budget, setBudget] = useState([3000, 2500, 1500])
  const labels = ['Website development', 'Training materials', 'Delivery support']
  const total = budget.reduce((sum, amount) => sum + amount, 0)
  const groupedChallenges = new Map<string, { title: string; text: string; sectors: string[] }>()
  for (const industry of industries) {
    for (const challenge of profiles[industry.id].challenges) {
      const key = `${challenge.title}\n${challenge.text}`
      const existing = groupedChallenges.get(key)
      if (existing) existing.sectors.push(industry.title)
      else groupedChallenges.set(key, { ...challenge, sectors: [industry.title] })
    }
  }
  return <section className="section page"><div className="container">
    <PageIntro label="Implementation planning" title="Challenges and Solutions" lead="Existing implementation challenges, resource requirements and budget information are consolidated here."/>
    <SectorPhotoStrip industries={industries} photoIndex={6}/>
    <div className="challenge-grid">{Array.from(groupedChallenges.values()).map((challenge, index) => <article key={`${challenge.title}-${index}`}>
      <p className="eyebrow">{challenge.sectors.join(' · ')}</p><h2>{challenge.title}</h2><p>{challenge.text}</p>
    </article>)}</div>
    <section className="assignment-section">
      <p className="eyebrow">Resources required</p><h2>Delivery support</h2>
      <div className="two"><article className="panel"><ul className="check-list">
        {['Computers, tablets or personal devices', 'Internet access or low-bandwidth and downloadable alternatives', 'Current site plans, emergency procedures and training materials', 'Qualified practical-demonstration support and approved PPE', 'Wildfire and air-quality information, communication cards and evacuation maps', 'Supervision, JHSC/employer support and completion records'].map(item => <li key={item}><Check size={16}/>{item}</li>)}
      </ul></article><article className="panel"><p className="eyebrow">Practical evidence</p><h3>Observation and sign-off</h3><ul className="check-list">
        {['Pre-training knowledge checks', 'Lesson quizzes and final assessment with explanations', 'Day 5–7 rural retention assessment', 'Practical field-drill and evacuation observations', 'Supervisor sign-offs and completion records'].map(item => <li key={item}><Check size={16}/>{item}</li>)}
      </ul><p>Attendance is not proof of learning. Keep practical observations distinct from quiz scores.</p></article></div>
    </section>
    <section className="budget-card"><p className="eyebrow">Existing proposed rural pilot budget · illustrative</p><h2>$7,000 rural pilot framework</h2>
      {budget.map((value, index) => <label key={labels[index]}><span>{labels[index]}</span><input aria-label={labels[index]} type="number" value={value} onChange={event => setBudget(current => current.map((amount, item) => item === index ? Number(event.target.value) : amount))}/></label>)}
      <strong>Adjusted total ${total.toLocaleString()}</strong>
    </section>
    <p className="source-note">The existing project includes this proposed rural pilot framework. It does not provide a budget for each of the five sectors; no additional costs are estimated here.</p>
  </div></section>
}
