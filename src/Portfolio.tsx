"use client";

import { useEffect, useRef, useState } from "react";

const experience = [
  {
    years: "2025 — PRESENT",
    role: "Co-initiator & Assistant Treasurer",
    org: "Providea Harapan Indonesia · Kupang, Indonesia",
    copy: "Helped initiate an education foundation focused on equitable, high-quality learning opportunities, particularly in Indonesia’s under-resourced and remote communities. I contribute to program planning, partnerships, literacy and teacher-learning initiatives, and accountable financial stewardship.",
  },
  {
    years: "2022 — 2025",
    role: "Elementary Educator, Class Advisor & Computing Teacher",
    org: "Surabaya, Indonesia",
    copy: "Guided more than 30 Grade 4 students and taught ICT and Computing across Grades 4–6, alongside Indonesian Language and Character & Attitude in Grade 4. I designed cross-subject projects that developed computational thinking, logical reasoning, introductory programming, digital literacy, creativity, and collaboration.",
  },
  {
    years: "2018 — 2022",
    role: "Homeroom & Computing Teacher, Librarian",
    org: "Dian Harapan Schools · Bangka, Indonesia",
    copy: "Taught ICT and Computing across Grades 1–6, served as homeroom teacher in Grades 2 and 5, and facilitated advanced technology enrichment. As a librarian, I developed reading culture and information-literacy experiences for learners from kindergarten through Grade 6.",
  },
  {
    years: "2016 — 2017",
    role: "Assistant Lecturer",
    org: "Pelita Harapan University · Banten, Indonesia",
    copy: "Supported scholarship students in foundational ICT and Microsoft Office, provided academic tutoring, assisted with learning materials, and helped students build confidence with essential digital tools.",
  },
];

const strengths = [
  [
    "01",
    "Learning Experience Design",
    "Transforming learning goals into clear, engaging experiences grounded in learner needs.",
  ],
  [
    "02",
    "Digital Literacy & Computing",
    "Helping children build computational thinking, coding, internet safety, and confident technology use.",
  ],
  [
    "03",
    "Curriculum & Facilitation",
    "Designing cross-subject learning and mentoring students through academic and character growth.",
  ],
  [
    "04",
    "Education for Equity",
    "Expanding access to meaningful digital learning in rural and underserved communities.",
  ],
];

const projects = [
  {
    title: "WonderBook Adventures",
    tag: "Human-centered design · Children’s learning · Public libraries",
    summary:
      "A multi-device learning system designed for Nashville Public Library’s Children’s Area, connecting activities, feedback, and visible progress for children, families, and staff.",
    points: [
      "Child and family activity experience",
      "Staff monitoring and management portal",
      "Multilingual, multimodal, and guest access",
    ],
    href: "#wonderbook",
    action: "Explore the case study, demo & prototypes ↗",
  },
  {
    title: "Computing for Young Learners",
    tag: "Computational thinking · Grades 4–6",
    summary:
      "Accessible, cross-subject learning experiences that help elementary students move from technology users to confident thinkers, creators, and responsible digital participants.",
    points: [
      "Computational thinking and beginner coding",
      "Creative projects using stories, games, and animation",
      "Digital literacy, safety, and participation",
    ],
    href: "#computing",
    action: "Explore the teaching approach & curriculum ↗",
  },
  {
    title: "Providea Harapan Indonesia",
    tag: "Community leadership · Educational equity",
    summary:
      "A community-centered education initiative expanding meaningful learning opportunities in East Nusa Tenggara and other under-resourced areas of Indonesia.",
    points: [
      "Program planning and local partnerships",
      "Teacher support and learning resources",
      "Responsible financial stewardship",
    ],
    href: "#providea",
    action: "Explore the initiative, impact & official resources ↗",
  },
  {
    title: "JASE Center Educational Media",
    tag: "AI animation · Educational video production · Young learners",
    summary:
      "A portfolio of educational media created during my summer internship at the JASE Center, combining AI-assisted animation, storytelling, video editing, and learning-centered design.",
    points: [
      "AI-assisted animation and visual storytelling",
      "Video editing, voice-over, and audio synchronization",
      "Educational quality and visual consistency",
    ],
    href: "#ideas-made-tangible",
    action: "Explore the internship work & featured video ↗",
  },
  {
    title: "Personal Prototype Lab",
    tag: "Observation · Rapid prototyping · Learning through making",
    summary:
      "A personal digital workbench where everyday observations become small, testable apps designed to make experiences clearer and more supportive.",
    points: [
      "Three deployed app experiments",
      "Problem framing and interface design",
      "Testing, reflection, and iteration",
    ],
    href: "#ideas-made-tangible",
    action: "Open the lab & working apps ↗",
  },
];

const highlightLabels = ["Learning experience design", "Computing education", "Community impact", "Educational media", "Digital product design"];

const highlightSummaries = [
  "A multi-device learning experience for children, families, and staff at Nashville Public Library.",
  "Cross-subject computing experiences that cultivate computational thinking, creativity, and digital literacy.",
  "Community-led education and equitable learning opportunities in underserved Indonesian communities.",
  "AI-assisted animation and educational storytelling created during my JASE Center internship.",
  "A personal digital workbench for turning everyday observations into testable applications.",
];

const labApps = [
  {
    name: "SchoolNeed",
    label: "DEPLOYED EXPERIMENT · 01",
    href: "https://schoolneed.vercel.app/",
    intro:
      "An education-focused web experiment inspired by the challenge of making school needs easier to see, organize, and discuss.",
    starting:
      "Important needs can emerge through everyday school experiences but remain scattered across conversations and observations.",
    response:
      "A focused digital experience exploring how those needs might be presented through a clearer and more approachable structure.",
    practice:
      "Problem framing, information hierarchy, interface design, and moving an idea from observation to a deployed product.",
  },
  {
    name: "LPDP App",
    label: "DEPLOYED EXPERIMENT · 02",
    href: "https://lpdp-iota.vercel.app/",
    intro:
      "A digital support concept exploring how a complex scholarship journey can feel more structured, understandable, and encouraging.",
    starting:
      "Scholarship journeys can involve many stages, decisions, and pieces of information that may feel overwhelming.",
    response:
      "An approachable web experience that experiments with organizing guidance into a clearer path for the user.",
    practice:
      "Simplifying information, sequencing a user journey, shaping supportive content, and deploying an interactive concept.",
  },
  {
    name: "WonderBook Adventures",
    label: "DEPLOYED EXPERIMENT · 03",
    href: "https://npl-feedback-cviq.vercel.app/",
    intro:
      "A live feedback prototype connected to the Nashville Public Library learning context and the continuing development of WonderBook Adventures.",
    starting:
      "Learning experiences improve when children, families, and other participants have an approachable way to share what worked, what felt difficult, and what they need next.",
    response:
      "A focused web experience exploring how feedback can be collected through a clear, welcoming, and structured digital interaction.",
    practice:
      "Feedback design, form experience, accessible communication, and translating evaluation needs into a working interface that can support future iteration.",
  },
];

const wonderbookResources = [
  {
    href: "https://youtu.be/s2kwXTpueTA",
    embed: "https://www.youtube.com/embed/s2kwXTpueTA",
    title: "WonderBook Adventures Demo",
    kind: "embed",
  },
  {
    href: "https://npl-feedback-aow5.vercel.app/",
    embed: "https://npl-feedback-aow5.vercel.app/",
    title: "WonderBook Adventures Prototype",
    kind: "embed",
  },
  {
    href: "https://www.figma.com/proto/bBf3VJVTPhqKL6o882rom3/Nashville-Public-Library--Children-Area-Feedback?node-id=0-1&t=rf5w2vCKMprxdTu3-1",
    embed:
      "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FbBf3VJVTPhqKL6o882rom3%2FNashville-Public-Library--Children-Area-Feedback%3Fnode-id%3D0-1%26t%3Drf5w2vCKMprxdTu3-1",
    title: "WonderBook Adventures Figma Prototype",
    kind: "embed",
  },
  {
    href: "https://kurikulum-literasi-digit-d6gzgq6.gamma.site/",
    embed: "https://kurikulum-literasi-digit-d6gzgq6.gamma.site/",
    title: "Digital Literacy Curriculum",
    kind: "embed",
  },
];

