"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './ExecutiveDossier.module.css';

const metrics = [
  { value: '25+', label: 'Years across people, services & community delivery' },
  { value: '£850k+', label: 'Continuation funding contributed to across three years' },
  { value: '379', label: 'Participants supported annually by the scaled CERT model' },
  { value: '9', label: 'Partner organisations in the original multi-agency pilot' },
];

const caseStudies = [
 { organisation: 'CERT · Service transformation',
   challenge: 'Turn a nine-partner employability and wellbeing pilot into a regional delivery model.',
   contribution: 'Led the pilot and operational rollout, including safeguarding, risk, performance and reporting to the Chair and Board.',
   outcome: 'Contributed to more than £850k in continuation funding over three years through bids, outcome evidence, funding reports and coordinated delivery.' },
 { organisation: 'Lifelink · Service continuity',
   challenge: 'Keep wellbeing support available as services and delivery arrangements changed during COVID-19.',
   contribution: 'Designed and rolled out the wellbeing portfolio, trained colleagues and helped introduce online delivery through Teams and Zoom.',
   outcome: 'Moved wellbeing delivery online during COVID-19 and trained colleagues and practitioners to support continuity of service.' },
 { organisation: 'Kelloch · Digital service design',
   challenge: 'Make practical workforce and employment resources more accessible to third-sector teams and jobseekers.',
   contribution: 'Independently built and maintained Third Sector Talent Network, CV Studio, the Learning Hub and related resources.',
   outcome: 'Built and published a suite of free, practical resources for third-sector organisations and professionals.' },
];

const leadershipAreas = [
  'Service operations',
  'People leadership',
  'Workforce development',
  'Partnerships',
  'Governance reporting',
  'Safeguarding & risk',
  'Funding & sustainability',
  'Digital improvement',
];

const boardEvidence = [
  'Reported directly to Chairs, boards and trustees on safeguarding, risk, performance and delivery.',
  'Took a paper concept through pilot, implementation and scaled regional service delivery.',
  'Built working relationships across councils, NHS bodies, schools, police, prisons and third-sector partners.',
  'Promoted into senior operational roles within one year at both CERT and Lifelink.',
];

