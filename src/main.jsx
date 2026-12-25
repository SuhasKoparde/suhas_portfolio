import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Shield, Terminal,
  Network, BookOpen, Code2, ExternalLink, Menu, X, Download, ChevronRight,
  LockKeyhole, FileSearch, Cpu, Radio, CheckCircle2, BriefcaseBusiness, Wrench, ShieldCheck
} from "lucide-react";
import "./style.css";

const PROFILE = {
  name: "Suhas Koparde",
  role: "Cybersecurity | Application Security | AI Security",
  location: "Bengaluru, India",
  github: "https://github.com/SuhasKoparde",
  linkedin: "https://www.linkedin.com/in/suhas-koparde-434071294/",
  medium: "https://medium.com/@suhaskoparde093",
  email: "suhaskoparde093@gmail.com",
  resume: "/resume.pdf"
};

const projects = [
  {
    name: "AI-Fuzzer",
    tag: "AI application security",
    description: "An intelligent testing project exploring security weaknesses in AI-powered web applications, including prompt injection, jailbreak attempts, context poisoning and unsafe tool behaviour.",
    stack: ["React", "TypeScript", "FastAPI", "LLM Security"],
    url: "https://github.com/SuhasKoparde/AI-fuzzer"
  },
  {
    name: "Cyberrange",
    tag: "Hands-on security lab",
    description: "A practical cybersecurity lab environment built around vulnerable training targets and supporting application components.",
    stack: ["Kali Linux", "DVWA", "Metasploitable", "Flask", "SQLite"],
    url: "https://github.com/SuhasKoparde/Cyberrange"
  },
  {
    name: "SENTRA",
    tag: "Secure communication",
    description: "A collaborative secure-communication project. The contribution and implementation details should be expanded with the exact work you personally completed.",
    stack: ["AES-256-GCM", "X25519", "HKDF-SHA256", "Ed25519"],
    url: "https://github.com/Krish-legend13/SENTRA"
  }
];

const packetSamples = [
  { no: "0001", time: "0.000000", src: "192.168.1.12", dst: "192.168.1.1", proto: "DNS", len: 74, info: "Standard query A example.com", detail: "DNS query asking the configured resolver for the IPv4 address of example.com. Review the query name, record type, resolver address and response." },
  { no: "0002", time: "0.018421", src: "192.168.1.1", dst: "192.168.1.12", proto: "DNS", len: 90, info: "Standard query response A 93.184.216.34", detail: "DNS response containing an A record. In a real capture, compare the transaction ID and query/response pair, then inspect TTL and answer records." },
  { no: "0003", time: "0.052119", src: "192.168.1.12", dst: "142.250.72.14", proto: "TCP", len: 66, info: "52814 → 443 [SYN]", detail: "TCP SYN: the client is attempting to begin a TCP connection. The destination port 443 commonly indicates HTTPS. A SYN alone does not prove the TLS handshake succeeded." },
  { no: "0004", time: "0.053004", src: "142.250.72.14", dst: "192.168.1.12", proto: "TCP", len: 66, info: "443 → 52814 [SYN, ACK]", detail: "SYN-ACK: the server acknowledges the client's SYN and proposes its own initial sequence number. The client should normally respond with ACK." },
  { no: "0005", time: "0.074332", src: "192.168.1.12", dst: "142.250.72.14", proto: "TLS", len: 517, info: "Client Hello", detail: "TLS ClientHello begins negotiation. Inspect supported TLS versions, cipher suites and SNI where visible. Modern encrypted client hello may limit hostname visibility." }
];