export default function Home() {
  const [highlightsOpen, setHighlightsOpen] = useState(true);
  const [open, setOpen] = useState(0);
  const [introSlide, setIntroSlide] = useState(0);
  const [caseExpanded, setCaseExpanded] = useState(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [activeLabApp, setActiveLabApp] = useState<number | null>(null);
  const [activeResource, setActiveResource] = useState<number | null>(null);
  const highlightsTitle = useRef<HTMLHeadingElement>(null);
  const profileStart = useRef<HTMLDivElement>(null);
  const lastProjectCard = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!highlightsOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [highlightsOpen]);

  useEffect(() => {
    if (highlightsOpen && activeProject === null && activeLabApp === null && activeResource === null) {
      (lastProjectCard.current ?? highlightsTitle.current)?.focus({ preventScroll: true });
      lastProjectCard.current = null;
    }
  }, [highlightsOpen, activeProject, activeLabApp, activeResource]);

  function viewProfile() {
    setIntroSlide(0);
    setHighlightsOpen(false);
    if (window.location.hash === "#ideas-made-tangible") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.requestAnimationFrame(() => {
      profileStart.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  }

  return (
    <main
      onClick={(event) => {
        const link = (event.target as HTMLElement).closest("a");
        const href = link?.getAttribute("href");
        const appIndex = labApps.findIndex((app) => app.href === href);
        const resourceIndex = wonderbookResources.findIndex(
          (resource) => resource.href === href,
        );
        if (href === "#ideas-made-tangible") {
          event.preventDefault();
          setHighlightsOpen(true);
        } else if (appIndex >= 0) {
          event.preventDefault();
          setActiveLabApp(appIndex);
        } else if (resourceIndex >= 0) {
          event.preventDefault();
          setActiveResource(resourceIndex);
        }
      }}
    >
      {activeLabApp !== null && (
        <div
          className="lab-modal-backdrop"
          role="presentation"
          onClick={() => setActiveLabApp(null)}
        >
          <section
            className="lab-modal lab-app-viewer app-only-viewer"
            role="dialog"
            aria-modal="true"
            aria-label={`${labApps[activeLabApp].name} application`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="lab-modal-close app-viewer-close"
              type="button"
              onClick={() => setActiveLabApp(null)}
              aria-label="Close app"
            >
              ×
            </button>
            <div className="lab-app-frame">
              <iframe
                src={labApps[activeLabApp].href}
                title={`${labApps[activeLabApp].name} interactive application`}
                loading="eager"
                allow="fullscreen"
              />
            </div>
          </section>
        </div>
      )}
      {activeResource !== null && (
        <div
          className="lab-modal-backdrop resource-modal-backdrop"
          role="presentation"
          onClick={() => setActiveResource(null)}
        >
          <section
            className="lab-modal lab-app-viewer app-only-viewer resource-viewer"
            role="dialog"
            aria-modal="true"
            aria-label={wonderbookResources[activeResource].title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="lab-modal-close app-viewer-close"
              type="button"
              onClick={() => setActiveResource(null)}
              aria-label="Close viewer"
            >
              ×
            </button>
            <div className="lab-app-frame">
              <iframe
                src={wonderbookResources[activeResource].embed}
                title={wonderbookResources[activeResource].title}
                loading="eager"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
              />
            </div>
          </section>
        </div>
      )}
      {highlightsOpen && (
        <section
          className="highlighted-projects project-welcome"
          id="ideas-made-tangible"
          role="dialog"
          aria-modal={activeProject === null && activeLabApp === null && activeResource === null}
          aria-labelledby="highlighted-projects-title"
          inert={activeProject !== null || activeLabApp !== null || activeResource !== null}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              viewProfile();
            } else if (event.key === "Tab") {
              const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not([disabled])"));
              const first = buttons[0];
              const last = buttons[buttons.length - 1];
              if (event.shiftKey && (document.activeElement === first || document.activeElement === highlightsTitle.current)) {
                event.preventDefault();
                last?.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
              }
            }
          }}
        >
          <button
            className="project-welcome-close"
            type="button"
            onClick={viewProfile}
            aria-label="Close highlighted projects"
          >×</button>
          <div className="project-welcome-scroll">
            <div className="shell">
              <div className="highlighted-projects-heading">
                <h2 id="highlighted-projects-title" ref={highlightsTitle} tabIndex={-1}>Highlighted <em>Projects</em></h2>
                <p>Selected work in learning design, educational technology, and community impact.</p>
              </div>
              <div className="highlighted-project-grid">
                {projects.map((project, index) => (
                  <button
                    className={`highlighted-project-card ${index === 0 ? "highlighted-project-featured" : ""}`}
                    type="button"
                    key={project.title}
                    aria-haspopup="dialog"
                    aria-label={`Explore ${project.title}`}
                    onClick={(event) => {
                      lastProjectCard.current = event.currentTarget;
                      setActiveProject(index);
                    }}
                  >
                    <span className={`showcase-art showcase-art-${index}`} aria-hidden="true">
                      {index === 0 && <span className="showcase-book-scene"><span className="showcase-orbit" /><span className="showcase-book"><span className="showcase-book-page"><i>✦</i><i>✧</i><i>✦</i></span><span className="showcase-book-cover"><span>WonderBook</span><em>Adventures</em><i>✷</i></span></span><span className="showcase-spark">✳</span><span className="showcase-bookmark" /></span>}
                      {index === 1 && <span className="showcase-code"><span className="showcase-code-window"><span className="showcase-code-dots"><i/><i/><i/></span><b>&lt;/&gt;</b><span className="showcase-code-lines"><i/><i/><i/></span></span><span className="showcase-code-block">✳</span></span>}
                      {index === 2 && <span className="showcase-community"><span className="showcase-sun"/><span className="showcase-hills"/><span className="showcase-community-book"><i/><i/></span><span className="showcase-community-rays">✦</span></span>}
                      {index === 3 && <><img src="./project-art/jase-still.webp" alt="" /><span className="showcase-play">▶</span></>}
                      {index === 4 && <span className="showcase-prototypes"><span className="showcase-app showcase-app-back"><i/><i/><i/></span><span className="showcase-app showcase-app-front"><i/><span><b/><b/><b/><b/></span><i/></span><span className="showcase-app-spark">✳</span></span>}
                    </span>
                    <span className="showcase-card-copy">
                      <span className="highlighted-project-category">{highlightLabels[index]}</span>
                      <strong>{project.title}</strong>
                      <span className="highlighted-project-summary">{highlightSummaries[index]}</span>
                      <span className="highlighted-project-action">Explore project <span aria-hidden="true">↗</span></span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="project-welcome-footer">
            <button type="button" className="view-profile-button" onClick={viewProfile}>View Profile</button>
          </div>
        </section>
      )}

      {activeProject !== null && (
        <div
          className="project-modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setActiveProject(null);
          }}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              className="project-modal-close"
              type="button"
              autoFocus
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
            >
              ×
            </button>
            <span className="project-modal-tag">
              {projects[activeProject].tag}
            </span>
            <h2 id="project-modal-title">{projects[activeProject].title}</h2>
            {activeProject === 0 && (
              <>
                <div className="modal-project-video">
                  <iframe
                    src="https://www.youtube.com/embed/833hltoCFD8"
                    title="WonderBook Adventures introduction video"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="modal-section-intro">
                  <span>FEATURED CASE STUDY</span>
                  <h3>
                    A connected journey for children, families, and library
                    staff.
                  </h3>
                  <p>
                    WonderBook Adventures connects physical library activities
                    with digital guidance, reflection, feedback, and visible
                    progress. The concept responds to needs discovered through
                    observation and conversations with library practitioners.
                  </p>
                </div>
              </>
            )}
            {activeProject === 1 && (
              <>
                <div className="modal-curriculum-cover">
                  <small>RUMAH BELAJAR TEKNOLOGI · GRADES 4–6</small>
                  <h3>
                    Digital Literacy
                    <br />
                    <em>Curriculum</em>
                  </h3>
                  <p>Think · Explore · Create · Reflect</p>
                </div>
                <div className="modal-section-intro">
                  <span>FEATURED CURRICULUM</span>
                  <h3>
                    Digital literacy designed for upper-elementary learners.
                  </h3>
                  <p>
                    This curriculum helps students find and evaluate
                    information, communicate safely, create responsibly,
                    understand their digital footprint, and reflect on how
                    technology shapes everyday life.
                  </p>
                </div>
              </>
            )}
            {activeProject === 2 && (
              <>
                <div className="modal-providea-banner">
                  <span>PROVIDEA HARAPAN INDONESIA</span>
                  <h3>Building educational hope with communities.</h3>
                  <p>
                    Connecting local knowledge, responsible partnership, and
                    learning opportunities that children can truly experience.
                  </p>
                </div>
                <div className="modal-section-intro">
                  <span>THE INITIATIVE</span>
                  <h3>
                    Equitable education shaped with—not simply delivered
                    to—communities.
                  </h3>
                  <p>
                    As one of the initiators, I help translate educational needs
                    into practical programs while supporting transparent
                    planning and financial stewardship. Our work centers
                    educators, children, families, and local partners in
                    under-resourced communities.
                  </p>
                </div>
              </>
            )}
            {activeProject === 3 && (
              <>
                <div className="modal-jase-banner">
                  <span>JASE CENTER · SUMMER 2026</span>
                  <h3>Educational ideas brought to life through animation.</h3>
                  <p>
                    AI-assisted media production designed to make learning
                    engaging, clear, and memorable for young audiences.
                  </p>
                </div>
                <div className="modal-section-intro jase-internship-intro">
                  <span>INTERNSHIP PORTFOLIO</span>
                  <h3>Where learning design meets visual storytelling.</h3>
                  <p>
                    During my JASE Center internship, I contributed to
                    educational media through animation, video assembly, audio
                    synchronization, and careful review of visual and
                    instructional quality.
                  </p>
                </div>
                <div className="modal-facts jase-facts">
                  <div>
                    <small>ORGANIZATION</small>
                    <b>JASE Center</b>
                  </div>
                  <div>
                    <small>ROLE</small>
                    <b>AI Animation & Educational Video Production Intern</b>
                  </div>
                  <div>
                    <small>PERIOD</small>
                    <b>May—July 2026</b>
                  </div>
                </div>
                <p className="modal-lead jase-video-intro">
                  These four examples show how I translated scripts and song
                  lyrics into visual scenes, developed motion with AI tools, and
                  shaped the final experience through careful editing.
                </p>
                <div className="jase-video-grid">
                  <article>
                    <h3>Firetruck</h3>
                    <p className="jase-video-caption">
                      A lively introduction to fire trucks and firefighters,
                      helping young learners discover how emergency helpers
                      respond and keep communities safe.
                    </p>
                    <div className="modal-project-video">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        aria-label="Firetruck educational song and animation"
                      >
                        <source
                          src="./media/firefighter-revision.mp4"
                          type="video/mp4"
                        />
                        Your browser does not support embedded video.
                      </video>
                    </div>
                  </article>
                  <article>
                    <h3>Asking for Help</h3>
                    <p className="jase-video-caption">
                      A reassuring story that encourages children to ask a
                      trusted person for help whenever they feel worried,
                      unsure, or unable to solve something alone.
                    </p>
                    <div className="modal-project-video">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        aria-label="Asking for Help educational song and animation"
                      >
                        <source
                          src="./media/asking-for-help.mp4"
                          type="video/mp4"
                        />
                        Your browser does not support embedded video.
                      </video>
                    </div>
                  </article>
                  <article>
                    <h3>Calm Down</h3>
                    <p className="jase-video-caption">
                      A social-emotional learning song that invites children to
                      pause, calm their bodies and minds, and respond
                      thoughtfully when feelings become strong.
                    </p>
                    <div className="modal-project-video">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        aria-label="Calm Down educational song and animation"
                      >
                        <source src="./media/calm-down.mp4" type="video/mp4" />
                        Your browser does not support embedded video.
                      </video>
                    </div>
                  </article>
                  <article>
                    <h3>Learn Together: Letter Z</h3>
                    <p className="jase-video-caption">
                      A playful early-literacy song that helps children
                      recognize the letter Z, connect it with sounds and words,
                      and learn through memorable repetition.
                    </p>
                    <div className="modal-project-video">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        aria-label="Learn Together Letter Z educational song and animation"
                      >
                        <source src="./media/letter-z.mp4" type="video/mp4" />
                        Your browser does not support embedded video.
                      </video>
                    </div>
                  </article>
                </div>
              </>
            )}
            {activeProject === 0 && (
              <div className="project-modal-body">
                <div className="modal-project-overview">
                  <div className="modal-project-visual">
                    <div className="app-window">
                      <div className="app-top">
                        <b>WonderBook Adventures</b>
                        <span>● ● ●</span>
                      </div>
                      <div className="app-welcome">
                        <small>WELCOME, EXPLORER!</small>
                        <h4>
                          Where will your
                          <br />
                          adventure begin?
                        </h4>
                        <div className="worlds">
                          <i>
                            📚<b>Read</b>
                          </i>
                          <i>
                            🎨<b>Create</b>
                          </i>
                          <i>
                            🔎<b>Explore</b>
                          </i>
                        </div>
                      </div>
                      <div className="app-nav">
                        <span>⌂ Activities</span>
                        <span>◇ Give Feedback</span>
                        <span>☆ Adventure Board</span>
                      </div>
                    </div>
                  </div>
                  <div className="modal-project-summary">
                    <p className="modal-lead">
                      A connected, multi-device learning system for Nashville
                      Public Library’s Children’s Area—designed through
                      observation, interviews, prototyping, testing, and
                      iteration.
                    </p>
                    <div className="modal-facts">
                      <div>
                        <small>CONTEXT</small>
                        <b>Nashville Public Library</b>
                      </div>
                      <div>
                        <small>MY ROLE</small>
                        <b>Researcher, designer & evaluator</b>
                      </div>
                      <div>
                        <small>OUTCOME</small>
                        <b>Activities, feedback & visible progress</b>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-detail-grid">
                  <article>
                    <h3>The challenge</h3>
                    <p>
                      Children needed clearer entry points, meaningful
                      progression, and useful feedback. Staff needed simpler
                      tracking and fewer repetitive administrative tasks.
                    </p>
                  </article>
                  <article>
                    <h3>The solution</h3>
                    <p>
                      Flexible guest access, multilingual visual navigation,
                      activity journeys, an Adventure Board, guided feedback,
                      and a staff operations portal.
                    </p>
                  </article>
                  <article>
                    <h3>How I worked</h3>
                    <p>
                      I studied both the child-facing and staff-facing
                      experience, synthesized needs, built prototypes, gathered
                      practitioner feedback, and revised the system.
                    </p>
                  </article>
                  <article>
                    <h3>What changed through testing</h3>
                    <p>
                      The design became more responsive, accessible,
                      privacy-aware, and purposeful—with deeper feedback and
                      simpler completion flows for younger learners.
                    </p>
                  </article>
                </div>
                <div className="modal-resource-links">
                  <a
                    href="https://youtu.be/s2kwXTpueTA"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch demo ↗
                  </a>
                  <a
                    href="https://npl-feedback-aow5.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Launch prototype ↗
                  </a>
                  <a
                    href="https://www.figma.com/proto/bBf3VJVTPhqKL6o882rom3/Nashville-Public-Library--Children-Area-Feedback?node-id=0-1&t=rf5w2vCKMprxdTu3-1"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore Figma ↗
                  </a>
                </div>
              </div>
            )}
            {activeProject === 1 && (
              <div className="project-modal-body">
                <p className="modal-lead">
                  A Grades 4–6 learning initiative that helps children move from
                  technology users to confident thinkers, creators, and
                  responsible digital participants.
                </p>
                <div className="modal-facts">
                  <div>
                    <small>LEARNERS</small>
                    <b>Grades 4–6</b>
                  </div>
                  <div>
                    <small>FOCUS</small>
                    <b>Computing & digital literacy</b>
                  </div>
                  <div>
                    <small>FORMAT</small>
                    <b>Cross-subject creative learning</b>
                  </div>
                </div>
                <div className="modal-detail-grid modal-three">
                  <article>
                    <h3>Think</h3>
                    <p>
                      Break challenges into parts, recognize patterns, plan
                      solutions, test ideas, and improve them.
                    </p>
                  </article>
                  <article>
                    <h3>Create</h3>
                    <p>
                      Use beginner coding to make stories, animations, games,
                      and projects connected to other subjects.
                    </p>
                  </article>
                  <article>
                    <h3>Participate</h3>
                    <p>
                      Practice online safety, digital citizenship, thoughtful
                      communication, and responsible technology use.
                    </p>
                  </article>
                </div>
                <article className="modal-feature">
                  <span>FEATURED RESOURCE</span>
                  <h3>Digital Literacy Curriculum</h3>
                  <p>
                    An interactive upper-elementary pathway connected to Rumah
                    Belajar Teknologi. It supports learners in navigating,
                    understanding, creating, and reflecting in a digital world.
                  </p>
                  <div className="modal-chips">
                    <b>THINK</b>
                    <b>EXPLORE</b>
                    <b>CREATE</b>
                    <b>REFLECT</b>
                  </div>
                </article>
                <div className="modal-resource-links">
                  <button type="button" onClick={() => setActiveResource(3)}>
                    Open curriculum ↗
                  </button>
                </div>
              </div>
            )}
            {activeProject === 2 && (
              <div className="project-modal-body">
                <p className="modal-lead">
                  A community-centered education initiative expanding
                  contextual, high-quality learning opportunities in Indonesia’s
                  under-resourced and remote communities.
                </p>
                <div className="modal-facts">
                  <div>
                    <small>MY ROLE</small>
                    <b>Co-initiator & Assistant Treasurer</b>
                  </div>
                  <div>
                    <small>SINCE</small>
                    <b>2025—present</b>
                  </div>
                  <div>
                    <small>COMMUNITY REACH</small>
                    <b>37+ young learners supported</b>
                  </div>
                </div>
                <div className="modal-detail-grid modal-three">
                  <article>
                    <h3>Purpose</h3>
                    <p>
                      Expand equitable education in Indonesia’s under-resourced
                      3T regions through locally relevant action.
                    </p>
                  </article>
                  <article>
                    <h3>Action</h3>
                    <p>
                      Support educators, strengthen learning spaces, mobilize
                      resources, and build lasting partnerships.
                    </p>
                  </article>
                  <article>
                    <h3>My contribution</h3>
                    <p>
                      Connect educator insight with program planning,
                      transparent budgeting, partnerships, and responsible
                      stewardship.
                    </p>
                  </article>
                </div>
                <article className="modal-feature">
                  <span>PROGRAM IN FOCUS</span>
                  <h3>PAUD Kasih Bunda · Babau</h3>
                  <p>
                    This early-childhood initiative in Kupang Timur brings
                    partners and community members together around teacher
                    support, learning resources, and stronger opportunities for
                    young children.
                  </p>
                  <div className="modal-chips">
                    <b>EARLY CHILDHOOD</b>
                    <b>TEACHER SUPPORT</b>
                    <b>LEARNING RESOURCES</b>
                    <b>PARTNERSHIP</b>
                  </div>
                </article>
                <div className="modal-resource-links">
                  <a
                    href="https://www.providea.org/blog/paragoncorp-providea-harapan-indonesia-untuk-paud-kasih-bunda-babau-kupang-timur-ntt"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read program story ↗
                  </a>
                  <a
                    href="https://www.providea.org/about"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    About Providea ↗
                  </a>
                  <a
                    href="https://www.providea.org/vision-mission"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Vision & mission ↗
                  </a>
                  <a
                    href="https://www.providea.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Official website ↗
                  </a>
                </div>
              </div>
            )}
            {activeProject === 3 && (
              <div className="project-modal-body">
                <div className="modal-section-intro jase-process-intro">
                  <span>MY PRODUCTION WORKFLOW</span>
                  <h3>
                    From words and music to a connected visual experience.
                  </h3>
                  <p>
                    I worked scene by scene, using each tool for a specific
                    purpose while making the final creative and editorial
                    decisions myself.
                  </p>
                </div>
                <div className="modal-detail-grid jase-workflow">
                  <article>
                    <span className="workflow-number">01</span>
                    <h3>Interpret the script and lyrics</h3>
                    <p>
                      I began with the script and the JASE Center song lyrics,
                      identifying the meaning, mood, key moments, characters,
                      setting, and learning message that each scene needed to
                      communicate.
                    </p>
                  </article>
                  <article>
                    <span className="workflow-number">02</span>
                    <h3>Visualize scenes with GPT</h3>
                    <p>
                      I used GPT to help translate the written ideas into
                      detailed visual directions for each scene. From those
                      directions, I created images that reflected the intended
                      story, atmosphere, and connection to the lyrics.
                    </p>
                  </article>
                  <article>
                    <span className="workflow-number">03</span>
                    <h3>Animate with multiple AI tools</h3>
                    <p>
                      I used Kling, Runway, and Luma AI to transform the still
                      scene images into video. I selected tools and outputs
                      based on the movement, camera feeling, character action,
                      and emotional tone required by each moment.
                    </p>
                  </article>
                  <article>
                    <span className="workflow-number">04</span>
                    <h3>Edit and connect every scene</h3>
                    <p>
                      I assembled the generated clips in Wondershare
                      video-editing software. I applied careful editorial
                      judgment to timing, transitions, continuity, rhythm, audio
                      alignment, and the visual connection between scenes so the
                      final video felt unified rather than like separate AI
                      clips.
                    </p>
                  </article>
                </div>
                <article className="modal-feature">
                  <span>CREATIVE JUDGMENT</span>
                  <h3>
                    AI supported the production; conscientious editing shaped
                    the story.
                  </h3>
                  <p>
                    The tools accelerated image and motion creation, but the
                    final quality depended on reviewing outputs, choosing the
                    strongest takes, revising inconsistent scenes, and paying
                    close attention to how one moment flowed into the next.
                  </p>
                  <div className="modal-chips">
                    <b>GPT VISUALIZATION</b>
                    <b>KLING</b>
                    <b>RUNWAY</b>
                    <b>LUMA AI</b>
                    <b>WONDERSHARE</b>
                  </div>
                </article>
                <article className="modal-feature">
                  <span>PROFESSIONAL PORTFOLIO & REFERENCE</span>
                  <h3>Work shared with permission.</h3>
                  <p>
                    The JASE Center confirmed that I may include designs created
                    during my internship in my professional portfolio and list
                    the Center as a professional reference for future
                    opportunities.
                  </p>
                </article>
              </div>
            )}
            {activeProject === 4 && (
              <div className="project-modal-body prototype-lab-modal">
                <div className="prototype-lab-heading">
                  <div>
                    <p className="kicker">PERSONAL PROTOTYPE LAB</p>
                    <h2>
                      Small observations.
                      <br />
                      <em>Working ideas.</em>
                    </h2>
                  </div>
                  <p>
                    This is my digital workbench: a space where I notice an
                    everyday friction, frame it as a design question, and build
                    something small enough to test. The goal is not technology
                    for its own sake, but a useful tool that can make an
                    experience clearer, easier, or more supportive.
                  </p>
                </div>
                <div className="lab-method" aria-label="My prototype method">
                  <div>
                    <b>01</b>
                    <span>Observe</span>
                    <p>
                      Notice a recurring need or friction in a real setting.
                    </p>
                  </div>
                  <i>→</i>
                  <div>
                    <b>02</b>
                    <span>Frame</span>
                    <p>Turn the observation into a focused design question.</p>
                  </div>
                  <i>→</i>
                  <div>
                    <b>03</b>
                    <span>Prototype</span>
                    <p>Build a simple interface to make the idea tangible.</p>
                  </div>
                  <i>→</i>
                  <div>
                    <b>04</b>
                    <span>Learn</span>
                    <p>
                      Use the result to reflect, revise, and decide what comes
                      next.
                    </p>
                  </div>
                </div>
                <div className="prototype-popup-apps">
                  <article className="live-product schoolneed-product">
                    <div className="product-window" aria-hidden="true">
                      <div>
                        <i></i>
                        <i></i>
                        <i></i>
                        <small>schoolneed.vercel.app</small>
                      </div>
                      <strong>
                        SCHOOL
                        <br />
                        NEED
                      </strong>
                      <span>Education needs → visible ideas</span>
                    </div>
                    <div className="live-product-copy">
                      <span>DEPLOYED EXPERIMENT · 01</span>
                      <h3>SchoolNeed</h3>
                      <p className="product-intro">{labApps[0].intro}</p>
                      <dl>
                        <div>
                          <dt>Starting point</dt>
                          <dd>{labApps[0].starting}</dd>
                        </div>
                        <div>
                          <dt>Design response</dt>
                          <dd>{labApps[0].response}</dd>
                        </div>
                        <div>
                          <dt>What I practiced</dt>
                          <dd>{labApps[0].practice}</dd>
                        </div>
                      </dl>
                      <button type="button" onClick={() => setActiveLabApp(0)}>
                        Launch SchoolNeed ↗
                      </button>
                    </div>
                  </article>
                  <article className="live-product lpdp-product">
                    <div className="product-window" aria-hidden="true">
                      <div>
                        <i></i>
                        <i></i>
                        <i></i>
                        <small>lpdp-iota.vercel.app</small>
                      </div>
                      <strong>
                        LPDP
                        <br />
                        PATH
                      </strong>
                      <span>Complex journey → clearer guidance</span>
                    </div>
                    <div className="live-product-copy">
                      <span>DEPLOYED EXPERIMENT · 02</span>
                      <h3>LPDP App</h3>
                      <p className="product-intro">{labApps[1].intro}</p>
                      <dl>
                        <div>
                          <dt>Starting point</dt>
                          <dd>{labApps[1].starting}</dd>
                        </div>
                        <div>
                          <dt>Design response</dt>
                          <dd>{labApps[1].response}</dd>
                        </div>
                        <div>
                          <dt>What I practiced</dt>
                          <dd>{labApps[1].practice}</dd>
                        </div>
                      </dl>
                      <button type="button" onClick={() => setActiveLabApp(1)}>
                        Launch the LPDP App ↗
                      </button>
                    </div>
                  </article>
                  <article className="live-product npl-product">
                    <div className="product-window" aria-hidden="true">
                      <div>
                        <i></i>
                        <i></i>
                        <i></i>
                        <small>npl-feedback-cviq.vercel.app</small>
                      </div>
                      <strong>
                        WONDERBOOK
                        <br />
                        ADVENTURES
                      </strong>
                      <span>Learning experience → meaningful response</span>
                    </div>
                    <div className="live-product-copy">
                      <span>DEPLOYED EXPERIMENT · 03</span>
                      <h3>WonderBook Adventures</h3>
                      <p className="product-intro">{labApps[2].intro}</p>
                      <dl>
                        <div>
                          <dt>Starting point</dt>
                          <dd>{labApps[2].starting}</dd>
                        </div>
                        <div>
                          <dt>Design response</dt>
                          <dd>{labApps[2].response}</dd>
                        </div>
                        <div>
                          <dt>What I practiced</dt>
                          <dd>{labApps[2].practice}</dd>
                        </div>
                      </dl>
                      <button type="button" onClick={() => setActiveLabApp(2)}>
                        Launch WonderBook Adventures ↗
                      </button>
                    </div>
                  </article>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      <div className="portfolio-profile" ref={profileStart} tabIndex={-1} inert={highlightsOpen}>
      <nav className="nav shell">
        <a
          className="monogram"
          href="#profile-carousel"
          onClick={() => setIntroSlide(0)}
        >
          TYR
        </a>
        <div className="navlinks">
          <a href="#ideas-made-tangible">Highlighted Projects</a>
          <a href="#experience">Experience</a>
          <a href="#vanderbilt-experience">Vanderbilt Experience &amp; Jobs</a>
          <a href="#education">Educational &amp; Professional Learning</a>
          <a href="#speaking">Speaking &amp; Webinars</a>
        </div>
        <a
          className="nav-cta"
          href="https://www.linkedin.com/in/tonciyasonrafael/"
          target="_blank"
          rel="noreferrer"
        >
          Let’s connect ↗
        </a>
      </nav>

      <div className="profile-carousel-wrap" id="profile-carousel">
        <div
          className="carousel-edge-controls"
          aria-label="Profile introduction carousel controls"
        >
          <button
            className="carousel-edge-left"
            onClick={() => setIntroSlide((introSlide + 3) % 4)}
            aria-label="Previous introduction slide"
          >
            ←
          </button>
          <button
            className="carousel-edge-right"
            onClick={() => setIntroSlide((introSlide + 1) % 4)}
            aria-label="Next introduction slide"
          >
            →
          </button>
        </div>

        <section
          className={`personal-hero shell carousel-slide profile-slide ${introSlide === 0 ? "active" : ""}`}
          id="home"
          aria-hidden={introSlide !== 0}
        >
          <div className="hero-main">
            <p className="kicker">
              EDUCATOR · LEARNING DESIGNER · DIGITAL EQUITY ADVOCATE
            </p>
            <h1>
              I design learning that helps people{" "}
              <em>see new possibilities.</em>
            </h1>
            <p className="hero-intro">
              I’m Tonci Y. Rafael, an Indonesian educator and learning designer
              with 6+ years of K–6 experience. I create equitable learning
              experiences that build computational thinking, creativity, and
              confident technology use.
            </p>
            <p className="hero-intro hero-intro-secondary">
              Today, I’m an LPDP Scholar in Vanderbilt’s M.Ed. in Innovative
              Design and Technology in Education—exploring AI, human-centered
              design, and learning technology.
            </p>
            <div className="hero-actions">
              <a className="button highlight-hero-link" href="#ideas-made-tangible">Explore my projects</a>
              <a className="inline" href="mailto:toncirafael@gmail.com">
                Get in touch →
              </a>
            </div>
          </div>
          <aside className="portrait-card">
            <div className="portrait-gallery portrait-single">
              <img
                className="portrait-primary"
                src="./profile-gallery/tonci-batik.webp"
                alt="Tonci Y. Rafael wearing an Indonesian batik shirt"
              />
              <span>EDUCATOR · LEARNING DESIGNER</span>
            </div>
            <div className="north-star-note">
              <span>MY NORTH STAR ✦</span>
              <p>
                Technology matters most when it gives learners—not just
                devices—more agency.
              </p>
              <small>Learning first. Always.</small>
            </div>
          </aside>
        </section>

        <section
          className={`about-detail shell carousel-slide about-slide ${introSlide === 1 ? "active" : ""}`}
          id="about"
          aria-hidden={introSlide !== 1}
        >
          <div className="about-intro">
            <div>
              <p className="kicker">A LITTLE MORE ABOUT ME</p>
              <h2>
                Built across classrooms, libraries, communities, and cultures.
              </h2>
            </div>
            <div className="about-copy">
              <p>
                I learned in Indonesian elementary classrooms that meaningful
                change begins with understanding people—not choosing a tool.
              </p>
              <p>
                That teacher-first perspective now guides my work in curriculum,
                AI-supported learning, and human-centered design.
              </p>
              <details className="story-details">
                <summary>
                  Read my longer journey <span>＋</span>
                </summary>
                <div>
                  <p>
                    I studied Primary Education at Pelita Harapan University
                    through a full merit scholarship and a dual-degree pathway
                    with Corban University.
                  </p>
                  <p>
                    From 2018 to 2025, I served as a homeroom teacher, ICT
                    teacher, librarian, class advisor, and language and civics
                    educator—supporting learners, families, and school
                    communities.
                  </p>
                </div>
              </details>
            </div>
          </div>
          <aside className="creative-practice">
            <div>
              <span>A CREATIVE PRACTICE I ENJOY</span>
              <h3>Observe. Question. Prototype.</h3>
            </div>
            <p>
              In my free time, I turn simple everyday observations into app and
              website prototypes. I explore how technology can support people in
              solving a real problem—then build a small, testable idea to learn
              what works.{" "}
              <a href="#ideas-made-tangible">Explore my prototype lab ↓</a>
            </p>
            <div
              className="creative-process"
              aria-label="My creative prototyping process"
            >
              <b>01 · Notice a need</b>
              <i>→</i>
              <b>02 · Imagine support</b>
              <i>→</i>
              <b>03 · Build &amp; learn</b>
            </div>
          </aside>
          <div className="journey-grid">
            <article>
              <span>01 · CLASSROOM</span>
              <h3>Teacher first</h3>
              <p>
                Six years of direct experience with learners, families, and
                curriculum.
              </p>
            </article>
            <article>
              <span>02 · DESIGN</span>
              <h3>Curious by design</h3>
              <p>
                From Scratch and coding to AI, accessibility, and user
                experience.
              </p>
            </article>
            <article>
              <span>03 · COMMUNITY</span>
              <h3>Rooted in service</h3>
              <p>
                Connecting learning, partnerships, and responsible stewardship.
              </p>
            </article>
          </div>
        </section>

        <section
          className={`contribution-section carousel-slide identities-slide ${introSlide === 2 ? "active" : ""}`}
          aria-hidden={introSlide !== 2}
        >
          <div className="shell">
            <div className="beliefs">
              <div>
                <p className="kicker pale">WHAT I BRING</p>
                <h2>
                  Four identities.
                  <br />
                  One practice.
                </h2>
              </div>
              <div className="belief-list">
                <div>
                  <b>Educator</b>
                  <p>I understand learning from the inside of the classroom.</p>
                </div>
                <div>
                  <b>Designer</b>
                  <p>
                    I turn needs and evidence into experiences that can be
                    tested and improved.
                  </p>
                </div>
                <div>
                  <b>Technologist</b>
                  <p>
                    I explore emerging tools with curiosity, responsibility, and
                    a learning-first mindset.
                  </p>
                </div>
                <div>
                  <b>Community builder</b>
                  <p>
                    I connect ideas, people, and resources around shared
                    educational purpose.
                  </p>
                </div>
              </div>
            </div>
            <div className="education-thread">
              <p>
                My current Vanderbilt work brings these identities together
                through learning sciences, human-centered design, educational
                technology, AI for learning, interactive prototyping, and
                iterative evaluation.
              </p>
              <span>
                M.Ed. IN INNOVATIVE DESIGN AND TECHNOLOGY IN EDUCATION ·
                EXPECTED 2027
              </span>
            </div>
          </div>
        </section>

        <section
          className={`contribution-section carousel-slide insight-slide ${introSlide === 3 ? "active" : ""}`}
          aria-hidden={introSlide !== 3}
        >
          <div className="shell">
            <div className="strengths">
              <div className="section-title">
                <p className="kicker pale">HOW I CONTRIBUTE</p>
                <h2>
                  Teacher insight.
                  <br />
                  <em>Designer mindset.</em>
                </h2>
              </div>
              <div className="strength-grid">
                {strengths.map((s) => (
                  <article key={s[0]}>
                    <span>{s[0]}</span>
                    <h3>{s[1]}</h3>
                    <p>{s[2]}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="experience" id="experience">
        <div className="shell exp-layout">
          <div className="exp-heading">
            <p className="kicker pale">EXPERIENCE</p>
            <h2>A career built in—and beyond—the classroom.</h2>
            <p>
              My experience connects K–6 computing, classroom leadership,
              information literacy, learning design, and community-based
              education.
            </p>
            <a
              className="linkedin-exp"
              href="https://www.linkedin.com/in/tonciyasonrafael/"
              target="_blank"
              rel="noreferrer"
            >
              View my LinkedIn profile ↗
            </a>
          </div>
          <div className="timeline">
            {experience.map((e, i) => (
              <article className={open === i ? "open" : ""} key={e.role}>
                <button onClick={() => setOpen(i)} aria-expanded={open === i}>
                  <span>{e.years}</span>
                  <div>
                    <h3>{e.role}</h3>
                    <p>{e.org}</p>
                  </div>
                  <b>{open === i ? "−" : "+"}</b>
                </button>
                {open === i && <div className="detail">{e.copy}</div>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="vanderbilt-work" id="vanderbilt-experience">
        <div className="shell">
          <div className="vanderbilt-work-heading">
            <div>
              <p className="kicker">VANDERBILT EXPERIENCE</p>
              <h2>Learning by contributing.</h2>
            </div>
            <p>
              Alongside my graduate studies, I support learning, youth
              programming, campus operations, and access to university resources
              through internships, volunteer research, and student employment.
            </p>
          </div>
          <div className="vanderbilt-work-grid">
            <article className="course-project-card sil-card">
              <span>GROUP COURSE PROJECT · FALL 2026</span>
              <h3>AI-Integrated Curriculum Design</h3>
              <h4>
                School for Independent Learners · Designing for Context
              </h4>
              <p>
                Our group is working with the School for Independent Learners
                in Los Altos, California, to develop a context-responsive
                approach for integrating AI into its teacher-created curriculum.
                The project considers teacher readiness, student AI literacy,
                responsible use, assessment, and meaningful integration across
                subject areas.
              </p>
              <div className="project-role">
                <b>My role · Resource Manager</b>
                <p>
                  I organize and manage the group’s research materials,
                  curriculum documents, interview evidence, and supporting
                  resources. I help the team connect stakeholder findings with
                  relevant frameworks and translate the evidence into practical
                  curriculum guidelines and project artifacts.
                </p>
              </div>
              <div className="work-tags">
                <b>AI literacy</b>
                <b>Curriculum design</b>
                <b>Resource management</b>
                <b>Responsible AI</b>
              </div>
            </article>
            <article className="course-project-card resource-guide-card">
              <span>GROUP COURSE PROJECT · FALL 2026</span>
              <h3>Early Childhood Resource Guide</h3>
              <h4>User Interface and Design · Vanderbilt University</h4>
              <p>
                Our group is designing a professional, accessible website and
                repository for early childhood educational resources. The
                platform will organize games, videos, links, PDFs, text files,
                and images for two potential audiences—children and
                researchers—while making it easy to add new resources as the
                collection grows.
              </p>
              <div className="project-role">
                <b>My role · Web Developer</b>
                <p>
                  I will help translate the group’s research, information
                  architecture, and interface decisions into a functional
                  website. My contribution will focus on responsive development,
                  accessible presentation for young learners, clear resource
                  organization, and a maintainable structure for future content.
                </p>
              </div>
              <div className="project-clients">
                <b>Project partners</b>
                <span>
                  Dr. Bethany Rittle-Johnson and David Golann, Peabody College
                </span>
              </div>
              <div className="work-tags">
                <b>Web development</b>
                <b>UI design</b>
                <b>Accessibility</b>
                <b>Information architecture</b>
              </div>
            </article>
            <article className="virl-card">
              <span>UPCOMING VOLUNTEER EXPERIENCE · FALL 2026</span>
              <h3>Volunteer Research Assistant</h3>
              <h4>Vanderbilt Implementation Research Lab</h4>
              <p className="virl-intro">
                I support research that examines how educational programs and
                practices are implemented and sustained across school and
                community settings.
              </p>
              <div className="virl-details">
                <div>
                  <b>Expected contribution</b>
                  <p>
                    Support literature synthesis, research organization, and the
                    development of practical learning resources.
                  </p>
                </div>
                <div>
                  <b>What I bring</b>
                  <p>
                    Elementary teaching experience, curriculum and computing
                    knowledge, cross-cultural awareness, and a commitment to
                    educational equity.
                  </p>
                </div>
                <div>
                  <b>My hope &amp; expectation</b>
                  <p>
                    Build implementation-research skills and learn how evidence
                    can become useful, adaptable, and sustainable educational
                    practice.
                  </p>
                </div>
              </div>
              <div className="work-tags">
                <b>Implementation science</b>
                <b>Research–practice partnerships</b>
                <b>Educational equity</b>
                <b>Learning design</b>
              </div>
            </article>
            <article>
              <span>STUDENT EMPLOYMENT · JUNE—JULY 2026</span>
              <h3>SAVY Classroom Assistant</h3>
              <h4>Vanderbilt University · Programs for Talented Youth</h4>
              <p>
                Supported K–2 learners by supervising students, assisting
                instructors, and helping classroom operations run smoothly. I
                contributed to logistics and classroom ecology while responding
                to students’ academic and socio-emotional needs in Coding &amp;
                Robotics and Civic Engineering.
              </p>
              <div className="work-tags">
                <b>Learning ecology</b>
                <b>Student support</b>
                <b>Classroom operations</b>
              </div>
            </article>
            <article>
              <span>INTERNSHIP · MAY—JULY 2026</span>
              <h3>AI Animation &amp; Educational Video Production Intern</h3>
              <h4>JASE Center · Nashville, Tennessee</h4>
              <p>
                Created engaging educational media for young learners through
                AI-powered animation, storytelling, and video production. I
                developed animated learning content, edited and assembled
                videos, synchronized voice-over and audio elements, and
                maintained visual consistency and educational quality throughout
                production. This experience complemented my M.Ed. studies in
                Innovative Design and Technology in Education at Vanderbilt
                University while strengthening my skills in AI-assisted content
                creation, educational media development, and scalable digital
                learning.
              </p>
              <div className="work-tags">
                <b>AI animation</b>
                <b>Video production</b>
                <b>Educational storytelling</b>
              </div>
            </article>
            <article className="rec-internship-card">
              <span>INTERNSHIP · 15 HOURS PER WEEK</span>
              <h3>Inventory &amp; Equipment Management Intern</h3>
              <h4>Vanderbilt Recreation &amp; Wellness Center</h4>
              <p>
                I support the development of a more organized, accessible, and
                sustainable inventory and equipment management system. My work
                combines on-site organization with the creation of a digital
                system that helps staff understand what equipment is available,
                where it is located, and how it can be tracked over time.
              </p>
              <ul className="rec-responsibilities">
                <li>Organize equipment, storage areas, and inventory on site.</li>
                <li>
                  Maintain accurate records of equipment, quantities, and
                  locations.
                </li>
                <li>
                  Develop location maps, labels, and visual tools that make
                  equipment easier to find.
                </li>
                <li>
                  Explore practical checkout, return, and accountability
                  procedures.
                </li>
                <li>
                  Document the system so future staff can understand and
                  maintain it.
                </li>
              </ul>
              <p className="rec-outcome">
                <b>Planned outcome:</b> a functional framework combining
                physical organization, digital inventory, clear location
                mapping, and sustainable procedures.
              </p>
              <div className="work-tags">
                <b>Inventory systems</b>
                <b>Location mapping</b>
                <b>Process design</b>
                <b>Documentation</b>
              </div>
            </article>
            <article>
              <span>STUDENT EMPLOYMENT · JANUARY—MAY 2026</span>
              <h3>Circulation Student Assistant</h3>
              <h4>Logistics &amp; Access Services · Central Library</h4>
              <p>
                Serve as a welcoming first point of contact by staffing the
                circulation desk, assisting patrons in person and by phone,
                locating resources in the library database, and checking
                materials in and out. I provide basic printer and copier
                troubleshooting, route specialized questions to the appropriate
                library unit, and contribute to special departmental projects.
                My collection and logistics responsibilities include sorting,
                shelving, retrieving, shifting, and straightening materials;
                fulfilling patron requests; collecting items from book-return
                locations; and maintaining accurate, accessible stacks. I manage
                my schedule through SubItUp, arrive prepared and on time,
                communicate proactively with supervisors, and follow Logistics
                &amp; Access Services procedures throughout each shift.
              </p>
              <div className="work-tags">
                <b>Circulation services</b>
                <b>Patron support</b>
                <b>Collection logistics</b>
                <b>Basic technology support</b>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="education shell" id="education">
        <div className="education-heading">
          <div>
            <p className="kicker">EDUCATION &amp; PROFESSIONAL LEARNING</p>
            <h2>
              One learning journey.
              <br />
              <em>Three ways I grew.</em>
            </h2>
          </div>
          <p>
            My pathway connects classroom craft, internationally grounded
            computing pedagogy, and the design of future-facing learning
            environments.
          </p>
        </div>
        <div
          className="learning-fishbone"
          aria-label="Tonci Rafael's education and professional learning journey"
        >
          <div className="fishbone-spine" aria-hidden="true">
            <i></i>
          </div>
          <article className="learning-node undergraduate">
            <div className="node-marker">01</div>
            <div className="node-copy">
              <span>2014—2018 · UNDERGRADUATE</span>
              <h3>Primary Education</h3>
              <h4>Universitas Pelita Harapan × Corban University</h4>
              <p>
                A dual-degree teacher-preparation pathway awarding an Indonesian{" "}
                <strong>S.Pd.</strong> and a U.S. <strong>B.Ed.</strong>,
                grounded in elementary pedagogy, curriculum, assessment,
                classroom practice, and service.
              </p>
              <ul>
                <li>Teaching practice</li>
                <li>Curriculum &amp; assessment</li>
                <li>Cross-cultural preparation</li>
              </ul>
              <div className="recognition-pill">
                100% merit-based scholarship
              </div>
              <a
                href="https://www.corban.edu/global-engagement/indonesia-partnerships/"
                target="_blank"
                rel="noreferrer"
              >
                Explore the UPH–Corban partnership ↗
              </a>
            </div>
          </article>
          <article className="learning-node cambridge">
            <div className="node-marker">02</div>
            <div className="node-copy">
              <span>2024 · PROFESSIONAL DEVELOPMENT</span>
              <h3>Cambridge Primary Computing (0059)</h3>
              <h4>Cambridge International Education</h4>
              <p>
                A <strong>certificated professional-development course</strong>{" "}
                for implementing Cambridge Primary Computing—not a general
                teaching licence.
              </p>
              <div className="cambridge-assessment">
                <b>What I strengthened</b>
                <ol>
                  <li>Curriculum &amp; objectives</li>
                  <li>Success criteria</li>
                  <li>Planning &amp; formative assessment</li>
                  <li>Resources &amp; learning activities</li>
                </ol>
                <p>
                  Completed through Cambridge’s course requirements with
                  guidance from experienced Cambridge trainers.
                </p>
              </div>
              <a
                href="https://www.cambridgeinternational.org/support-and-training-for-schools/professional-development/syllabus-specific-courses/introduction-courses/online-introduction-courses/"
                target="_blank"
                rel="noreferrer"
              >
                View the official course structure ↗
              </a>
            </div>
          </article>
          <article className="learning-node masters">
            <div className="node-marker">03</div>
            <div className="node-copy">
              <span>2025—2027 · MASTER OF EDUCATION</span>
              <h3>Innovative Design &amp; Technology in Education</h3>
              <h4>Vanderbilt University · Peabody College</h4>
              <p>
                The 33-credit residential <strong>IDeaTE M.Ed.</strong> combines
                learning theory, human-centered design, analytics, AI, an
                internship, and a real-world capstone.
              </p>
              <div className="ideate-cores">
                <span>
                  <b>LEARN</b>Learning theory
                </span>
                <span>
                  <b>DESIGN</b>Human-centered experiences
                </span>
                <span>
                  <b>ANALYZE</b>Evidence &amp; iteration
                </span>
              </div>
              <div className="recognition-pill">
                LPDP Scholar · Fully funded
              </div>
              <a
                href="https://peabody.vanderbilt.edu/academics/masters-programs/innovative-design-and-technology-in-education/"
                target="_blank"
                rel="noreferrer"
              >
                Explore Vanderbilt’s IDeaTE M.Ed. ↗
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="computing-young" id="computing">
        <div className="shell computing-layout">
          <div className="computing-story">
            <p className="kicker">COMPUTING FOR YOUNG LEARNERS</p>
            <h2>From technology users to confident creators.</h2>
            <p className="computing-lead">
              Accessible learning experiences that connect computational
              thinking, creativity, and responsible participation.
            </p>
            <div className="computing-pillars">
              <article>
                <span>01</span>
                <div>
                  <h3>Think</h3>
                  <p>
                    Break challenges into parts, spot patterns, plan, and test.
                  </p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>Create</h3>
                  <p>
                    Make stories, animations, games, and cross-subject projects.
                  </p>
                </div>
              </article>
              <article>
                <span>03</span>
                <div>
                  <h3>Participate</h3>
                  <p>
                    Practice safety, digital citizenship, and thoughtful
                    communication.
                  </p>
                </div>
              </article>
            </div>
          </div>
          <aside className="instagram-card">
            <div className="instagram-top">
              <div className="instagram-avatar">RBT</div>
              <div>
                <strong>rumahbelajarteknologi</strong>
                <span>Digital learning initiative</span>
              </div>
              <i>•••</i>
            </div>
            <div className="instagram-visual">
              <div className="pixel-grid">
                <b></b>
                <b></b>
                <b></b>
                <b></b>
                <b></b>
                <b></b>
                <b></b>
                <b></b>
                <b></b>
              </div>
              <div className="instagram-message">
                <small>LEARN · CREATE · SHARE</small>
                <h3>
                  Rumah Belajar
                  <br />
                  Teknologi
                </h3>
                <p>Technology can become a doorway to curiosity.</p>
              </div>
            </div>
            <div className="instagram-actions">
              <span>♡</span>
              <span>◯</span>
              <span>⌁</span>
              <b>▱</b>
            </div>
            <div className="instagram-caption">
              <p>
                <strong>@rumahbelajarteknologi</strong> Membangun literasi
                digital dan memperkenalkan teknologi melalui learning content
                that is practical, welcoming, and relevant.
              </p>
              <a
                href="https://www.instagram.com/rumahbelajarteknologi/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Rumah Belajar Teknologi on Instagram"
              >
                Follow the learning journey on Instagram ↗
              </a>
            </div>
          </aside>
        </div>
        <div className="shell literacy-project">
          <div className="literacy-project-copy">
            <span>FEATURED RESOURCE · DIGITAL LITERACIES</span>
            <h3>Digital Literacy Curriculum</h3>
            <p>
              Designed for students in Grades 4–6, this practical curriculum
              extends my Computing for Young Learners work into a broader
              digital-literacy pathway. It supports learners as they engage with
              technology thoughtfully, safely, creatively, and with purpose.
            </p>
            <div className="literacy-meta">
              <div>
                <small>GRADE LEVEL</small>
                <b>Grades 4–6 · Upper elementary</b>
              </div>
              <div>
                <small>FOCUS</small>
                <b>Digital literacy for young learners</b>
              </div>
              <div>
                <small>FORMAT</small>
                <b>Interactive curriculum resource</b>
              </div>
              <div>
                <small>CONNECTION</small>
                <b>Rumah Belajar Teknologi</b>
              </div>
            </div>
            <a
              href="https://kurikulum-literasi-digit-d6gzgq6.gamma.site/"
              target="_blank"
              rel="noreferrer"
            >
              Open the full digital literacy curriculum ↗
            </a>
          </div>
          <a
            className="literacy-embed"
            href="https://kurikulum-literasi-digit-d6gzgq6.gamma.site/"
            target="_blank"
            rel="noreferrer"
            aria-label="Open Digital Literacy Curriculum"
          >
            <div className="literacy-browser-bar">
              <i></i>
              <i></i>
              <i></i>
              <span>Digital Literacy Curriculum · Grades 4–6</span>
              <b>↗</b>
            </div>
            <div className="literacy-cover">
              <span>RUMAH BELAJAR TEKNOLOGI · GRADES 4–6</span>
              <h4>
                Digital Literacy
                <br />
                <em>Curriculum</em>
              </h4>
              <p>
                An upper-elementary learning resource for navigating,
                understanding, and creating in a digital world.
              </p>
              <div className="literacy-path">
                <b>THINK</b>
                <i>→</i>
                <b>EXPLORE</b>
                <i>→</i>
                <b>CREATE</b>
                <i>→</i>
                <b>REFLECT</b>
              </div>
              <small>OPEN THE INTERACTIVE CURRICULUM ↗</small>
            </div>
          </a>
        </div>
        <div className="shell computing-footer">
          <span>SCRATCH &amp; BEGINNER CODING</span>
          <i>✦</i>
          <span>DIGITAL LITERACY</span>
          <i>✦</i>
          <span>COMPUTATIONAL THINKING</span>
          <i>✦</i>
          <span>CREATIVE TECHNOLOGY</span>
        </div>
      </section>

      <section className="wonderbook shell" id="wonderbook">
        <div>
          <p className="kicker">FEATURED CASE STUDY</p>
          <h2>WonderBook Adventures</h2>
          <p>
            A connected learning journey for children and library staff—designed
            through observation, interviews, prototyping, and testing.
          </p>
          <button
            className="case-toggle"
            onClick={() => setCaseExpanded(!caseExpanded)}
            aria-expanded={caseExpanded}
          >
            {caseExpanded
              ? "Hide full case study ↑"
              : "Explore the full case study ↓"}
          </button>
        </div>
        <div className="project-facts">
          <div>
            <span>CONTEXT</span>
            <b>
              Nashville Public Library
              <br />
              Children’s Area
            </b>
          </div>
          <div>
            <span>MY ROLE</span>
            <b>
              Researcher, designer
              <br />& evaluator
            </b>
          </div>
          <div>
            <span>OUTCOME</span>
            <b>
              Connected activities,
              <br />
              feedback & progress
            </b>
          </div>
        </div>
        <div className="wonderbook-intro-video">
          <div className="intro-video-copy">
            <span>60-SECOND INTRODUCTION</span>
            <h3>Meet the experience.</h3>
            <p>Start with the idea, atmosphere, and child-centered purpose.</p>
            <a
              href="https://youtu.be/833hltoCFD8"
              target="_blank"
              rel="noreferrer"
            >
              Open on YouTube ↗
            </a>
          </div>
          <div className="intro-video-frame">
            <iframe
              src="https://www.youtube.com/embed/833hltoCFD8"
              title="WonderBook Adventures introduction video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {caseExpanded && (
        <>
          <section className="case-dark">
            <div className="shell">
              <div className="case-heading">
                <div>
                  <p className="kicker pale">THE DESIGN CHALLENGE</p>
                  <h2>Support both sides of the library experience.</h2>
                </div>
                <p>
                  The research revealed a sociotechnical challenge: children
                  needed clearer entry points, meaningful progression, and
                  feedback, while staff needed simpler tracking and fewer
                  repetitive administrative tasks.
                </p>
              </div>
              <div className="dual-grid">
                <article>
                  <span>FRONT STAGE · CHILDREN & FAMILIES</span>
                  <h3>Engagement without continuity</h3>
                  <p>
                    Activities were inviting and varied, but often remained
                    standalone experiences. Existing trackers made completion
                    visible without helping children reflect or progress.
                  </p>
                </article>
                <article>
                  <span>BACKSTAGE · LIBRARY STAFF</span>
                  <h3>Facilitation with friction</h3>
                  <p>
                    Staff balanced child support with paper forms, participation
                    logs, repeated explanations, and information
                    management—limiting time and scalability.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="solution shell">
            <div className="case-heading light-heading">
              <div>
                <p className="kicker">THE SOLUTION</p>
                <h2>
                  A flexible system for exploring, reflecting, and returning.
                </h2>
              </div>
              <p>
                WonderBook Adventures connects the digital and physical library
                through structured pathways, lightweight guidance, visible
                progress, and staff-controlled workflows.
              </p>
            </div>
            <div className="solution-grid">
              <article>
                <b>01</b>
                <span>Flexible entry</span>
                <p>
                  Library ID or guest access removes barriers for first-time
                  children and families.
                </p>
              </article>
              <article>
                <b>02</b>
                <span>Accessible setup</span>
                <p>
                  Language choice, visual navigation, larger touch targets, and
                  planned text-to-speech support diverse learners.
                </p>
              </article>
              <article>
                <b>03</b>
                <span>Activity journeys</span>
                <p>
                  Children choose activities, submit or confirm completion,
                  receive feedback, and discover a meaningful next step.
                </p>
              </article>
              <article>
                <b>04</b>
                <span>Progress & recognition</span>
                <p>
                  An Adventure Board, certificates, and lightweight tokens make
                  progress visible without turning the library into a
                  competitive space.
                </p>
              </article>
              <article>
                <b>05</b>
                <span>AI activity guide</span>
                <p>
                  A friendly chatbot offers prompts and hints—not answers—when
                  staff are not immediately available.
                </p>
              </article>
              <article>
                <b>06</b>
                <span>Staff operations</span>
                <p>
                  A staff portal centralizes participation, progress, events,
                  rewards, and reporting to reduce manual work.
                </p>
              </article>
            </div>
          </section>

          <section className="iterations">
            <div className="shell iteration-grid">
              <div>
                <p className="kicker pale">ITERATION & EVALUATION</p>
                <h2>Feedback changed the product—not just the polish.</h2>
                <p>
                  Testing with Nashville Public Library staff, classmates in
                  education and design, and a Peabody Library practitioner
                  challenged assumptions about devices, language, privacy, staff
                  capacity, and younger children.
                </p>
              </div>
              <div className="iteration-list">
                <article>
                  <b>01</b>
                  <div>
                    <h3>Clarify the purpose</h3>
                    <p>
                      Reframed the goal from generic motivation to meaningful,
                      continuous engagement across library activities.
                    </p>
                  </div>
                </article>
                <article>
                  <b>02</b>
                  <div>
                    <h3>Design across devices</h3>
                    <p>
                      Moved toward responsive kiosk, desktop, tablet, and
                      caregiver-mobile experiences instead of one generic flow.
                    </p>
                  </div>
                </article>
                <article>
                  <b>03</b>
                  <div>
                    <h3>Deepen feedback</h3>
                    <p>
                      Changed feedback from simple praise to a learning
                      structure: overall summary, strengths, improvement areas,
                      and next challenge.
                    </p>
                  </div>
                </article>
                <article>
                  <b>04</b>
                  <div>
                    <h3>Reduce barriers</h3>
                    <p>
                      Strengthened multilingual consistency, guest access,
                      visual navigation, and simpler YES/NO completion for
                      younger learners.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="prototype-showcase shell">
            <div className="prototype-heading">
              <p className="kicker">EXPLORE THE PROTOTYPE</p>
              <h2>See WonderBook Adventures in action.</h2>
              <p>
                Move from the story behind the idea to the experience itself.
                Watch the walkthrough, try the working product, or follow the
                original design flow in Figma.
              </p>
            </div>
            <article className="prototype-panel">
              <div className="prototype-copy">
                <span>01 · WATCH THE DEMO</span>
                <h3>A guided tour of the experience.</h3>
                <p>
                  See how children discover activities, record their progress,
                  receive feedback, and choose what to explore next.
                </p>
                <a
                  href="https://youtu.be/s2kwXTpueTA"
                  target="_blank"
                  rel="noreferrer"
                >
                  Watch on YouTube ↗
                </a>
              </div>
              <div className="prototype-video">
                <iframe
                  src="https://www.youtube.com/embed/s2kwXTpueTA"
                  title="WonderBook Adventures prototype demonstration"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </article>
            <article className="prototype-panel prototype-panel-light">
              <div className="prototype-copy">
                <span>02 · TRY THE WORKING PROTOTYPE</span>
                <h3>Step into WonderBook Adventures.</h3>
                <p>
                  Open the functional web prototype and experience the
                  child-centered journey—from choosing an activity to making
                  progress visible.
                </p>
                <a
                  href="https://npl-feedback-aow5.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Launch app prototype ↗
                </a>
              </div>
              <div className="prototype-app-preview" aria-hidden="true">
                <div className="prototype-browser">
                  <div className="prototype-browser-bar">
                    <i></i>
                    <i></i>
                    <i></i>
                    <small>wonderbook adventures</small>
                  </div>
                  <div className="prototype-app-body">
                    <span>WELCOME, EXPLORER!</span>
                    <h4>
                      Where will your
                      <br />
                      adventure begin?
                    </h4>
                    <div className="prototype-worlds">
                      <b>
                        📚<em>Read</em>
                      </b>
                      <b>
                        🎨<em>Create</em>
                      </b>
                      <b>
                        🔎<em>Explore</em>
                      </b>
                    </div>
                    <div className="prototype-progress">
                      <small>YOUR ADVENTURE</small>
                      <i>
                        <b></b>
                      </i>
                      <span>3 activities completed</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="prototype-panel prototype-panel-figma">
              <div className="prototype-copy">
                <span>03 · EXPLORE THE FIGMA PROTOTYPE</span>
                <h3>Follow the design from screen to screen.</h3>
                <p>
                  Explore the interactive design flow that shaped the
                  navigation, activity journey, feedback experience, and
                  Adventure Board.
                </p>
                <a
                  href="https://www.figma.com/proto/bBf3VJVTPhqKL6o882rom3/Nashville-Public-Library--Children-Area-Feedback?node-id=0-1&t=rf5w2vCKMprxdTu3-1"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Figma prototype ↗
                </a>
              </div>
              <div className="figma-flow" aria-hidden="true">
                <div className="figma-toolbar">
                  <span>WonderBook Adventures</span>
                  <b>Present ▶</b>
                </div>
                <div className="figma-canvas">
                  <div className="figma-screen screen-one">
                    <small>WELCOME</small>
                    <strong>Choose your path</strong>
                    <i>📚</i>
                  </div>
                  <span>→</span>
                  <div className="figma-screen screen-two">
                    <small>ACTIVITY</small>
                    <strong>Make &amp; explore</strong>
                    <i>🎨</i>
                  </div>
                  <span>→</span>
                  <div className="figma-screen screen-three">
                    <small>PROGRESS</small>
                    <strong>Adventure Board</strong>
                    <i>★</i>
                  </div>
                </div>
              </div>
            </article>
          </section>
        </>
      )}

      <section className="providea" id="providea">
        <div className="shell">
          <div className="providea-hero">
            <div>
              <p className="kicker pale">COMMUNITY IMPACT · INDONESIA</p>
              <h2>Providea Harapan Indonesia</h2>
              <p className="providea-lead">
                Equitable education, shaped with communities.
              </p>
            </div>
            <div className="role-card">
              <span>MY ROLE · 2025—PRESENT</span>
              <h3>
                Co-initiator &<br />
                Assistant Treasurer
              </h3>
              <p>
                Program direction, partnerships, planning, and responsible
                financial stewardship.
              </p>
            </div>
          </div>
          <div className="providea-story">
            <div>
              <span className="section-index">01</span>
              <h3>Purpose</h3>
              <p>
                Expand contextual, high-quality education in Indonesia’s
                under-resourced 3T regions.
              </p>
            </div>
            <div>
              <span className="section-index">02</span>
              <h3>Action</h3>
              <p>
                Support educators, strengthen learning spaces, mobilize
                resources, and build lasting partnerships.
              </p>
            </div>
            <div>
              <span className="section-index">03</span>
              <h3>My contribution</h3>
              <p>
                Connect educator insight with transparent budgeting and
                responsible program planning.
              </p>
            </div>
          </div>
          <div className="providea-program">
            <div className="program-visual">
              <div className="sun">☀</div>
              <strong>37+</strong>
              <span>
                young learners supported through early-childhood initiatives
              </span>
            </div>
            <div>
              <p className="kicker">PROGRAM IN FOCUS</p>
              <h3>PAUD Kasih Bunda · Babau</h3>
              <p>
                Providea’s work with PAUD Kasih Bunda in Babau, Kupang Timur,
                reflects its community-centered approach. The initiative brings
                attention to early-childhood learning needs and creates pathways
                for partners—including ParagonCorp—to contribute to the school
                community.
              </p>
              <div className="focus-tags">
                <span>Early childhood education</span>
                <span>Teacher support</span>
                <span>Learning resources</span>
                <span>Community partnership</span>
              </div>
              <a
                href="https://www.providea.org/blog/paragoncorp-providea-harapan-indonesia-untuk-paud-kasih-bunda-babau-kupang-timur-ntt"
                target="_blank"
                rel="noreferrer"
              >
                Read the official program story ↗
              </a>
            </div>
          </div>
          <div className="providea-quote">
            <p>
              “I see Providea as a bridge—connecting community knowledge,
              responsible partnership, and learning opportunities that children
              can truly feel.”
            </p>
            <span>TONCI YASON RAFAEL · CO-INITIATOR</span>
          </div>
          <div className="providea-links">
            <a
              href="https://www.providea.org/about"
              target="_blank"
              rel="noreferrer"
            >
              About Providea ↗
            </a>
            <a
              href="https://www.providea.org/vision-mission"
              target="_blank"
              rel="noreferrer"
            >
              Vision & mission ↗
            </a>
            <a
              href="https://www.providea.org/"
              target="_blank"
              rel="noreferrer"
            >
              Visit official website ↗
            </a>
          </div>
        </div>
      </section>

      <section className="speaking" id="speaking">
        <div className="shell">
          <div className="speaking-heading">
            <div>
              <p className="kicker">SPEAKING & WEBINARS</p>
              <h2>Sharing ideas with educators beyond my classroom.</h2>
            </div>
            <p>
              I speak with teachers and education communities about coding,
              artificial intelligence, digital learning, and practical ways to
              turn emerging technology into meaningful classroom experiences.
            </p>
          </div>
          <div className="video-grid">
            <article>
              <div className="video-frame">
                <iframe
                  src="https://www.youtube.com/embed/gpDUtDxRfV8"
                  title="Learning Coding for Beginner Teachers webinar"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="video-copy">
                <span>DIGITAL ERA LEARNING · WEBINAR</span>
                <h3>Learning Coding for Beginner Teachers</h3>
                <p>
                  A practical introduction for educators beginning their coding
                  journey, connecting foundational concepts with accessible
                  approaches for classroom learning.
                </p>
              </div>
            </article>
            <article>
              <div className="video-frame">
                <iframe
                  src="https://www.youtube.com/embed/sXdXlgQ05N4"
                  title="Digital Educational Creation webinar"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="video-copy">
                <span>PROVIDEA HARAPAN INDONESIA · WEBINAR</span>
                <h3>
                  Digital Educational Creation: Creating and Innovating with AI
                </h3>
                <p>
                  A session on using AI as a creative partner in
                  education—supporting educators as they design digital content,
                  experiment responsibly, and build relevant learning
                  experiences.
                </p>
              </div>
            </article>
            <article>
              <div className="video-frame">
                <iframe
                  src="https://www.youtube.com/embed/zpJhRbRJjaM"
                  title="Introduction to Coding in Educational Settings"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="video-copy">
                <span>DIGITAL ERA LEARNING · TRAINING DAY 1 · JUNE 2025</span>
                <h3>Introduction to Coding in Educational Settings</h3>
                <p>
                  The opening session of a national educator-training series,
                  introducing why coding matters in schools and how teachers can
                  begin connecting computational thinking with learning.
                </p>
              </div>
            </article>
            <article>
              <div className="video-frame">
                <iframe
                  src="https://www.youtube.com/embed/t5ZVtkmIu_0?start=12"
                  title="Coding in Educational Settings webinar"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="video-copy">
                <span>CODING EDUCATION · WEBINAR</span>
                <h3>Coding in Educational Settings</h3>
                <p>
                  A practical educator webinar exploring how coding can be
                  introduced meaningfully in educational settings and connected
                  with classroom learning.
                </p>
              </div>
            </article>
          </div>
          <div className="speaker-topics">
            <span>CODING EDUCATION</span>
            <i>✦</i>
            <span>AI FOR LEARNING</span>
            <i>✦</i>
            <span>DIGITAL LITERACY</span>
            <i>✦</i>
            <span>TEACHER DEVELOPMENT</span>
          </div>
        </div>
      </section>

      <section className="skills">
        <div className="shell skills-row">
          <p>Curriculum Design</p>
          <i>✦</i>
          <p>Computational Thinking</p>
          <i>✦</i>
          <p>Storytelling</p>
          <i>✦</i>
          <p>Video Editing</p>
          <i>✦</i>
          <p>Scratch</p>
          <i>✦</i>
          <p>Canva</p>
        </div>
      </section>

      <footer id="contact">
        <div className="shell footer-top">
          <div>
            <p className="kicker pale">LET’S BUILD SOMETHING MEANINGFUL</p>
            <h2>
              Have a learning challenge?
              <br />
              <em>I’d love to hear it.</em>
            </h2>
          </div>
          <div className="contact-links">
            <a href="mailto:toncirafael@gmail.com">toncirafael@gmail.com ↗</a>
            <a href="https://linkedin.com/in/tonciyasonrafael">LinkedIn ↗</a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© 2026 Tonci Yason Rafael</span>
          <span>Educator · Learning Designer · Community Builder</span>
        </div>
      </footer>
      </div>
    </main>
  );
}