const roles = [
  {
    period: '2024 — PRESENT',
    title: 'Founder & Lead',
    organisation: 'Kelloch',
    summary:
      'Run Kelloch alongside employment, supporting charities, CICs and social enterprises with workforce resources, funding information, workshops and practical guidance on service and organisational improvement.',
    evidence: [
      'Develop workshops, consultancy and guidance covering people development, service and project design, recruitment and workforce decisions.',
      'Developed Third Sector Talent Network, a consent-led recruitment initiative designed to connect organisations with suitable candidates without traditional recruitment fees.',
      'Manage the website, digital resources, communications, stakeholder relationships, finance and day-to-day operations independently.',
    ],
  },
  {
    period: '2024 — PRESENT',
    title: 'Clinical Logistics Operations Lead (Lead Driver)',
    organisation: 'Sciensus',
    summary:
      'A frontline operational leadership role within a highly regulated healthcare environment, combining daily operational coordination, colleague support, regulatory compliance and hands-on clinical logistics delivery. Responsible for supporting safe, reliable and time-critical services where operational decisions directly affect patient care.',
    evidence: [
      'Coordinate daily operational requirements, shift arrangements and route cover to maintain service continuity.',
      'Provide day-to-day leadership and guidance to colleagues, reinforcing operational procedures, compliance requirements and service standards.',
      'Complete operational compliance checks, maintain audit-ready records and identify and escalate risks, defects and service issues.',
      'Support the safe and compliant operation of the depot and vehicle fleet, maintaining high standards of workplace and road safety.',
      'Maintain up-to-date knowledge of relevant legislation, healthcare regulations and operational procedures through continuous professional development.',
      'Combine hands-on clinical logistics delivery with practical operational leadership, responding to frontline challenges and maintaining the integrity of the clinical supply chain.',
    ],
  },
  {
    period: '2022 — 2024',
    title: 'Operations Manager',
    organisation: 'CERT · Clackmannanshire Economic Regeneration Trust',
    summary:
      `Promoted from Project Manager within one year. Reported directly to the Chair and Board while redesigning and implementing CERT’s employability and wellbeing programme from paper concept into a scaled regional service.`,
    evidence: [
      'Led the original nine-partner pilot and converted learning into full operational delivery.',
      'Built the model to support 379 participants annually.',
      'Contributed to more than £850k in continuation funding across three years.',
      'Led safeguarding, risk governance, trustee reporting, budgets, performance and service improvement.',
    ],
  },
  {
    period: '2020 — 2022',
    title: 'Service Manager',
    organisation: 'Lifelink',
    summary:
      'Promoted from Assistant Manager within one year and joined a four-person Senior Management Team, with responsibility for a defined Glasgow service area covering school-based and therapeutic wellbeing services.',
    evidence: [
      'Oversaw commissioned service performance, practitioner coordination, safeguarding and quality standards.',
      'Designed and rolled out the wellbeing portfolio and trained the wider delivery team.',
      'Led the move to online wellbeing delivery during COVID-19 using Teams and Zoom.',
      'Coordinated commissioned wellbeing services with a practitioner workforce that varied with demand, maintaining attention to quality, safeguarding and continuity.',
    ],
  },
  {
    period: '2000 — 2020',
    title: 'Earlier leadership, employability & community delivery',
    organisation: 'Citizens Advice, Holistic Enterprises & community programmes',
    summary:
      'Leadership, advisory, facilitation and delivery roles across community development, employability, volunteering, Citizens Advice, justice and youth programmes.',
    evidence: [
      'Established Holistic Enterprises Scotland and designed training, employability, wellbeing and youth-development programmes.',
      'Managed the Citizens Advice Bureau Youth Reachout Project for 14–25 year olds, combining advice, advocacy, outreach, workshops and staff and volunteer coordination.',
      'Worked as Regional Support Manager & Training Officer across Citizens Advice bureaux, providing second-tier support on complex advice, adviser training, service development and partnership work.',
      'Delivered prison-based employability, mentoring and personal-development programmes including HM Polmont.',
      'Supported governance, safeguarding, volunteering, advice and employability work across community organisations.',
      'Built long-term partnerships with schools, councils, police, prisons, social services and local organisations.',
    ],
  },
];

const qualifications = [
  { name: 'SVQ Level 5 Learning & Development', level: 'SCQF 11' },
  { name: 'SVQ Level 4 Mentoring & Leadership', level: 'SCQF 10' },
  { name: 'SVQ Level 4 Advice & Guidance', level: 'Citizens Advice Bureau' },
  { name: 'Complex & Specialist Adviser Training', level: 'Citizens Advice Bureau' },
  { name: 'CAS Specialist Management Training', level: 'Citizens Advice Scotland' },
  { name: 'HND Community Arts', level: 'HND' },
  { name: 'Trauma-Informed Practice Facilitator', level: 'Professional' },
  { name: 'Mental Health First Aid Instructor', level: 'Instructor' },
];

const digitalSkills = [
  'Website development & online service design',
  'React & TypeScript working knowledge',
  'AI & automation',
  'Adobe Creative Suite',
  'Professional photography & visual storytelling',
  'Digital content & audience communication',
];

const nav = [
  ['#brief', 'Profile'],
  ['#evidence', 'Evidence'],
  ['#career', 'Career'],
  ['#credentials', 'Credentials'],
] as const;