function App() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedPacket, setSelectedPacket] = useState(0);
  const [filter, setFilter] = useState("all");
  const [command, setCommand] = useState("");
  const [terminalLines, setTerminalLines] = useState([
    "Suhas portfolio shell — safe, simulated commands only.",
    "Type `help` to see available commands."
  ]);
  const [secret, setSecret] = useState("hello from suhas");
  const [encoded, setEncoded] = useState("");
  const [decoded, setDecoded] = useState("");

  const nav = [
    ["home", "Home"], ["about", "About"], ["skills", "Skills"], ["experience", "Experience"],
    ["projects", "Projects"], ["learning", "Learning"], ["writing", "Publications"], ["contact", "Contact"]
  ];

  const filteredPackets = useMemo(() => packetSamples
    .map((p, i) => ({...p, index: i}))
    .filter(p => filter === "all" || p.proto.toLowerCase() === filter), [filter]);

  const go = (id) => {
    setActive(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const runCommand = (e) => {
    e.preventDefault();
    const raw = command.trim();
    if (!raw) return;
    const first = raw.split(/\s+/)[0].toLowerCase();
    const responses = {
      help: "Commands: help, whoami, about, skills, experience, projects, publications, github, linkedin, clear. Commands are simulated; no network requests are made.",
      whoami: "suhas — cybersecurity student and aspiring security professional.",
      about: "Exploring VAPT, network analysis, SOC workflows, application security and AI security.",
      skills: "Security: VAPT, web/API security, OWASP Top 10, reconnaissance, SOC fundamentals, incident response basics, LLM security. Tools: Burp Suite, Nmap, Nikto, Gobuster, Metasploit, Splunk, Wireshark, Kali Linux. Development: Python, TypeScript, FastAPI, React, Node.js, Express, MongoDB.",
      experience: "Supraja Technologies | Cybersecurity Intern — VAPT Essentials and SOC L1 internship experience | Jul–Oct 2026. Also building practical experience through TryHackMe labs and hands-on security projects.",
      projects: "AI-Fuzzer | Cyberrange | SENTRA. Use the Projects section to open their repositories.",
      publications: "Medium articles will appear here after you add your Medium profile/feed URL.",
      github: PROFILE.github,
      linkedin: PROFILE.linkedin,
      clear: "__CLEAR__"
    };
    const result = responses[first] || `Command not found: ${first}. Type help for available commands.`;
    setTerminalLines(prev => first === "clear" ? [] : [...prev, `visitor@portfolio:~$ ${raw}`, result]);
    setCommand("");
  };

  const encodeMessage = () => {
    // Demonstration only: encode text as a Base64 string, not into image pixels.
    const value = btoa(unescape(encodeURIComponent(secret)));
    setEncoded(value);
    setDecoded("");
  };
  const decodeMessage = () => {
    try { setDecoded(decodeURIComponent(escape(atob(encoded)))); }
    catch { setDecoded("Unable to decode. Check that the Base64 text is valid."); }
  };

  return <div className="app">
    <header className="topbar">
      <nav className={mobileOpen ? "nav open" : "nav"}>
        {nav.map(([id, label]) => <button key={id} className={active === id ? "nav-link active" : "nav-link"} onClick={() => go(id)}>{label}</button>)}
      </nav>
      <a className="top-cta" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
      <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section id="terminal" className="terminal-entry section-wrap">
        <div className="terminal-entry-copy">
          <div className="section-kicker">START HERE / INTERACTIVE PORTFOLIO</div>
          <h1>Curious? <span className="gradient-text">Explore.</span></h1>
          <p>Start with a command. Discover my work, skills, projects and learning journey.</p>
        </div>
        <div className="terminal-publications panel">
          <div className="terminal-head"><div className="window-dots"><i></i><i></i><i></i></div><span>suhas@writing-lab:~</span><span className="terminal-status">READ-ONLY DEMO</span></div>
          <div className="terminal-output">{terminalLines.map((line,i)=><div className={line.startsWith("visitor@")?"cmd-line":line.startsWith("Suhas")?"terminal-muted":"output-line"} key={i}>{line}</div>)}</div>
          <form className="terminal-input" onSubmit={runCommand}><span>visitor@portfolio:~$</span><input value={command} onChange={e=>setCommand(e.target.value)} placeholder="type a command..." aria-label="Terminal command"/><button aria-label="Run command"><ChevronRight size={18}/></button></form>
        </div>
      </section>
      <section id="home" className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"></span> CYBERSECURITY PORTFOLIO <span className="eyebrow-line"></span> {PROFILE.location}</div>
          <h1>Curious about<br/><span className="gradient-text">how systems</span><br/>can be made safer.</h1>
          <p className="hero-lead">Hi, I'm <strong>Suhas Koparde</strong> — a Computer Science Engineering student specialising in Cybersecurity, exploring offensive security, network analysis, application security and AI security.</p>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => go("about")}>Explore my profile <ArrowDown size={16}/></button>
            <button className="btn secondary" onClick={() => go("skills")}>Enter skills lab <Terminal size={16}/></button>
          </div>
          <div className="social-row">
            <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
            <a href={PROFILE.medium} target="_blank" rel="noreferrer"><BookOpen size={16}/> Medium</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow"></div>
          <div className="terminal-card">
            <div className="terminal-head"><div className="window-dots"><i></i><i></i><i></i></div><span>profile.sh</span><span className="terminal-status">● ONLINE</span></div>
            <div className="terminal-body">
              <div className="terminal-muted">/* A little about me */</div>
              <p><span className="syntax-purple">const</span> <span className="syntax-blue">profile</span> = {"{"}</p>
              <p className="indent"><span className="syntax-green">name</span>: <span className="syntax-yellow">"Suhas Koparde"</span>,</p>
              <p className="indent"><span className="syntax-green">focus</span>: [</p>
              <p className="indent2"><span className="syntax-yellow">"Cybersecurity"</span>,</p>
              <p className="indent2"><span className="syntax-yellow">"AI Security"</span>,</p>
              <p className="indent2"><span className="syntax-yellow">"Application Security"</span></p>
              <p className="indent">],</p>
              <p className="indent"><span className="syntax-green">mindset</span>: <span className="syntax-yellow">"Learn. Test. Secure."</span></p>
              <p>{"};"}</p>
              <div className="terminal-bottom"><span>~/suhas-portfolio</span><span>UTF-8&nbsp;&nbsp; LF</span></div>
            </div>
          </div>
          <div className="floating-chip chip-one"><Network size={15}/> Packet analysis</div>
          <div className="floating-chip chip-two"><LockKeyhole size={15}/> AI security</div>
          <div className="hero-index">01 <span>/</span> 07</div>
        </div>
      </section>

      <section id="about" className="section-wrap section-block">
        <div className="section-kicker">01 / THE PERSON BEHIND THE TERMINAL</div>
        <div className="section-heading"><h2>Get to know <span className="gradient-text">me.</span></h2><p>A quick introduction, without making you read an entire autobiography.</p></div>
        <div className="about-grid">
          <div className="about-main panel">
            <div className="panel-icon"><Shield size={20}/></div>
            <h3>Who am I?</h3>
            <p>I'm a final-year Computer Science Engineering student in the Cybersecurity specialisation at Sambhram Institute of Technology, affiliated with Visvesvaraya Technological University (VTU).</p>
            <p>I'm interested in understanding systems from the network layer to the application layer — how they communicate, where they fail, and how those weaknesses can be identified and addressed responsibly.</p>
            <p>My learning combines hands-on labs, security projects, technical writing and continuous exploration of emerging areas such as AI application security.</p>
          </div>
          <div className="about-facts">
            <div className="fact panel"><span className="fact-label">CURRENT CHAPTER</span><strong>Final-year engineering</strong><small>Computer Science · Cybersecurity</small></div>
            <div className="fact panel"><span className="fact-label">AREAS I EXPLORE</span><strong>VAPT · SOC · AI Security</strong><small>Offensive and defensive security</small></div>
            <div className="fact panel"><span className="fact-label">BASED IN</span><strong>Bengaluru, India</strong><small>Open to learning and opportunities</small></div>
          </div>
        </div>
        <div className="qa-grid">
          {[
            ["What interests me?", "Network security, vulnerability assessment, penetration testing, security operations and the security of AI-powered applications."],
            ["What am I working towards?", "Building strong practical foundations and starting my career in cybersecurity, while continuing to learn across offensive and defensive security."],
            ["How do I learn?", "By experimenting in authorised labs, building projects, reading research and documenting what I learn."]
          ].map(([q,a]) => <article className="qa-card" key={q}><span className="qa-mark">Q.</span><h3>{q}</h3><p>{a}</p></article>)}
        </div>
      </section>

      <section id="skills" className="section-wrap section-block">
        <div className="section-kicker">02 / HANDS-ON EXPLORATION</div>
        <div className="section-heading"><h2>Skills you can <span className="gradient-text">inspect.</span></h2><p>Explore a small, simulated packet capture and inspect what each protocol tells us. This is a learning demo, not a live capture.</p></div>
        <div className="skill-matrix">
          <article className="skill-matrix-card panel"><div className="skill-matrix-icon"><ShieldCheck/></div><h3>Security & VAPT</h3><p>Web and API security · OWASP Top 10 · VAPT methodology · Reconnaissance · Vulnerability assessment · Penetration-testing fundamentals</p></article>
          <article className="skill-matrix-card panel"><div className="skill-matrix-icon"><Network/></div><h3>Networking & SOC</h3><p>TCP/IP · DNS · Wireshark · Packet analysis · Splunk fundamentals · Security monitoring · Incident-response fundamentals</p></article>
          <article className="skill-matrix-card panel"><div className="skill-matrix-icon"><Wrench/></div><h3>Tools & Platforms</h3><p>Burp Suite · Nmap · Nikto · Gobuster · Metasploit · Kali Linux · Linux command line · TryHackMe</p></article>
          <article className="skill-matrix-card panel"><div className="skill-matrix-icon"><Cpu/></div><h3>AI & Application Security</h3><p>LLM security · Prompt-injection testing · Jailbreak testing · Data-leakage scenarios · Unsafe tool-use testing</p></article>
        </div>
        <div className="lab-layout">
          <div className="lab-main panel">
            <div className="lab-title"><div><span className="live-dot"></span> PACKET INSPECTOR <small>sample_capture.pcap · simulated data</small></div><span className="lab-tag">WIRESHARK CONCEPTS</span></div>
            <div className="filter-row">
              {["all","dns","tcp","tls"].map(f => <button key={f} className={filter === f ? "filter active" : "filter"} onClick={() => setFilter(f)}>{f === "all" ? "All packets" : f.toUpperCase()}</button>)}
            </div>
            <div className="packet-table-wrap"><table className="packet-table"><thead><tr><th>No.</th><th>Time</th><th>Source</th><th>Destination</th><th>Protocol</th><th>Info</th></tr></thead>
              <tbody>{filteredPackets.map(p => <tr key={p.no} className={selectedPacket === p.index ? "selected" : ""} onClick={() => setSelectedPacket(p.index)}><td>{p.no}</td><td>{p.time}</td><td>{p.src}</td><td>{p.dst}</td><td><span className={`proto ${p.proto.toLowerCase()}`}>{p.proto}</span></td><td>{p.info}</td></tr>)}</tbody>
            </table></div>
            <div className="packet-detail"><div className="detail-label">PACKET {packetSamples[selectedPacket].no} / ANALYSIS NOTES</div><p>{packetSamples[selectedPacket].detail}</p><div className="detail-grid"><span>Protocol <b>{packetSamples[selectedPacket].proto}</b></span><span>Frame length <b>{packetSamples[selectedPacket].len} bytes</b></span></div></div>
            <div className="lab-foot"><span><CheckCircle2 size={14}/> Educational sample only</span><span>Select a row to inspect it</span></div>
          </div>
          <aside className="skills-side">
            <div className="skill-card panel"><Network/><h3>Network analysis</h3><p>Wireshark concepts, packet fields, DNS, TCP handshakes and traffic inspection.</p><span className="skill-level">PRACTICAL LEARNING</span></div>
            <div className="skill-card panel"><Terminal/><h3>Security fundamentals</h3><p>Linux command line, networking fundamentals, reconnaissance concepts and VAPT methodology.</p><span className="skill-level">BUILDING FOUNDATIONS</span></div>
            <div className="skill-card panel"><Cpu/><h3>AI application security</h3><p>Exploring prompt injection, jailbreak testing, data leakage and unsafe tool-use scenarios.</p><span className="skill-level">PROJECT-BASED</span></div>
          </aside>
        </div>
        <div className="mini-demo panel">
          <div><div className="section-kicker">BONUS / STEGANOGRAPHY CONCEPT</div><h3>Hide a message in plain sight.</h3><p>This small text-encoding demo illustrates the idea of transforming a message into another representation. It uses Base64 only — it does <strong>not</strong> embed data into image pixels or perform true steganography.</p></div>
          <div className="encode-box"><label>Message</label><input value={secret} onChange={e => setSecret(e.target.value)} /><button className="btn secondary small" onClick={encodeMessage}>Encode text</button>{encoded && <><label>Encoded text</label><textarea value={encoded} onChange={e => setEncoded(e.target.value)} /><button className="btn secondary small" onClick={decodeMessage}>Decode text</button></>}{decoded && <div className="decoded"><CheckCircle2 size={14}/> {decoded}</div>}</div>
        </div>
      </section>

      <section id="experience" className="section-wrap section-block">
        <div className="section-kicker">03 / EXPERIENCE & PRACTICE</div>
        <div className="section-heading"><h2>Where I've <span className="gradient-text">learned by doing.</span></h2><p>Internship experience and hands-on practice that have shaped my cybersecurity foundations.</p></div>
        <div className="experience-timeline">
          <article className="experience-card panel">
            <div className="experience-marker"><BriefcaseBusiness/></div>
            <div className="experience-content">
              <div className="experience-meta"><span>JUL 2026 — OCT 2026</span><span className="experience-type">INTERNSHIP</span></div>
              <h3>Cybersecurity Intern</h3><h4>Supraja Technologies</h4>
              <p>Internship training and practical exposure across VAPT Essentials and SOC L1 fundamentals.</p>
              <ul><li>Worked through vulnerability assessment and penetration-testing concepts.</li><li>Developed foundational understanding of SOC L1 workflows and security monitoring.</li><li>Strengthened practical skills through guided exercises and security labs.</li></ul>
              <div className="stack-list"><span>VAPT</span><span>SOC L1</span><span>Security Fundamentals</span></div>
            </div>
          </article>
          <article className="experience-card panel">
            <div className="experience-marker"><Terminal/></div>
            <div className="experience-content">
              <div className="experience-meta"><span>ONGOING PRACTICE</span><span className="experience-type">HANDS-ON LEARNING</span></div>
              <h3>Cybersecurity Labs & Projects</h3><h4>TryHackMe · Personal Projects</h4>
              <p>Building practical foundations through guided labs, CTF-style exercises and independent project development.</p>
              <ul><li>Practising Linux, networking, reconnaissance and web-security concepts in learning environments.</li><li>Applying concepts through AI-Fuzzer, Cyberrange and secure-communication project work.</li></ul>
              <div className="stack-list"><span>TryHackMe</span><span>CTF Labs</span><span>AI-Fuzzer</span><span>Cyberrange</span></div>
            </div>
          </article>
        </div>
      </section>

      <section id="projects" className="section-wrap section-block">
        <div className="section-kicker">03 / THINGS I'VE BUILT</div>
        <div className="section-heading"><h2>Projects, <span className="gradient-text">separate from the story.</span></h2><p>A closer look at the problems I'm exploring and the tools I'm building.</p></div>
        <div className="project-grid">{projects.map((p,i) => <article className="project-card panel" key={p.name}>
          <div className="project-top"><span className="project-number">0{i+1}</span><a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} GitHub`}><ArrowUpRight/></a></div>
          <div className="project-icon">{i===0?<Cpu/>:i===1?<Network/>:<LockKeyhole/>}</div>
          <span className="project-tag">{p.tag}</span><h3>{p.name}</h3><p>{p.description}</p>
          <div className="stack-list">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
          <a className="project-link" href={p.url} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={15}/></a>
        </article>)}</div>
      </section>

      <section id="learning" className="section-wrap section-block">
        <div className="section-kicker">04 / CONTINUOUS LEARNING</div>
        <div className="section-heading"><h2>Learning in <span className="gradient-text">progress.</span></h2><p>Credentials and practical learning should be verifiable. Add only completed certificates here.</p></div>
        <div className="learning-grid">
          <article className="learning-card panel"><div className="learning-icon"><FileSearch/></div><div><span className="project-tag">PRACTICAL LEARNING</span><h3>Hands-on security labs</h3><p>Practice through guided labs, CTF-style exercises and intentionally vulnerable environments.</p></div></article>
          <article className="learning-card panel"><div className="learning-icon"><Radio/></div><div><span className="project-tag">TECHNICAL FOUNDATIONS</span><h3>Networking & security</h3><p>Continuing to strengthen networking, Linux, packet analysis and vulnerability assessment fundamentals.</p></div></article>
          <article className="learning-card panel"><div className="learning-icon"><BookOpen/></div><div><span className="project-tag">DOCUMENTATION</span><h3>Research & technical writing</h3><p>Learning by reading, testing ideas and explaining technical concepts through articles.</p></div></article>
        </div>
        <div className="certification-grid">
          <article className="certification-card panel"><div className="certification-icon"><ShieldCheck/></div><div><span className="project-tag">OPSWAT · OCFA · ISSUED 22 SEP 2026</span><h3>OPSWAT Cybersecurity Fundamentals Associate</h3><p>Earned the OCFA credential. Valid through 21 September 2027 · 1.25 CPE credits.</p><a className="certificate-link" href="https://learn.opswatacademy.com/certificate/y_RCIRIG1g" target="_blank" rel="noreferrer">Verify certificate <ExternalLink size={13}/></a></div></article>
          <article className="certification-card panel"><div className="certification-icon"><ShieldCheck/></div><div><span className="project-tag">OPSWAT · SEPTEMBER 2026</span><h3>Introduction to Critical Infrastructure Protection (ICIP)</h3><p>Foundational learning on protecting critical infrastructure and its operational environments.</p></div></article>
          <article className="certification-card panel"><div className="certification-icon"><CheckCircle2/></div><div><span className="project-tag">MASTERCARD · FORAGE</span><h3>Cybersecurity Job Simulation</h3><p>Practical job simulation focused on cybersecurity tasks and security problem-solving.</p></div></article>
          <article className="certification-card panel"><div className="certification-icon"><CheckCircle2/></div><div><span className="project-tag">AIG · FORAGE</span><h3>Shields Up: Cybersecurity Job Simulation</h3><p>Job simulation exploring cybersecurity response and security operations scenarios.</p></div></article>
          <article className="certification-card panel"><div className="certification-icon"><BookOpen/></div><div><span className="project-tag">EXCELR · 30-HOUR LIVE TRAINING</span><h3>Cyber Security: Essential Concepts and Applications</h3><p>Live training covering essential cybersecurity concepts and applications.</p></div></article>
        </div>
      </section>

      <section id="writing" className="section-wrap section-block">
        <div className="section-kicker">05 / NOTES FROM THE FIELD</div>
        <div className="section-heading"><h2>Published & <span className="gradient-text">documented.</span></h2><p>Technical articles, notes and lessons learned — presented through a terminal-inspired interface.</p></div>
        <div className="publication-layout">
          <div className="publication-info"><div className="panel-icon"><BookOpen/></div><h3>Explore my Medium writing</h3><p>Use the terminal commands to explore the portfolio, or open my Medium profile to read the original articles.</p><a className="btn primary" href={PROFILE.medium} target="_blank" rel="noreferrer">Visit Medium <ExternalLink size={15}/></a><div className="rss-note"><code>curl -L https://medium.com/feed/@yourusername</code><small>Medium RSS feed endpoint — replace with your actual username. The terminal is a safe simulation and does not execute shell commands or fetch external URLs.</small></div></div>
        </div>
      </section>

      <section id="contact" className="section-wrap contact-section">
        <div className="section-kicker">06 / OPEN TO OPPORTUNITIES</div>
        <h2>Let's connect<br/><span className="gradient-text">and build something secure.</span></h2>
        <p>I'm interested in cybersecurity opportunities, practical learning, collaboration and conversations around application and AI security.</p>
        <div className="contact-actions">
          <a className="btn primary" href={`mailto:${PROFILE.email}`}><Mail size={16}/> Get in touch</a>
          <a className="btn secondary" href={PROFILE.resume}><Download size={16}/> Download resume</a>
        </div>
        <div className="contact-links"><a href={PROFILE.github} target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight size={14}/></a><a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight size={14}/></a><a href={PROFILE.medium} target="_blank" rel="noreferrer"><BookOpen/> Medium <ArrowUpRight size={14}/></a></div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark"><Shield size={15}/></span> SUHAS<span className="brand-dot">.</span></a><span>Built with curiosity, consistency and a security-first mindset.</span><span>© {new Date().getFullYear()} Suhas Koparde</span></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
