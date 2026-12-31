import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDown, ArrowUpRight, Check, Copy, ExternalLink, FileDown,
  Mail, MoveUpRight, Phone, RotateCcw, Upload, X,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  achievements, certifications, contactDetails, education, projects, skillGroups, socialLinks,
} from './data/seriesData';

const NeuralCanvas = lazy(() => import('./components/NeuralCanvas'));
const emailAddress = contactDetails.email;
const phoneNumber = contactDetails.phone;
const chapters = [
  { number: '01', label: 'INTRO', progress: 0 },
  { number: '02', label: 'SKILLS', progress: 0.22 },
  { number: '03', label: 'EDUCATION', progress: 0.48 },
  { number: '04', label: 'PROJECTS', progress: 0.74 },
  { number: '05', label: 'CONTACT', progress: 0.91 },
];

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Email: Mail,
};

function Header({ portraitSrc, onPortraitChange, onNavigate }) {
  const fileInput = useRef(null);
  const nav = [
    { label: 'Intro', progress: 0 },
    { label: 'Skills', progress: 0.22 },
    { label: 'Education', progress: 0.48 },
    { label: 'Projects', progress: 0.74 },
    { label: 'Contact', progress: 0.91 },
  ];

  const handleFile = (event) => {
    const [file] = event.target.files || [];
    if (file) onPortraitChange(file);
    event.target.value = '';
  };

  return (
    <header className="studio-header">
      <button className="studio-brand" type="button" onClick={() => onNavigate(0)} aria-label="Replay from the beginning">
        <span className="studio-brand__mark">P<span>.</span></span>
        <span>PRINCE <i>//</i> AI·ML</span>
      </button>
      <nav className="studio-nav" aria-label="Portfolio navigation">
        {nav.map((item) => (
          <button key={item.label} type="button" onClick={() => onNavigate(item.progress)}>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="studio-header__actions">
        <button className="portrait-upload" onClick={() => fileInput.current?.click()} title="Replace portrait">
          <Upload size={15} /><span>Replace portrait</span>
        </button>
        <input ref={fileInput} className="portrait-file-input" type="file" accept="image/*" aria-label="Choose a replacement portrait" onChange={handleFile} />
        <a className="hire-cta" href={`mailto:${emailAddress}?subject=Let%27s%20build%20something`}>
          Hire / Talk <MoveUpRight size={15} />
        </a>
      </div>
      <span className="header-image-status" aria-live="polite">{portraitSrc.startsWith('blob:') ? 'CUSTOM PORTRAIT' : 'STUDIO PORTRAIT'}</span>
    </header>
  );
}

function CinemaScrubber({ scrubberRef, onSeek }) {
  return (
    <div className="cinema-scrubber" aria-label="Portfolio video timeline" ref={scrubberRef}>
      <div className="cinema-scrubber__chapters">
        <span className="cinema-scrubber__time cinema-scrubber__time--current">00:00</span>
        {chapters.map((chapter, index) => (
          <button
            key={chapter.number}
            className={`cinema-chapter${index === 0 ? ' is-reached is-active' : ''}`}
            type="button"
            onClick={() => onSeek(chapter.progress)}
            aria-label={`Go to chapter ${chapter.number}: ${chapter.label}`}
          >
            <i />
            <span><b>{chapter.number}</b> {chapter.label}</span>
          </button>
        ))}
        <span className="cinema-scrubber__time">00:30</span>
      </div>
      <div className="cinema-scrubber__track">
        <div className="cinema-scrubber__fill" />
        <input
          aria-label="Scrub portfolio timeline"
          type="range"
          min="0"
          max="1000"
          step="1"
          defaultValue="0"
          onChange={(event) => onSeek(Number(event.target.value) / 1000)}
        />
      </div>
    </div>
  );
}

function Beat({ className = '', children, beatRef, tag }) {
  return (
    <article className={`story-beat ${className}`} ref={beatRef}>
      <span className="micro-label"><i /> {tag}</span>
      {children}
    </article>
  );
}

function StoryTimeline({
  portraitRef,
  frameSequenceRef,
  sceneRefs,
  onProjectOpen,
  portraitSrc,
  framesReady,
  onReplay,
}) {
  return (
    <main className="cinema-stage">
      <div className="story-frame">
        <div className="studio-light" />
        <div className="studio-grid" />
        <div className="face-halo" />
        <img
          ref={frameSequenceRef}
          className={`sequence-stage${framesReady ? ' is-active' : ''}`}
          alt=""
          aria-hidden="true"
          draggable="false"
        />
        <div className="portrait-frame">
          <img
            className="portrait-stage"
            ref={portraitRef}
            src={portraitSrc}
            alt="Prince Vishwakarma"
            fetchPriority="high"
            draggable="false"
          />
          <span className="portrait-signal portrait-signal--top">INPUT / 01 <i /> HUMAN</span>
          <span className="portrait-signal portrait-signal--bottom">PIXEL FIELD <i /> {portraitSrc.startsWith('blob:') ? 'CUSTOM' : 'LOCAL ASSET'}</span>
        </div>
        <div className="story-grain" />
        <div className="story-beats">
          <Beat className="story-beat--intro" beatRef={(element) => { sceneRefs.current[0] = element; }} tag="AI / ML · AGENTIC SYSTEMS">
            <h1 className="hero-name"><span>PRINCE</span><span>VISHWAKARMA</span></h1>
            <h2 className="hero-promise">Building useful AI<br />for real-world workflows<span>.</span></h2>
            <p className="beat-copy">B.Tech CSE at LPU · Python · C++ · Computer Vision</p>
            <span className="intro-index"><ArrowDown size={14} /> SCROLL TO EXPLORE</span>
          </Beat>

          <Beat className="story-beat--manifesto" beatRef={(element) => { sceneRefs.current[1] = element; }} tag="SKILLS & TECHNOLOGIES">
            <h2>Computer vision.<br />Agentic AI.</h2>
            <div className="skill-profile">
              {skillGroups.map((group) => (
                <div className="skill-profile__row" key={group.title}>
                  <span>{group.title}</span>
                  <p>{group.skills.join(' · ')}</p>
                </div>
              ))}
            </div>
          </Beat>

          <Beat className="story-beat--education" beatRef={(element) => { sceneRefs.current[2] = element; }} tag="EDUCATION & RECOGNITION">
            <h2>A computer science foundation.<br />Built by learning and doing.</h2>
            <div className="education-records">
              {education.map((record) => (
                <article className="education-record" key={record.id}>
                  <strong>{record.result}</strong>
                  <h3>{record.degree}</h3>
                  <p>{record.institution}</p>
                  <span>{record.period}</span>
                  <span>{record.location}</span>
                </article>
              ))}
            </div>
            <div className="resume-notes">
              <section>
                <span>CERTIFICATIONS</span>
                <p>{certifications.map(({ title, issuer }) => `${title} · ${issuer}`).join(' / ')}</p>
              </section>
              <section>
                <span>ACHIEVEMENTS & PRACTICE</span>
                <p>{achievements.join(' · ')}</p>
              </section>
            </div>
          </Beat>

          <Beat className="story-beat--projects" beatRef={(element) => { sceneRefs.current[3] = element; }} tag="PROJECTS FROM MY RESUME">
            <h2>Three projects.<br />Real problems to solve.</h2>
            <div className="project-index">
              {projects.map((project, index) => (
                <button key={project.id} type="button" onClick={() => onProjectOpen(project)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span className="project-index__title">{project.title}</span>
                  <span className="project-index__category">{project.category} · {project.period}</span>
                  <ArrowUpRight size={16} />
                </button>
              ))}
            </div>
          </Beat>

          <Beat className="story-beat--finale" beatRef={(element) => { sceneRefs.current[4] = element; }} tag="PRINCE · B.TECH CSE · LPU">
            <Finale onReplay={onReplay} />
          </Beat>
        </div>
      </div>
    </main>
  );
}

function ArchitectureDiagram({ steps }) {
  return (
    <div className="architecture-diagram">
      <span className="case-label">SYSTEM FLOW</span>
      <svg viewBox="0 0 720 112" role="img" aria-label={`Architecture: ${steps.join(' to ')}`}>
        <defs>
          <linearGradient id="flow-line" x1="0" x2="1">
            <stop offset="0" stopColor="#b08b5f" stopOpacity=".25" />
            <stop offset=".5" stopColor="#df9c48" />
            <stop offset="1" stopColor="#b08b5f" stopOpacity=".25" />
          </linearGradient>
        </defs>
        {steps.map((step, index) => {
          const x = 7 + index * (706 / steps.length);
          const width = 706 / steps.length - 13;
          const center = x + width / 2;
          return (
            <g key={step}>
              {index > 0 && <path d={`M ${x - 9} 56 L ${x - 1} 56`} stroke="url(#flow-line)" strokeWidth="1.5" />}
              <rect x={x} y="25" width={width} height="62" rx="4" fill="#ffffff" fillOpacity=".42" stroke="#a58055" strokeOpacity=".36" />
              <circle cx={x + 12} cy="38" r="2" fill="#db9950" />
              <text x={center} y="58" textAnchor="middle" fill="#28231e" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">
                {step.length > 23 ? `${step.slice(0, 21)}…` : step}
              </text>
              <text x={center} y="73" textAnchor="middle" fill="#8b8175" fontFamily="monospace" fontSize="8">
                STAGE 0{index + 1}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  return (
    <div className="drawer-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <aside className="case-drawer" role="dialog" aria-modal="true" aria-labelledby="case-title">
        <button className="drawer-close" onClick={onClose} aria-label="Close case study"><X size={19} /></button>
        <div className="case-drawer__topline"><span>PROJECT CASE STUDY</span><span>{project.category} · {project.period}</span></div>
        <h2 id="case-title">{project.title}<span>.</span></h2>
        <p className="case-summary">{project.summary}</p>
        <div className="case-detail-grid">
          <section>
            <span className="case-label">01 / PROBLEM STATEMENT</span>
            <p>{project.problem}</p>
          </section>
          <section>
            <span className="case-label">02 / ARCHITECTURE</span>
            <p>{project.architecture}</p>
          </section>
        </div>
        <ArchitectureDiagram steps={project.architectureSteps} />
        <div className="benchmark-table-wrap">
          <span className="case-label">03 / PROJECT DETAILS</span>
          <table className="benchmark-table">
            <thead><tr><th>Area</th><th>Resume details</th></tr></thead>
            <tbody>
              {project.detailRows.map(([name, value]) => (
                <tr key={name}><td>{name}</td><td>{value}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="benchmark-note">No latency or accuracy benchmarks were listed in the resume.</p>
        </div>
        <div className="case-stack">
          <span className="case-label">TOOLS IN THE BUILD</span>
          <div>{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
        <div className="case-actions">
          <a className="case-button case-button--dark" href={project.github} target="_blank" rel="noreferrer">
            <FaGithub size={16} /> View source
          </a>
          {project.demo ? (
            <a className="case-button case-button--amber" href={project.demo} target="_blank" rel="noreferrer">
              <ExternalLink size={16} /> Live demo
            </a>
          ) : (
            <span className="case-button case-button--quiet"><ExternalLink size={16} /> Demo not published</span>
          )}
        </div>
      </aside>
    </div>
  );
}

function Finale({ onReplay }) {
  const [copyStatus, setCopyStatus] = useState('');
  const resetTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copyEmail = () => {
    if (!navigator.clipboard?.writeText) {
      setCopyStatus('Clipboard unavailable — email link is ready below.');
      return;
    }

    navigator.clipboard.writeText(emailAddress)
      .then(() => setCopyStatus('Email copied to clipboard.'))
      .catch((error) => {
        console.error('Unable to copy the contact email to the clipboard.', error);
        setCopyStatus('Could not copy — use the email link below.');
      });
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyStatus(''), 2800);
  };

  return (
    <div className="finale-content">
      <h2>Let’s build<br /><em>something extraordinary.</em></h2>
      <p>Computer Science &amp; Engineering · Lovely Professional University</p>
      <div className="finale-actions">
        <a className="contact-primary" href={`mailto:${emailAddress}?subject=Let%27s%20build%20something`}>
          Let’s talk <ArrowUpRight size={17} />
        </a>
        <button className="contact-copy" type="button" onClick={copyEmail}>
          {copyStatus === 'Email copied to clipboard.' ? <Check size={16} /> : <Copy size={16} />}
          {copyStatus || 'Copy email'}
        </button>
        <a className="contact-copy" href="/Prince_Vishwakarma.pdf" download="Prince_Vishwakarma.pdf">
          <FileDown size={16} /> Download resume
        </a>
        <button className="contact-copy finale-replay" type="button" onClick={onReplay}>
          <RotateCcw size={15} /> Replay
        </button>
      </div>
      <div className="finale-socials">
        {socialLinks.filter((link) => link.name !== 'Email').map((link) => {
          const Icon = socialIcons[link.name];
          return (
            <a key={link.name} href={link.href} target="_blank" rel="noreferrer">
              <Icon size={16} /> {link.name} <ArrowUpRight size={13} />
            </a>
          );
        })}
        <a href={`tel:${phoneNumber}`} aria-label={`Call ${contactDetails.phoneLabel}`}>
          <Phone size={16} /> {contactDetails.phoneLabel}
        </a>
      </div>
      <span className="finale-credit">© {new Date().getFullYear()} PRINCE VISHWAKARMA</span>
    </div>
  );
}

function Preloader({ progress, ready }) {
  return (
    <div
      className={`preloader${ready ? ' preloader--done' : ''}`}
      role="status"
      aria-live="polite"
      aria-hidden={ready}
      aria-label={`Loading portrait and neural scene: ${progress}%`}
    >
      <div className="preloader__brand">P<span>.</span></div>
      <span className="preloader__label">INITIALIZING THE SCENE</span>
      <div className="preloader__track"><i style={{ transform: `scaleX(${progress / 100})` }} /></div>
      <span className="preloader__percent">{String(progress).padStart(2, '0')}<small>%</small></span>
    </div>
  );
}

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

function smooth(value) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

function beatOpacity(progress, start, end) {
  const fade = 0.025;
  const enter = start === 0 ? 1 : smooth((progress - (start - fade)) / fade);
  const leave = end === 1 ? 1 : smooth((end + fade - progress) / fade);
  return enter * leave;
}

export default function App() {
  const [portraitSrc, setPortraitSrc] = useState('/profile.jpg');
  const [preloadProgress, setPreloadProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [framesReady, setFramesReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const portraitRef = useRef(null);
  const frameSequenceRef = useRef(null);
  const sceneRefs = useRef([]);
  const scrubberRef = useRef(null);
  const controls = useRef({ progress: 0, pointerX: 0, pointerY: 0 });
  const framesRef = useRef([]);
  const lastFrameRef = useRef(-1);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const animationFrameRef = useRef(0);
  const scheduleFrameRef = useRef(null);

  useEffect(() => {
    let active = true;

    const loadImage = (source) => new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error(`Unable to load image: ${source}`));
      image.src = source;
    });

    const initialize = async () => {
      setPreloadProgress(8);
      try {
        await loadImage(portraitSrc);
      } catch (error) {
        console.error('Unable to load the portfolio portrait. The silhouette fallback will be shown.', error);
      }
      if (!active) return;
      setPreloadProgress(32);

      let hasFrameSequence = false;
      try {
        const response = await fetch('/frames/frame_0001.webp', { method: 'HEAD' });
        hasFrameSequence = response.ok && response.headers.get('content-type')?.startsWith('image/');
      } catch (error) {
        console.warn('Could not check the optional /frames sequence; using the local portrait fallback.', error);
      }
      if (!active) return;

      if (hasFrameSequence) {
        try {
          const loadedFrames = [];
          for (let first = 1; first <= 150; first += 15) {
            const batch = await Promise.all(
              Array.from({ length: Math.min(15, 151 - first) }, (_, offset) => {
                const frameNumber = String(first + offset).padStart(4, '0');
                return loadImage(`/frames/frame_${frameNumber}.webp`);
              }),
            );
            loadedFrames.push(...batch);
            if (active) setPreloadProgress(32 + Math.round((loadedFrames.length / 150) * 68));
          }
          framesRef.current = loadedFrames;
          setFramesReady(true);
        } catch (error) {
          console.error('The optional frame sequence is incomplete; reverting to portrait-particle mode.', error);
          framesRef.current = [];
        }
      }

      if (!active) return;
      setPreloadProgress(100);
      window.setTimeout(() => {
        if (active) setReady(true);
      }, 280);
    };

    initialize();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!portraitSrc.startsWith('blob:')) return undefined;
    const objectUrl = portraitSrc;
    return () => URL.revokeObjectURL(objectUrl);
  }, [portraitSrc]);

  const seekTimeline = (progress) => {
    if (selectedProject) return;
    targetProgressRef.current = clamp(progress);
    scheduleFrameRef.current?.();
  };

  useEffect(() => {
    currentProgressRef.current = 0;
    targetProgressRef.current = 0;
    controls.current.progress = 0;
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!ready || selectedProject) return undefined;

    const activeRanges = [
      [0, 0.2],
      [0.22, 0.46],
      [0.48, 0.72],
      [0.74, 0.9],
      [0.91, 1],
    ];
    const hasSequence = framesReady && portraitSrc === '/profile.jpg';
    const renderProgress = (value, timestamp) => {
      controls.current.progress = value;
      controls.current.time = timestamp / 1000;
      controls.current.invalidate?.();

      if (hasSequence && framesRef.current.length && frameSequenceRef.current) {
        const index = Math.min(framesRef.current.length - 1, Math.round(value * (framesRef.current.length - 1)));
        if (index !== lastFrameRef.current) {
          frameSequenceRef.current.src = framesRef.current[index].src;
          lastFrameRef.current = index;
        }
      }

      sceneRefs.current.forEach((element, index) => {
        if (!element) return;
        const [start, end] = activeRanges[index];
        const opacity = beatOpacity(value, start, end);
        gsap.set(element, {
          opacity,
          filter: `blur(${(1 - opacity) * 3}px)`,
        });
        element.style.translate = `0px ${(1 - opacity) * 18}px`;
        element.style.pointerEvents = opacity > 0.65 ? 'auto' : 'none';
        element.setAttribute('aria-hidden', String(opacity <= 0.65));
        element.toggleAttribute('inert', opacity <= 0.65);
      });

      if (portraitRef.current) {
        const dissolve = smooth((value - 0.22) / 0.28);
        gsap.set(portraitRef.current, {
          scale: 1 + dissolve * 0.78,
          opacity: hasSequence ? 0 : 1 - dissolve,
          filter: `grayscale(.42) sepia(.25) saturate(.82) contrast(1.08) brightness(.72) blur(${dissolve * 12}px)`,
        });
      }

      const scrubber = scrubberRef.current;
      if (scrubber) {
        const fill = scrubber.querySelector('.cinema-scrubber__fill');
        const range = scrubber.querySelector('input[type="range"]');
        const currentTime = scrubber.querySelector('.cinema-scrubber__time--current');
        if (fill) fill.style.transform = `scaleX(${value})`;
        if (range) range.value = String(Math.round(value * 1000));
        if (currentTime) currentTime.textContent = `00:${String(Math.round(value * 30)).padStart(2, '0')}`;
        scrubber.querySelectorAll('.cinema-chapter').forEach((button, index) => {
          button.classList.toggle('is-reached', value >= chapters[index].progress);
          button.classList.toggle('is-active', index === chapters.reduce((active, chapter, chapterIndex) => (
            value >= chapter.progress ? chapterIndex : active
          ), 0));
        });
      }
    };

    const animate = (timestamp) => {
      const current = currentProgressRef.current;
      const target = targetProgressRef.current;
      const distance = target - current;
      const next = Math.abs(distance) < 0.0005 ? target : current + distance * 0.08;
      const settled = Math.abs(target - next) < 0.0005 ? target : next;
      currentProgressRef.current = settled;
      renderProgress(settled, timestamp);

      if (Math.abs(target - settled) >= 0.0005 || (settled >= 0.78 && !selectedProject)) {
        animationFrameRef.current = window.requestAnimationFrame(animate);
      } else {
        animationFrameRef.current = 0;
      }
    };

    const schedule = () => {
      if (!animationFrameRef.current) {
        animationFrameRef.current = window.requestAnimationFrame(animate);
      }
    };
    scheduleFrameRef.current = schedule;
    renderProgress(currentProgressRef.current, performance.now());
    if (
      currentProgressRef.current >= 0.78
      || Math.abs(targetProgressRef.current - currentProgressRef.current) >= 0.0005
    ) {
      schedule();
    }

    let touchY = null;
    const isInModal = (target) => target instanceof Element && Boolean(target.closest('.case-drawer'));
    const handleWheel = (event) => {
      if (isInModal(event.target)) return;
      event.preventDefault();
      const delta = Math.min(Math.abs(event.deltaY), 120) * 0.00075;
      targetProgressRef.current = clamp(targetProgressRef.current + Math.sign(event.deltaY) * delta);
      schedule();
    };
    const handleTouchStart = (event) => {
      if (isInModal(event.target)) {
        touchY = null;
        return;
      }
      touchY = event.touches[0]?.clientY ?? null;
    };
    const handleTouchMove = (event) => {
      if (isInModal(event.target)) return;
      const nextY = event.touches[0]?.clientY;
      if (touchY === null || nextY === undefined) return;
      event.preventDefault();
      const delta = touchY - nextY;
      touchY = nextY;
      targetProgressRef.current = clamp(targetProgressRef.current + delta * 0.0011);
      schedule();
    };
    const handleTouchEnd = () => { touchY = null; };
    const handleKeyDown = (event) => {
      if (event.target instanceof Element && event.target.closest('input, select, textarea, [contenteditable="true"]')) return;
      let next;
      if (event.key === 'ArrowDown' || event.key === 'PageDown') next = targetProgressRef.current + (event.key === 'PageDown' ? 0.15 : 0.06);
      else if (event.key === 'ArrowUp' || event.key === 'PageUp') next = targetProgressRef.current - (event.key === 'PageUp' ? 0.15 : 0.06);
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = 1;
      if (next === undefined) return;
      event.preventDefault();
      targetProgressRef.current = clamp(next);
      schedule();
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      if (animationFrameRef.current) window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = 0;
      scheduleFrameRef.current = null;
    };
  }, [ready, selectedProject, framesReady, portraitSrc]);

  const replacePortrait = (file) => {
    if (!file.type.startsWith('image/')) {
      console.error('Portrait upload must be an image file.');
      return;
    }
    const nextUrl = URL.createObjectURL(file);
    setPortraitSrc(nextUrl);
  };

  return (
    <div className="studio-app">
      <Suspense fallback={null}>
        <NeuralCanvas
          controls={controls}
          portraitSrc={portraitSrc}
          canvasOpacity={framesReady && portraitSrc === '/profile.jpg' ? 0 : 1}
        />
      </Suspense>
      <Header portraitSrc={portraitSrc} onPortraitChange={replacePortrait} onNavigate={seekTimeline} />
      <StoryTimeline
        portraitRef={portraitRef}
        frameSequenceRef={frameSequenceRef}
        sceneRefs={sceneRefs}
        onProjectOpen={setSelectedProject}
        portraitSrc={portraitSrc}
        framesReady={framesReady && portraitSrc === '/profile.jpg'}
        onReplay={() => seekTimeline(0)}
      />
      <CinemaScrubber scrubberRef={scrubberRef} onSeek={seekTimeline} />
      {selectedProject && <CaseStudyDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />}
      <Preloader progress={preloadProgress} ready={ready} />
    </div>
  );
}