export function ExecutiveDossierApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('brief');
  const pageRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuCloseRef = useRef<HTMLButtonElement | null>(null);
  const menuOverlayRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = 'true';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) node.dataset.visible = 'true';
      observer.observe(node);
    });
    if (pageRef.current) pageRef.current.dataset.enhanced = 'true';
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(y / max, 0), 1);
        const heroProgress = Math.min(Math.max(y / Math.max(window.innerHeight, 1), 0), 1);
        pageRef.current?.style.setProperty('--scroll-y', `${Math.min(y, 1400)}px`);
        pageRef.current?.style.setProperty('--page-progress', `${progress}`);
        pageRef.current?.style.setProperty('--hero-progress', `${heroProgress}`);
        const currentSection = [...nav]
          .reverse()
          .map(([href]) => document.getElementById(href.slice(1)))
          .find((section) => section && section.getBoundingClientRect().top <= 180);
        setActiveSection(currentSection?.id ?? 'brief');
        raf = 0;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const backgroundChildren = Array.from(pageRef.current?.children ?? []).filter(
      (child) => child !== menuOverlayRef.current,
    );
    backgroundChildren.forEach((child) => child.setAttribute('inert', ''));

    const focusFrame = window.requestAnimationFrame(() => menuCloseRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !menuOverlayRef.current) return;

      const focusable = Array.from(
        menuOverlayRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', onKeyDown);
      backgroundChildren.forEach((child) => child.removeAttribute('inert'));
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    const alignToHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ block: 'start' });
      setActiveSection(id);
    };

    let innerFrame = 0;
    const frame = window.requestAnimationFrame(() => {
      innerFrame = window.requestAnimationFrame(alignToHash);
    });
    document.fonts?.ready.then(alignToHash);
    Promise.all(
      Array.from(document.images, (image) => image.decode().catch(() => undefined)),
    ).then(alignToHash);
    window.addEventListener('hashchange', alignToHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(innerFrame);
      window.removeEventListener('hashchange', alignToHash);
    };
  }, []);

  return (
    <main ref={pageRef} className={styles.page}>
      <div className={styles.progressBar} aria-hidden='true' />

      <div className={styles.topline}>
        <a href='#top' className={styles.wordmark} aria-label='Mark O’Hare Leadership Dossier home'>
          <strong>Leadership Dossier</strong>
        </a>

        <nav className={styles.desktopNav} aria-label='Leadership Dossier sections'>
          {nav.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={activeSection === href.slice(1) ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
          <div className={styles.desktopDownloads} aria-label='CV downloads'>
            <a className={styles.desktopDownload} href='/Mark_OHare_Leadership_CV_2026.pdf' download>
              CV PDF
            </a>
            <a className={styles.desktopDetailedDownload} href='/Mark_OHare_CV_2026_V1.docx' download>
              Detailed CV
            </a>
          </div>
        </nav>

        <button
          ref={menuButtonRef}
          className={styles.menuButton}
          type='button'
          aria-label='Open navigation'
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        ref={menuOverlayRef}
        className={`${styles.menuOverlay} ${menuOpen ? styles.menuOverlayOpen : ''}`}
        role='dialog'
        aria-modal='true'
        aria-label='Navigation'
        aria-hidden={!menuOpen}
      >
        <button ref={menuCloseRef} className={styles.menuClose} type='button' aria-label='Close navigation' onClick={() => setMenuOpen(false)}>
          <span />
          <span />
        </button>
        <nav className={styles.overlayNav} aria-label='Leadership Dossier sections'>
          {nav.map(([href, label], index) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>
              <strong>{label}</strong>
            </a>
          ))}
        </nav>
        <div className={styles.overlayDownloads} aria-label='CV downloads'>
          <a className={styles.overlayDownload} href='/Mark_OHare_Leadership_CV_2026.pdf' download onClick={() => setMenuOpen(false)}>
            CV PDF
          </a>
          <a className={`${styles.overlayDownload} ${styles.overlayDetailedDownload}`} href='/Mark_OHare_CV_2026_V1.docx' download onClick={() => setMenuOpen(false)}>
            Detailed CV
          </a>
        </div>
      </div>

      <section id='top' className={styles.hero}>
        <div className={styles.heroMeta} data-reveal>
          <span>Leadership profile / 2026</span>
          <span>Ref. MO-EXEC-01</span>
        </div>

        <div className={styles.heroCanvas}>
          <div className={styles.heroIntro}>
            <p className={styles.eyebrow} data-reveal>Community development · operations · service delivery</p>

            <h1 className={styles.heroName} aria-label='Mark O’Hare'>
              <span className={styles.heroLine} data-reveal>Mark</span>
              <span className={`${styles.heroLine} ${styles.heroLineSecond}`} data-reveal>O’Hare</span>
            </h1>
          </div>

          <figure className={styles.heroPortrait}>
            <div className={styles.heroPortraitFrame}>
              <Image src='/mark-ohare-headshot.png' alt='Mark O’Hare' width={720} height={920} sizes='(max-width: 720px) 68vw, 320px' priority />
            </div>
            <figcaption>
              <span>North Lanarkshire · Scotland</span>
              <span>2026</span>
            </figcaption>
          </figure>

          <div className={styles.heroLower}>
            <div data-reveal>
              <p className={styles.heroTitle}>Third Sector Operations &amp; People Leader</p>
              <p className={styles.heroStatement}>
                I help services, teams and community organisations work better when the challenges are complicated.
                Over 25 years in community delivery, wellbeing and employability, I have led programmes,
                supported practitioners, worked with boards and turned plans into services people can use.
              </p>
            </div>

            <div className={styles.heroContact} data-reveal>
              <a href='mailto:m.ohare@hotmail.co.uk'>m.ohare@hotmail.co.uk</a>
              <a href='tel:07861701490'>07861 701490</a>
              <a href='https://www.linkedin.com/in/mark-o-hare-970433b0' target='_blank' rel='noreferrer'>LinkedIn ↗</a>
              <a className={styles.primaryAction} href='/Mark_OHare_Leadership_CV_2026.pdf' download>Download CV (PDF)</a>
              <a className={styles.secondaryCVAction} href='/Mark_OHare_CV_2026_V1.docx' download>Download detailed CV (Word)</a>
              <a className={styles.evidenceAction} href='#evidence'>View leadership evidence</a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.metricRail} aria-label='Selected career evidence'>
        {metrics.map((metric, index) => (
          <article key={metric.value} className={styles.metric} data-reveal>
            <span className={styles.metricIndex}>0{index + 1}</span>
            <strong>{metric.value}</strong>
            <p>{metric.label}</p>
          </article>
        ))}
      </section>


      <section id='brief' className={styles.section}>
        <div className={styles.sectionLabel} data-reveal>
          <span>01</span>
          <p>Profile</p>
        </div>
        <div className={styles.sectionBody}>
          <div className={styles.briefGrid}>
            <div className={styles.briefLead}>
              <h2 data-reveal>From frontline delivery<br />to organisational leadership.</h2>
              <p className={styles.largeCopy} data-reveal>
                I have more than 25 years’ experience across community services, employability, wellbeing,
                volunteering, justice and organisational development. My career has moved from frontline delivery
                through project and service management into operations, workforce development and organisational leadership.
              </p>
              <p data-reveal>
                Along the way I’ve worked across safeguarding, programme design, board reporting, partnerships,
                digital improvement and service development. A large part of the job has always been making sure
                plans can actually be delivered by the people responsible for them.
              </p>
            </div>

            <aside className={styles.mandate} aria-label='Leadership range' data-reveal>
              <p className={styles.microLabel}>Leadership range</p>
              <ul>
                {leadershipAreas.map((item, index) => (
                  <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section id='evidence' className={`${styles.section} ${styles.darkSection}`}>
        <div className={styles.sectionLabel} data-reveal>
          <span>02</span>
          <p>Leadership evidence</p>
        </div>
        <div className={styles.sectionBody}>
          <div className={styles.evidenceHeader}>
            <p className={styles.microLabel} data-reveal>Selected evidence</p>
            <h2 data-reveal>What that has looked like<br />in practice.</h2>
          </div>

          <div className={styles.evidenceGrid}>
            {boardEvidence.map((item, index) => (
              <article key={item} className={styles.evidenceItem} data-reveal>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>

          <div className={styles.caseStudyIntro}>
            <p className={styles.microLabel}>Leadership in practice</p>
            <h3>The work behind the results.</h3>
          </div>
          <div className={styles.caseStudyGrid}>
            {caseStudies.map((study, index) => (
              <article key={study.organisation} className={styles.caseStudy}>
                <p className={styles.caseStudyTag}>0{index + 1} / {study.organisation}</p>
                {index === 0 ? (
                  <div className={styles.featureOutcome}>
                    <strong>379</strong>
                    <span>participants supported annually by the scaled CERT service</span>
                  </div>
                ) : null}
                <dl>
                  <div><dt>Challenge</dt><dd>{study.challenge}</dd></div>
                  <div><dt>My contribution</dt><dd>{study.contribution}</dd></div>
                  <div><dt>Outcome and evidence</dt><dd>{study.outcome}</dd></div>
                </dl>
                {index === 0 ? (
                  <div className={styles.researchEvidence}>
                    <p>Research evidence</p>
                    <span>Mark O’Hare is listed as a REALITIES co-investigator for pre-employability in Clackmannanshire.</span>
                    <a href='https://measuringhumanity.org/wp-content/uploads/2023/12/Reframing-REALITIES-asset-hubs.pdf' target='_blank' rel='noreferrer'>Read the REALITIES asset hubs research paper (PDF) ↗</a>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
          <div className={styles.pullQuote} data-reveal>
            <span>Leadership approach</span>
            <blockquote>
              I stay calm under pressure, set clear expectations, and turn complex people and delivery issues
              into practical, workable solutions.
            </blockquote>
          </div>
        </div>
      </section>

      <section id='career' className={styles.section}>
        <div className={styles.sectionLabel} data-reveal>
          <span>03</span>
          <p>Career experience</p>
        </div>
        <div className={styles.sectionBody}>
          <div className={styles.careerHead}>
            <div>
              <p className={styles.microLabel} data-reveal>Selected experience</p>
              <h2 data-reveal>Career experience.</h2>
            </div>
            <p data-reveal>
              I started in frontline and community delivery and moved through project, service and operational
              leadership, while continuing to work directly with staff, partners and services.
            </p>
          </div>

          <div className={styles.timeline}>
            {roles.map((role, index) => (
              <article
                className={`${styles.role} ${['CERT · Clackmannanshire Economic Regeneration Trust', 'Lifelink'].includes(role.organisation) ? styles.roleFeatured : ''}`}
                key={`${role.title}-${role.period}`}
                data-reveal
              >
                <div className={styles.roleIndex}>{String(index + 1).padStart(2, '0')}</div>
                <div className={styles.rolePeriod}>{role.period}</div>
                <div className={styles.roleMain}>
                  <p className={styles.roleOrg}>{role.organisation}</p>
                  <h3>{role.title}</h3>
                  <p className={styles.roleSummary}>{role.summary}</p>
                  <details className={styles.details}>
                    <summary>View evidence</summary>
                    <div className={styles.detailsBody}>
                      <ul>
                        {role.evidence.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id='credentials' className={`${styles.section} ${styles.credentialsSection}`}>
        <div className={styles.sectionLabel} data-reveal>
          <span>04</span>
          <p>Qualifications & skills</p>
        </div>
        <div className={styles.sectionBody}>
          <div className={styles.credentialsGrid}>
            <div>
              <p className={styles.microLabel} data-reveal>Qualifications</p>
              <h2 data-reveal>Qualifications &<br />professional development.</h2>
              <div className={styles.credentialLedger}>
                {qualifications.map((item) => (
                  <div className={styles.credentialRow} key={item.name} data-reveal>
                    <span>{item.name}</span>
                    <strong>{item.level}</strong>
                  </div>
                ))}
                <div className={styles.credentialRow} data-reveal>
                  <span>Additional CPD & professional development</span>
                  <strong>On request</strong>
                </div>
              </div>
            </div>

            <aside className={`${styles.digitalPanel} ${styles.digitalPanelExpanded}`} data-reveal>
              <p className={styles.microLabel}>Digital + creative capability</p>
              <h3>Digital & creative capability.</h3>
              <p>
                I use digital tools where they make the work easier or better, including websites, content,
                automation, online service design and practical service improvements.
              </p>
              <div className={styles.skillList}>
                {digitalSkills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div data-reveal>
          <span className={styles.footerKicker}>Open to conversation</span>
          <h2>Senior operations, people,<br />service or programme leadership.</h2>
        </div>
        <div className={styles.footerActions} data-reveal>
          <a href='mailto:m.ohare@hotmail.co.uk'>Email Mark</a>
          <a href='/Mark_OHare_Leadership_CV_2026.pdf' download>Download CV (PDF)</a>
          <a href='/Mark_OHare_CV_2026_V1.docx' download>Detailed CV (Word)</a>
        </div>
        <p className={styles.footerMeta}>Mark O’Hare · North Lanarkshire, Scotland · 2026</p>
      </footer>

      <div className={styles.accentBand} aria-hidden='true'>
        <span>MO</span>
      </div>
    </main>
  );
}
