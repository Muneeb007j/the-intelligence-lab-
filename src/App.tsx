import { Suspense, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, BrainCircuit, Check, ChevronRight, Command, Cpu, Github, Linkedin, Mail, Menu, Orbit, Radio, ScanLine, ShieldCheck, Terminal, X, Zap } from 'lucide-react'
import Scene from './Scene'
import { projects, skills, type Project } from './data'

const nav = ['ABOUT', 'LABS', 'PROJECTS', 'JOURNEY', 'CONTACT']

function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [command, setCommand] = useState('')
  const [terminalOutput, setTerminalOutput] = useState<string[]>(['MUNEEB.OS // LAB TERMINAL', 'Type help to explore available commands.'])
  const [entered, setEntered] = useState(false)

  const runCommand = () => {
    const c = command.trim().toLowerCase()
    const responses: Record<string, string> = {
      help: 'Available: about · projects · skills · experience · contact · clear',
      about: 'Muneeb Ahmad — Computer Science graduate building AI-powered systems and software.',
      projects: '7 project files indexed. Navigate to PROJECT ARCHIVE to explore.',
      skills: 'AI / automation / Python / FastAPI / React / ML / Solidity / Web3',
      experience: 'Independent AI Automation Freelancer · TrueSofts Blockchain & AI Engineer Intern · Amal Academy Fellow',
      contact: 'GitHub: github.com/Muneeb007j · LinkedIn: muneeb-ahmad-7164592b4',
      clear: ''
    }
    if (c === 'clear') setTerminalOutput(['MUNEEB.OS // SESSION CLEARED'])
    else setTerminalOutput(prev => [...prev, `> ${command}`, responses[c] || 'Command not recognized. Type help for available commands.'])
    setCommand('')
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
    setEntered(true)
  }

  const email = 'muneebahmaf786@gmail.com'

  const featured = useMemo(() => projects.slice(0, 4), [])

  return (
    <main>
      <div className="ambient-grid" />
      <header className="topbar">
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <span className="brand-mark"><Orbit size={18} /></span>
          <span>THE INTELLIGENCE LAB<span className="brand-sub">MUNEEB AHMAD / PERSONAL SYSTEM</span></span>
        </button>
        <nav className="desktop-nav">
          {nav.map(n => <button key={n} onClick={() => scrollTo(n.toLowerCase())}>{n}</button>)}
        </nav>
        <div className="top-actions">
          <button className="terminal-trigger" onClick={() => setTerminalOpen(true)}><Terminal size={15} /> <span>TERMINAL</span></button>
          <button className="menu-trigger" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          {nav.map(n => <button key={n} onClick={() => scrollTo(n.toLowerCase())}>{n}<ArrowUpRight size={15}/></button>)}
          <button onClick={() => setTerminalOpen(true)}>OPEN TERMINAL<Terminal size={15}/></button>
        </motion.div>}
      </AnimatePresence>

      <section className="hero" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot" /> INDEPENDENT BUILDER / LAHORE, PK <span className="eyebrow-line" /></div>
            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <p className="hero-kicker">A SPACE FOR THINKING, BUILDING & EXPERIMENTING</p>
              <h1>THE<br/><span>INTELLIGENCE</span><br/>LAB<span className="hero-period">.</span></h1>
              <p className="hero-intro">I'm <strong>Muneeb Ahmad</strong> — a Computer Science graduate exploring the intersection of artificial intelligence, automation, and software engineering.</p>
              <div className="hero-buttons">
                <button className="primary-btn" onClick={() => scrollTo('projects')}>EXPLORE THE LAB <ArrowUpRight size={16}/></button>
                <button className="text-btn" onClick={() => scrollTo('about')}>GET TO KNOW ME <ArrowDown size={15}/></button>
              </div>
            </motion.div>
            <div className="hero-meta">
              <div><span className="meta-label">CURRENT FOCUS</span><strong>AI AGENTS / AUTOMATION</strong></div>
              <div><span className="meta-label">EDUCATION</span><strong>BS COMPUTER SCIENCE · 2025</strong></div>
              <div><span className="meta-label">STATUS</span><strong><i className="status-dot"/> OPEN TO OPPORTUNITIES</strong></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-label label-top"><span>FIG. 001</span> / INTELLIGENCE CORE</div>
            <Suspense fallback={<div className="scene-fallback">INITIALIZING 3D CORE...</div>}><Scene /></Suspense>
            <div className="core-readout"><span>CORE STATUS</span><strong>ONLINE</strong><span>NEURAL ACTIVITY <b>STABLE</b></span></div>
            <div className="visual-coordinates">31°32' N<br/>74°21' E</div>
            <div className="visual-label label-bottom">INTERACTIVE SYSTEM / BUILD 2026.12</div>
            <div className="orbit-caption"><span className="orbit-line"/> IDEAS IN MOTION</div>
          </div>
        </div>
        <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><div/></div>
      </section>

      <section className="ticker" aria-label="Areas of focus"><div className="ticker-track">{Array.from({length: 2}).map((_, i) => <span key={i}>ARTIFICIAL INTELLIGENCE <b>✳</b> AUTOMATION <b>✳</b> AGENTIC SYSTEMS <b>✳</b> SOFTWARE ENGINEERING <b>✳</b> MACHINE LEARNING <b>✳</b> WEB3 <b>✳</b></span>)}</div></section>

      <section className="section about-section" id="about">
        <SectionHead index="01" eyebrow="THE HUMAN BEHIND THE SYSTEM" title="Curiosity is the" accent="starting point." />
        <div className="about-grid">
          <div className="about-statement"><span className="quote-mark">“</span><p>I like understanding how things work — then finding ways to make them work better.</p></div>
          <div className="about-body">
            <p>I'm a Computer Science graduate from UMT, Lahore, with a growing focus on building intelligent systems that solve practical problems. My work spans conversational AI, backend integrations, machine learning, and decentralized applications.</p>
            <p>From connecting an AI model to a live phone call to exploring computer vision for Urdu Sign Language, I enjoy taking an idea beyond the whiteboard and turning it into something people can interact with.</p>
            <div className="about-facts">
              <div><span>01 / MINDSET</span><strong>Curious by default</strong></div>
              <div><span>02 / APPROACH</span><strong>Build, test, improve</strong></div>
              <div><span>03 / DIRECTION</span><strong>Useful technology</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="lab-section" id="labs">
        <div className="section lab-heading"><SectionHead index="02" eyebrow="RESEARCH DIVISIONS" title="Inside the" accent="lab." /></div>
        <div className="division-grid">
          <Division icon={<BrainCircuit/>} number="DIV. 01" title="Conversational Intelligence" description="Voice agents, LLM integrations, messaging systems, and context-aware interactions." tags="OPENAI / TWILIO / WEBHOOKS" color="blue"/>
          <Division icon={<Cpu/>} number="DIV. 02" title="Applied Machine Learning" description="Computer vision, model evaluation, data pipelines, and applied ML experiments." tags="PYTHON / CV / DEEP LEARNING" color="violet"/>
          <Division icon={<ShieldCheck/>} number="DIV. 03" title="Software & Systems" description="Backend services, APIs, integrations, and full-stack application engineering." tags="FASTAPI / REACT / SQL" color="green"/>
          <Division icon={<Orbit/>} number="DIV. 04" title="Decentralized Systems" description="Smart contracts, wallet integration, decentralized storage, and Web3 applications." tags="SOLIDITY / HARDHAT / IPFS" color="orange"/>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <SectionHead index="03" eyebrow="SELECTED BUILDS & EXPERIMENTS" title="Project" accent="archive." />
        <div className="project-intro"><p>A collection of systems I've built, explored, and engineered. Select an experiment to inspect its architecture and technical decisions.</p><span>07 FILES / INDEXED</span></div>
        <div className="project-list">
          {projects.map(p => <button className="project-row" key={p.id} onClick={() => setActiveProject(p)}>
            <span className="project-number">{p.number}</span>
            <span className="project-main"><span className="project-category">{p.category}</span><strong>{p.title}</strong><span className="project-summary">{p.summary}</span></span>
            <span className="project-stack">{p.stack.slice(0, 3).map(s => <i key={s}>{s}</i>)}</span>
            <span className="project-open"><ArrowUpRight size={19}/></span>
          </button>)}
        </div>
      </section>

      <section className="system-band">
        <div className="system-band-inner">
          <div className="system-orb"><AudioLines size={38}/><span/></div>
          <div><span className="eyebrow">SYSTEM NOTE / 004</span><h2>Technology is most interesting when it becomes useful.</h2><p>My goal is to keep learning, keep building, and turn complex ideas into practical experiences.</p></div>
          <button className="outline-btn" onClick={() => scrollTo('contact')}>START A CONVERSATION <ArrowUpRight size={16}/></button>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <SectionHead index="04" eyebrow="TECHNICAL CAPABILITIES" title="The tools behind" accent="the work." />
        <div className="skills-layout">
          <div className="skills-lead"><div className="skills-icon"><ScanLine size={26}/></div><h3>A growing<br/>technical toolkit.</h3><p>Technologies and methods I've worked with across projects, internships, and independent builds.</p><span className="mono-note">CAPABILITIES / INDEX 001–005</span></div>
          <div className="skill-groups">{skills.map((group, i) => <div className="skill-group" key={group.name}><div className="skill-group-title"><span>0{i+1}</span>{group.name}</div><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
        </div>
      </section>

      <section className="section journey-section" id="journey">
        <SectionHead index="05" eyebrow="PATH / DEVELOPMENT / EXPERIENCE" title="A work in" accent="progress." />
        <div className="timeline">
          <TimelineItem date="JAN 2026 — PRESENT" title="AI Automation Freelancer" org="Independent Practice · Lahore, Pakistan" desc="Building voice and messaging agents for small businesses, including AI-powered call handling and WhatsApp customer support automation." tag="AI AUTOMATION"/>
          <TimelineItem date="NOV 2025 — JAN 2026" title="Blockchain and AI Engineer Intern" org="TrueSofts" desc="Developed and tested Solidity smart contracts, supported blockchain application deployment and maintenance, and collaborated on engineering workflows." tag="ENGINEERING INTERNSHIP"/>
          <TimelineItem date="SEP 2026 — NOV 2026" title="Career-Prep Fellow" org="Amal Academy · Fall 2026" desc="Completed a career-readiness fellowship focused on communication, leadership, teamwork, conflict resolution, networking, and professional development." tag="FELLOWSHIP"/>
          <TimelineItem date="2021 — 2025" title="BS Computer Science" org="University of Management and Technology · Lahore" desc="Built a foundation in computer science and developed projects spanning AI, machine learning, software engineering, and blockchain." tag="EDUCATION"/>
          <TimelineItem date="2019 — 2021" title="Intermediate in Computer Science" org="Punjab Group of Colleges · Pattoki" desc="Completed I.C.S, building an early foundation in computing and technical problem-solving." tag="EDUCATION"/>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-shell">
          <div className="contact-orbit"><div className="contact-orbit-core"><Radio size={32}/></div><span className="contact-orbit-ring ring-one"/><span className="contact-orbit-ring ring-two"/></div>
          <div className="contact-content"><span className="eyebrow"><i className="status-dot"/> COMMUNICATION PORTAL / OPEN</span><h2>Have an idea?<br/><em>Let's build</em> something.</h2><p>I'm interested in meaningful engineering challenges, AI-focused opportunities, and conversations about building useful technology.</p>
            <div className="contact-actions"><a href={`mailto:${email}`}><Mail size={17}/> EMAIL <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/muneeb-ahmad-7164592b4/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN <ArrowUpRight size={14}/></a><a href="https://github.com/Muneeb007j" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB <ArrowUpRight size={14}/></a></div>
          </div>
        </div>
      </section>

      <footer className="footer"><div className="footer-brand"><Orbit size={17}/> THE INTELLIGENCE LAB</div><span>DESIGNED & ENGINEERED BY MUNEEB AHMAD</span><span>© 2026 / ALL SYSTEMS NOMINAL</span><button onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>BACK TO TOP ↑</button></footer>

      <AnimatePresence>
        {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
        {terminalOpen && <motion.div className="modal-backdrop terminal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setTerminalOpen(false)}>
          <motion.div className="terminal-window" initial={{opacity:0,y:18,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:18}} onClick={e => e.stopPropagation()}>
            <div className="terminal-bar"><div><i/><i/><i/></div><span>MUNEEB.OS — COMMAND LINE</span><button onClick={() => setTerminalOpen(false)}><X size={17}/></button></div>
            <div className="terminal-body">{terminalOutput.map((line,i)=><p key={i} className={line.startsWith('>')?'terminal-command':''}>{line}</p>)}
              <form onSubmit={e => {e.preventDefault();runCommand()}} className="terminal-input"><span>visitor@intelligence-lab:~$</span><input value={command} onChange={e=>setCommand(e.target.value)} autoFocus aria-label="Terminal command"/><button type="submit"><ChevronRight size={17}/></button></form>
            </div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </main>
  )
}

function SectionHead({index, eyebrow, title, accent}:{index:string;eyebrow:string;title:string;accent:string}) {
  return <div className="section-head"><div className="section-index">{index} <span>—</span></div><div><span className="eyebrow">{eyebrow}</span><h2>{title}<br/><em>{accent}</em></h2></div></div>
}
function Division({icon,number,title,description,tags,color}:{icon:React.ReactNode;number:string;title:string;description:string;tags:string;color:string}) {
  return <div className={`division-card ${color}`}><div className="division-top"><span>{number}</span><span className="division-icon">{icon}</span></div><h3>{title}</h3><p>{description}</p><div className="division-tags">{tags}</div><div className="division-corner"><ArrowUpRight size={17}/></div></div>
}
function TimelineItem({date,title,org,desc,tag}:{date:string;title:string;org:string;desc:string;tag:string}) {
  return <div className="timeline-item"><div className="timeline-marker"><span/></div><div className="timeline-date">{date}</div><div className="timeline-content"><span className="timeline-tag">{tag}</span><h3>{title}</h3><h4>{org}</h4><p>{desc}</p></div></div>
}
function ProjectModal({project,onClose}:{project:Project;onClose:()=>void}) {
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
    <motion.div className="project-modal" initial={{opacity:0,y:24,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20}} onClick={e=>e.stopPropagation()}>
      <div className="modal-top"><span>PROJECT FILE / {project.number}</span><button onClick={onClose} aria-label="Close project"><X/></button></div>
      <div className="modal-visual" style={{'--project-accent':project.accent} as React.CSSProperties}><div className="modal-visual-grid"/><div className="modal-symbol"><Zap size={46}/></div><span>{project.concept}</span><small>{project.status}</small></div>
      <span className="eyebrow">{project.category}</span><h2>{project.title}</h2><p className="modal-summary">{project.summary}</p>
      <div className="modal-details">{project.details.map((d,i)=><div key={i}><Check size={16}/><span>{d}</span></div>)}</div>
      <div className="modal-stack-label">TECH STACK</div><div className="skill-tags modal-tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
      <div className="project-links">{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">LIVE DEMO <ArrowUpRight size={15}/></a>}{project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={15}/> SOURCE CODE <ArrowUpRight size={15}/></a>}</div>
      <div className="modal-bottom"><span>THE INTELLIGENCE LAB / PROJECT ARCHIVE</span><button onClick={onClose}>CLOSE FILE <X size={14}/></button></div>
    </motion.div>
  </motion.div>
}
export default App
