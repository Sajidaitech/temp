/* ============================================================
   SAJID MEHMOOD · IT SYSTEMS ENGINEER
   script.js — Iridescent Obsidian v4.0.0
   Industrial Futurism · 3D Bento · Liquid Metal · Topology Nav
   ============================================================ */

'use strict';

/* ══════════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════════ */

const PROJECTS = [
  {
    icon: '✈',
    sector: 'Aviation · Infrastructure',
    title: 'Hamad International Airport Expansion',
    challenge: 'Multi-phase IT rollout for an international airport requiring 24/7 uptime. Zero margin for deployment errors during high-traffic operations.',
    solution: 'Led full-cycle device provisioning across two expansion phases. Deployed POS systems and hospitality networks, integrating retail hubs with core airport infrastructure.',
    impact: 'Executed a high-velocity system reimaging strategy. Earned Safety Award for exemplary practices during the project.',
    tools: ['PXE Booting','Cisco IOS','Asset Mgmt','POS Systems','LAN/WAN','Windows Imaging'],
    letterUrl: 'https://drive.google.com/file/d/1e6qP1l1uAWGbfgaWT-PoCHeu5PA3BZeI/view?usp=sharing',
    sla: '99.9%', uptime: '24/7', size: 'hero'
  },
  {
    icon: '🏥',
    sector: 'Healthcare · EMR Systems',
    title: 'Military Medical City Hospital',
    challenge: '500+ technical support tickets across three hospital sites simultaneously. Life-critical EMR systems required zero downtime for 300+ medical staff.',
    solution: 'Executed high-velocity system reimaging and OS deployment. Prioritized L2 troubleshooting for critical hardware failures with dedicated EMR support.',
    impact: '95% SLA compliance. Zero EMR downtime recorded. 300+ staff onboarded across MMCH, KMC, and TVH sites.',
    tools: ['EMR Systems','OS Reimaging','Active Directory','L2 Support','SCCM','Hardware Repair'],
    letterUrl: 'https://drive.google.com/file/d/161PTtyekepRwmq8FS3T45V5R6VXDTSya/view?usp=sharing',
    sla: '95%', tickets: '500+', size: 'tall'
  },
  {
    icon: '🛂',
    sector: 'Government · Compliance',
    title: 'Al Tawkel Immigration Center',
    challenge: 'Transition a government immigration center to modernized enterprise IT while managing sensitive digital assets and government liaison workflows.',
    solution: 'Overhauled LAN network and server configurations. Technical liaison with government authorities for credential recovery and visa processing.',
    impact: 'Digital asset registry created from scratch. Security hardened. Visa processing workflows fully streamlined.',
    tools: ['LAN Config','Server Admin','Office 365','Compliance','Asset Registry','Digital Credentials'],
    letterUrl: 'https://drive.google.com/file/d/1N8q3F1iHs38fhDz8FI1teS1ZOXaQ6CYP/view?usp=sharing',
    sla: '100%', status: 'Hardened', size: 'wide'
  }
];

const EXPERIENCE = [
  {
    date: 'Apr 2025 – Aug 2025',
    title: 'IT Executive & Business Development',
    type: 'Internship',
    company: 'Al Tawkel Immigration Center · Dubai, UAE',
    responsibilities: [
      '<b>Enterprise L2 Support:</b> Hardware repairs, system reimaging, network troubleshooting, Office 365 configurations.',
      '<b>Infrastructure Overhaul:</b> Installed and configured servers, LAN networks, and multi-function peripherals.',
      '<b>Digital Asset Registry:</b> Architected a comprehensive IT asset catalogue, eliminating lifecycle discrepancies.',
      '<b>Government Liaison:</b> Coordinated with authorities on credential recovery and sensitive documentation.'
    ],
    letters: [{ text: 'Experience Letter', url: 'https://drive.google.com/file/d/1N8q3F1iHs38fhDz8FI1teS1ZOXaQ6CYP/view?usp=sharing' }]
  },
  {
    date: 'Nov 2023 – Feb 2024',
    title: 'IT Support Engineer',
    type: 'Project Deployment',
    company: 'Military Medical City Hospital · Al-Rayyan, Qatar',
    stats: [
      { val: '3', lbl: 'Hospital Sites' },
      { val: '500+', lbl: 'Tickets Managed' },
      { val: '300+', lbl: 'Staff Supported' },
      { val: '95%', lbl: 'SLA Compliance' }
    ],
    projects: [
      { icon: '🏥', label: 'MMCH — Military Medical City', detail: 'Main site · Al-Rayyan', gradient: 'linear-gradient(135deg,#0f6cbf,#1a8fe8)' },
      { icon: '🏳', label: 'KMC — Korean Medical Center', detail: 'Lusail Boulevard', gradient: 'linear-gradient(135deg,#c0392b,#e74c3c)' },
      { icon: '👁', label: 'TVH — The View Hospital', detail: 'Katara · New rollout', gradient: 'linear-gradient(135deg,#6c3483,#9b59b6)' }
    ],
    responsibilities: [
      '<b>High-Volume Incident Management:</b> 500+ support tickets, 95% SLA compliance.',
      '<b>EMR Application Support:</b> Zero downtime on Electronic Medical Records systems.',
      '<b>Multi-Site OS Deployment:</b> System reimaging and configuration for 300+ staff.',
      '<b>L1 & L2 Escalation:</b> Hardware failures, software installs, OS crashes.',
      '<b>Preventive Maintenance:</b> Scheduled patching aligned with hospital IT governance.'
    ],
    letters: [{ text: 'Experience Letter', url: 'https://drive.google.com/file/d/161PTtyekepRwmq8FS3T45V5R6VXDTSya/view?usp=sharing' }]
  },
  {
    date: 'Feb 2022 – Nov 2023',
    title: 'IT Support Engineer',
    type: 'Full-Time',
    company: 'Star Link – Power International Holding · Doha, Qatar',
    stats: [
      { val: '10+', lbl: 'Project Sites' },
      { val: '1000+', lbl: 'Tickets' },
      { val: '300+', lbl: 'Staff Supported' },
      { val: '95%', lbl: 'SLA Compliance' }
    ],
    projects: [
      { icon: '🏢', label: 'PIH Head Office', detail: 'Executive IT support', gradient: 'linear-gradient(135deg,#1a3a6b,#2c5f9e)' },
      { icon: '✈', label: 'HIA Airport Expansion', detail: 'Phase 1+2 · 2022–23', gradient: 'linear-gradient(135deg,#1a6fbf,#2196f3)' },
      { icon: '🍽', label: 'Aura Group POS', detail: 'Al Maha Island venues', gradient: 'linear-gradient(135deg,#b07d2e,#f0a500)' },
      { icon: '🏗', label: 'UCC Saudi Arabia', detail: '25 machines deployed', gradient: 'linear-gradient(135deg,#1a7a4a,#27ae60)' }
    ],
    responsibilities: [
      '<b>Executive-Level Support:</b> Dedicated technical support for CEOs, Executives, and Directors at PIH HQ.',
      '<b>HIA Expansion Lead:</b> Led IT operations for two phases of Hamad International Airport Expansion.',
      '<b>POS Deployment:</b> Configured and deployed POS systems across Al Maha Island venues.',
      '<b>Cross-Subsidiary Coverage:</b> Delivered onsite IT for Elegancia Health Care, UCC Holding, ASSETS Group.',
      '<b>Asset Optimisation:</b> Tracking protocols reduced equipment loss by 10%.'
    ],
    letters: [
      { text: 'Starlink Letter', url: 'https://drive.google.com/file/d/16Sm6njPJ4bA2mw7NlzwJW1Xa1I_Dpdnd/view?usp=sharing' },
      { text: 'Airport Letter', url: 'https://drive.google.com/file/d/1e6qP1l1uAWGbfgaWT-PoCHeu5PA3BZeI/view?usp=sharing' }
    ]
  },
  {
    date: 'May 2021 – Feb 2022',
    title: 'Customer Service Agent',
    type: 'Full-Time',
    company: 'STARLINK (Ooredoo International) · Qatar',
    responsibilities: [
      '<b>Technical Inbound Support:</b> High-volume call handling across Ooredoo product lines.',
      '<b>First-Call Resolution:</b> Consistently above-target first-call resolution rates.',
      '<b>CRM Record Keeping:</b> Accurate records maintained in internal database systems.'
    ],
    letters: [{ text: 'Experience Letter', url: 'https://drive.google.com/file/d/1F1dRuB9Bp3aLm0M2A0RZ_xmzFoYaElKp/view?usp=sharing' }]
  }
];

const ARSENAL = [
  {
    icon: 'fa-desktop', title: 'Infrastructure', sub: 'Systems · Deployment · Lifecycle',
    tools: ['Windows 10/11','macOS','OS Reimaging','Hardware Repair','Asset Management','Device Provisioning']
  },
  {
    icon: 'fa-network-wired', title: 'Networking', sub: 'CCNA · LAN/WAN · Cisco IOS',
    tools: ['Cisco IOS','WLAN Config','TCP/IP · OSPF','VoIP','Firewall / ACL','VLAN Segmentation']
  },
  {
    icon: 'fa-cloud', title: 'Cloud & Productivity', sub: 'Microsoft 365 · Azure',
    tools: ['Office 365','SharePoint','Active Directory','Microsoft Teams','Azure AZ-900']
  },
  {
    icon: 'fa-shield-halved', title: 'Security & Compliance', sub: 'Governance · Patching · Hardening',
    tools: ['Security Patching','Access Control','IT Governance','Vulnerability Triage']
  },
  {
    icon: 'fa-gears', title: 'Specialist Platforms', sub: 'EMR · POS · ERP · Immigration',
    span: true,
    tools: ['EMR Systems','POS Systems','Odoo ERP','Immigration Systems','PowerShell','SQL Basics']
  }
];

const LANGUAGES = [
  { name: 'English', level: 'Professional' },
  { name: 'Urdu / Hindi', level: 'Native' },
  { name: 'Pashto', level: 'Native' }
];

const CERTS_EXTRA = [
  {
    icon: 'fa-graduation-cap',
    title: 'Odoo ERP Training',
    desc: 'Workshop covering business processes, product, vendor, and customer management within enterprise ERP environments.',
    url: 'https://drive.google.com/file/d/1o6rcKtNQfHl7pH0Hyj0UqEkvFrloo18l/view'
  },
  {
    icon: 'fa-trophy',
    title: 'Aptech ACCP Graduation',
    desc: 'Advanced Diploma in Software Engineering — comprehensive applied computing programme.',
    url: 'https://drive.google.com/file/d/1lOtZX9l8Gd1d_H60vcFm4SQUgHyQ5UAx/view'
  },
  {
    icon: 'fa-handshake',
    title: 'MDX Career Fair',
    desc: 'Certificate of appreciation for volunteering at the Middlesex University Dubai Career Fair.',
    url: 'https://drive.google.com/file/d/1xMiN9VHdOAJg4D7CowQnaCYCyejLmay8/view'
  },
  {
    icon: 'fa-medal',
    title: 'Safety Award — HIA',
    desc: 'Recognition for exemplary safety practices during the Hamad International Airport Expansion Project.',
    url: 'https://drive.google.com/file/d/1fJPZr1Ju_TOxwXkYcVMbGi5HcFh4lrN9/view'
  }
];

/* ══════════════════════════════════════════════════════════
   RENDER: PROJECTS BENTO GRID (3D Tilt)
══════════════════════════════════════════════════════════ */
function renderProjects() {
  const grid = document.getElementById('bentoGrid');
  if (!grid) return;

  const sizeMap = { hero: 'bento-card--hero', tall: 'bento-card--tall', wide: 'bento-card--wide' };

  grid.innerHTML = PROJECTS.map((p, i) => {
    const sizeClass = sizeMap[p.size] || 'bento-card--sm';
    const devMeta = p.sla ? `SLA: ${p.sla}` : '';
    return `
      <div class="bento-card ${sizeClass}" data-tilt>
        <div class="bento-dev-overlay">
          ${p.sla ? `<span>SLA: ${p.sla}</span>` : ''}
          ${p.uptime ? `<span>UPTIME: ${p.uptime}</span>` : ''}
          ${p.tickets ? `<span>TICKETS: ${p.tickets}</span>` : ''}
          ${p.status ? `<span>STATUS: ${p.status}</span>` : ''}
          <span>SECTOR: ${p.sector.split('·')[0].trim().toUpperCase()}</span>
        </div>

        <span class="bento-sector">${p.sector}</span>
        <span class="bento-icon">${p.icon}</span>
        <h3 class="bento-title">${p.title}</h3>

        <div class="bento-block">
          <div class="bento-block-label challenge">
            <i class="fas fa-triangle-exclamation"></i> The Challenge
          </div>
          <div class="bento-block-text">${p.challenge}</div>
        </div>

        <div class="bento-block">
          <div class="bento-block-label solution">
            <i class="fas fa-circle-check"></i> The Solution
          </div>
          <div class="bento-block-text">${p.solution}</div>
        </div>

        <div class="bento-impact">
          <strong>IMPACT &nbsp;›</strong>
          <span>${p.impact}</span>
        </div>

        <div class="bento-tools">
          ${p.tools.map(t => `<span class="bento-tool">${t}</span>`).join('')}
        </div>

        <a href="${p.letterUrl}" target="_blank" rel="noopener" class="bento-letter-btn">
          <i class="fas fa-file-lines"></i> Experience Letter
        </a>
      </div>
    `;
  }).join('');

  /* Activate 3D tilt on all bento cards */
  initBentoTilt();
  initScrollReveal();
}

/* ══════════════════════════════════════════════════════════
   BENTO 3D TILT INTERACTION
══════════════════════════════════════════════════════════ */
function initBentoTilt() {
  const cards = document.querySelectorAll('.bento-card[data-tilt]');
  if (window.matchMedia('(pointer: coarse)').matches) return; /* skip on touch */

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const rotX   = -dy * 8;   /* max 8° tilt */
      const rotY   =  dx * 8;
      const transZ = 20;        /* lift effect */

      card.style.transform = `
        perspective(1200px)
        rotateX(${rotX}deg)
        rotateY(${rotY}deg)
        translateZ(${transZ}px)
        scale(1.02)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) translateZ(0) scale(1)';
      card.style.transition = 'transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)';
      setTimeout(() => { card.style.transition = 'transform 0.12s ease, box-shadow 0.2s ease, border-color 0.25s ease'; }, 550);
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.08s ease, box-shadow 0.2s ease, border-color 0.25s ease';
    });
  });
}

/* ══════════════════════════════════════════════════════════
   RENDER: EXPERIENCE TIMELINE
══════════════════════════════════════════════════════════ */
function renderExperience() {
  const container = document.getElementById('expTimeline');
  if (!container) return;
  container.innerHTML = EXPERIENCE.map((exp, i) => `
    <div class="exp-item">
      <div class="exp-card">
        <div class="exp-header">
          <div class="exp-title-row">
            <h3 class="exp-title">${exp.title}</h3>
            ${exp.type ? `<span class="exp-badge">${exp.type}</span>` : ''}
          </div>
          <div class="exp-meta-row">
            <span class="exp-date"><i class="fas fa-calendar-days"></i> ${exp.date}</span>
            <span class="exp-company">${exp.company}</span>
          </div>
        </div>
        ${exp.stats ? `
          <div class="exp-stats">
            ${exp.stats.map(s => `
              <div class="exp-stat">
                <div class="exp-stat-val">${s.val}</div>
                <div class="exp-stat-lbl">${s.lbl}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
        ${exp.projects ? `
          <div class="exp-proj-row">
            ${exp.projects.map(p => `
              <div class="exp-proj" style="background:${p.gradient}">
                <div class="exp-proj-icon">${p.icon}</div>
                <div>
                  <div class="exp-proj-label">${p.label}</div>
                  <div class="exp-proj-detail">${p.detail}</div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
        <ul class="exp-list">
          ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
        </ul>
        <div class="exp-actions">
          ${exp.letters.map(l => `
            <a class="exp-btn" href="${l.url}" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-file-lines"></i> ${l.text}
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

/* ══════════════════════════════════════════════════════════
   RENDER: ARSENAL
══════════════════════════════════════════════════════════ */
function renderArsenal() {
  const bento = document.getElementById('arsenalBento');
  if (!bento) return;
  bento.innerHTML = ARSENAL.map((cat, i) => `
    <div class="arsenal-cat${cat.span ? ' span-2' : ''}">
      <div class="arsenal-cat-head">
        <div class="arsenal-cat-icon"><i class="fas ${cat.icon}"></i></div>
        <div>
          <div class="arsenal-cat-title">${cat.title}</div>
          <div class="arsenal-cat-sub">${cat.sub}</div>
        </div>
      </div>
      <div class="tool-chips">
        ${cat.tools.map(t => `<span class="tool-chip">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');

  const langGrid = document.getElementById('langGrid');
  if (langGrid) {
    langGrid.innerHTML = LANGUAGES.map(l => `
      <div class="lang-card">
        <span class="lang-name">${l.name}</span>
        <span class="lang-level">${l.level}</span>
      </div>
    `).join('');
  }
}

/* ══════════════════════════════════════════════════════════
   RENDER: CERTIFICATIONS
══════════════════════════════════════════════════════════ */
function renderCerts() {
  const grid = document.getElementById('certsGrid');
  if (!grid) return;
  grid.innerHTML = CERTS_EXTRA.map((cert, i) => `
    <div class="cert-card">
      <div class="cert-card-inner">
        <div class="cc-icon"><i class="fas ${cert.icon}"></i></div>
        <div class="cc-title">${cert.title}</div>
        <div class="cc-desc">${cert.desc}</div>
        <a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">
          <i class="fas fa-eye"></i> View Certificate
        </a>
      </div>
    </div>
  `).join('');
}

/* ══════════════════════════════════════════════════════════
   GATE / LOGIN OVERLAY
══════════════════════════════════════════════════════════ */
function gateSubmit() {
  const input    = document.getElementById('gVisitorName');
  const errorMsg = document.getElementById('gErrorMsg');
  const btn      = document.getElementById('gSubmitBtn');
  const name     = input ? input.value.trim() : '';

  if (!name) {
    if (errorMsg) {
      errorMsg.style.display = 'flex';
      errorMsg.classList.add('shake');
      setTimeout(() => errorMsg.classList.remove('shake'), 500);
    }
    if (input) {
      input.focus();
      input.classList.add('input-error');
      setTimeout(() => input.classList.remove('input-error'), 800);
    }
    return;
  }

  if (errorMsg) errorMsg.style.display = 'none';
  if (btn) btn.classList.add('loading');

  try { sessionStorage.setItem('smVisitor', name); } catch(e) {}

  setTimeout(() => {
    const overlay = document.getElementById('gateOverlay');
    if (overlay) {
      overlay.classList.add('gate-exit');
      setTimeout(() => {
        overlay.style.display = 'none';
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.add('portfolio-active');
        runBootSequence(name);
      }, 750);
    }
  }, 600);
}

function initGateInput() {
  const input = document.getElementById('gVisitorName');
  if (!input) return;

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') gateSubmit();
  });

  /* Auto-focus */
  setTimeout(() => { input.focus(); }, 1200);

  /* Returning visitor: skip gate */
  const stored = (() => { try { return sessionStorage.getItem('smVisitor'); } catch(e) { return null; } })();
  if (stored) {
    const nameEl = document.getElementById('hhGreeting');
    setTimeout(() => {
      if (nameEl) nameEl.textContent = `WELCOME BACK, ${stored.toUpperCase()},`;
      gateSubmit();
    }, 100);
  }
}

/* ══════════════════════════════════════════════════════════
   BOOT SEQUENCE ANIMATION
══════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════════
   ROBOT WELCOME SCENE  — canvas-drawn 3D cartoon robot
══════════════════════════════════════════════════════════ */
function runBootSequence(visitorName) {
  const old = document.getElementById('bootSequence');
  if (old) old.style.display = 'none';
  showWelcomeRobot(visitorName);
}

function showWelcomeRobot(visitorName) {
  /* ── overlay shell ── */
  const ov = document.createElement('div');
  ov.id = 'robotOverlay';
  ov.style.cssText = [
    'position:fixed','inset:0','z-index:9900',
    'background:radial-gradient(ellipse 90% 80% at 50% 60%,#120800 0%,#060608 100%)',
    'display:flex','flex-direction:column','align-items:center','justify-content:center',
    'overflow:hidden','font-family:"Oxanium",sans-serif',
  ].join(';');

  /* ── star field ── */
  const starCvs = document.createElement('canvas');
  starCvs.style.cssText = 'position:absolute;inset:0;pointer-events:none;';
  ov.appendChild(starCvs);

  /* ── robot canvas (main stage) ── */
  const cvs = document.createElement('canvas');
  cvs.width  = 420;
  cvs.height = 420;
  cvs.style.cssText = 'position:relative;z-index:2;filter:drop-shadow(0 0 40px rgba(255,120,40,.35));';
  ov.appendChild(cvs);

  /* ── greeting text ── */
  const fname = visitorName.trim().split(' ')[0];
  const greetDiv = document.createElement('div');
  greetDiv.style.cssText = [
    'position:relative','z-index:2','text-align:center',
    'margin-top:-8px',
  ].join(';');
  greetDiv.innerHTML = `
    <div id="robotGreet" style="
      font-size:clamp(26px,5vw,46px);font-weight:900;letter-spacing:-1px;
      background:linear-gradient(135deg,#FF8A65,#FF5722,#FF3D00);
      -webkit-background-clip:text;background-clip:text;
      -webkit-text-fill-color:transparent;
      opacity:0;transform:translateY(20px);
      transition:opacity .7s ease,transform .7s cubic-bezier(.34,1.56,.64,1);
    ">HEY ${fname.toUpperCase()}! 👋</div>
    <div id="robotSub" style="
      font-family:'JetBrains Mono',monospace;font-size:clamp(9px,1.8vw,12px);
      color:rgba(255,140,80,.6);letter-spacing:3px;text-transform:uppercase;
      margin-top:6px;opacity:0;
      transition:opacity .6s ease .3s;
    ">Sajid's portfolio is booting up...</div>
    <div id="robotQuip" style="
      font-family:'JetBrains Mono',monospace;font-size:clamp(10px,1.8vw,13px);
      color:rgba(255,255,255,.7);margin-top:14px;min-height:22px;
      opacity:0;transition:opacity .4s ease;
    "></div>
  `;
  ov.appendChild(greetDiv);

  /* ── skip button ── */
  const skipBtn = document.createElement('button');
  skipBtn.textContent = 'Skip →';
  skipBtn.style.cssText = [
    'position:absolute','bottom:28px','right:28px','z-index:3',
    'background:rgba(255,87,34,.12)','border:1px solid rgba(255,87,34,.35)',
    'color:rgba(255,140,80,.8)','border-radius:6px','padding:7px 16px',
    'font-family:"JetBrains Mono",monospace','font-size:11px',
    'cursor:pointer','letter-spacing:.5px','transition:all .2s',
  ].join(';');
  skipBtn.onmouseover = () => { skipBtn.style.background='rgba(255,87,34,.22)'; skipBtn.style.color='#fff'; };
  skipBtn.onmouseleave = () => { skipBtn.style.background='rgba(255,87,34,.12)'; skipBtn.style.color='rgba(255,140,80,.8)'; };
  ov.appendChild(skipBtn);

  document.body.appendChild(ov);

  /* ── star field renderer ── */
  function initStars() {
    starCvs.width  = window.innerWidth;
    starCvs.height = window.innerHeight;
    const sc = starCvs.getContext('2d');
    const stars = Array.from({length:120}, () => ({
      x: Math.random()*starCvs.width,
      y: Math.random()*starCvs.height,
      r: Math.random()*1.4+.2,
      a: Math.random(),
      speed: Math.random()*.008+.003,
    }));
    function drawStars() {
      sc.clearRect(0,0,starCvs.width,starCvs.height);
      stars.forEach(s => {
        s.a = Math.abs(Math.sin(Date.now()*s.speed));
        sc.beginPath();
        sc.arc(s.x,s.y,s.r,0,Math.PI*2);
        sc.fillStyle = `rgba(255,180,120,${s.a*.6})`;
        sc.fill();
      });
      requestAnimationFrame(drawStars);
    }
    drawStars();
  }
  initStars();

  /* ══════════════════════════════════════════════════
     ROBOT DRAWING ENGINE
  ══════════════════════════════════════════════════ */
  const ctx = cvs.getContext('2d');
  const CX = 210, CY = 210; // canvas centre

  /* state machine */
  const STATE = {
    ENTER:     'enter',
    WAVE:      'wave',
    LOOK:      'look',
    DANCE:     'dance',
    THINK:     'think',
    SNEEZE:    'sneeze',
    COFFEE:    'coffee',
    EXIT:      'exit',
  };
  let state   = STATE.ENTER;
  let t       = 0;       // frame counter
  let stateT  = 0;       // frames in current state
  let eyeL    = 0;       // eye blink (0=open)
  let blinkCd = 80;
  let armSwing   = 0;
  let bodyBob    = 0;
  let headTilt   = 0;
  let antennaBob = 0;
  let mouthOpen  = 0;
  let speechText = '';
  let speechAlpha= 0;
  let sneezeShake= 0;
  let coffeeAngle= 0;
  let thinkDots  = 0;
  let exitSlide  = 0;
  let doneFlag   = false;

  const QUIPS = [
    '404: Social life not found 😅',
    'Running on coffee & CCNA notes ☕',
    'Have you tried turning it off & on?',
    'sudo make me a sandwich 🥪',
    'My WiFi password is: ••••••••',
    'git commit -m "fixed everything 🙏"',
    'Ping 1ms. Zero lag. Maximum vibe. ⚡',
  ];
  let quipIdx = 0;
  const quipEl = () => document.getElementById('robotQuip');

  function showQuip(text) {
    const el = quipEl();
    if (!el) return;
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = text;
      el.style.opacity = '1';
    }, 300);
  }

  /* ── palette helpers ── */
  function rnd(x,y){ return ctx.roundRect ? ctx.roundRect(x,y) : ctx.rect(x,y); }

  function robot_roundRect(x,y,w,h,r){
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.lineTo(x+w-r,y); ctx.arcTo(x+w,y,x+w,y+r,r);
    ctx.lineTo(x+w,y+h-r); ctx.arcTo(x+w,y+h,x+w-r,y+h,r);
    ctx.lineTo(x+r,y+h); ctx.arcTo(x,y+h,x,y+h-r,r);
    ctx.lineTo(x,y+r); ctx.arcTo(x,y,x+r,y,r);
    ctx.closePath();
  }

  function grd(x1,y1,x2,y2,c1,c2){
    const g = ctx.createLinearGradient(x1,y1,x2,y2);
    g.addColorStop(0,c1); g.addColorStop(1,c2);
    return g;
  }

  /* ── DRAW ROBOT ── */
  function drawRobot(bob, tilt, waveAngle, blink, mouth, shake, coffee, exitY) {
    ctx.save();
    ctx.clearRect(0,0,420,420);

    const ey = exitY || 0;
    ctx.translate(
      CX + Math.sin(t*0.04)*shake*6,
      CY + bob + ey
    );
    ctx.rotate(tilt * 0.03);

    // ── shadow ──
    ctx.save();
    ctx.translate(0, 165);
    ctx.scale(1 + bob*0.004, .18);
    ctx.beginPath();
    ctx.ellipse(0,0, 80, 30, 0, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.fill();
    ctx.restore();

    // ── legs ──
    for (let side of [-1,1]) {
      const legSway = Math.sin(t*.12) * side * (state===STATE.DANCE ? 14 : 4);
      ctx.save();
      ctx.translate(side*26, 125);
      ctx.rotate(legSway * Math.PI/180);
      // upper leg
      robot_roundRect(-12,0,24,48,8);
      ctx.fillStyle = grd(-12,0,-12,48,'#2a2a35','#1a1a22');
      ctx.fill();
      ctx.strokeStyle='rgba(255,87,34,.2)'; ctx.lineWidth=1; ctx.stroke();
      // knee joint
      ctx.beginPath();
      ctx.arc(0,48,9,0,Math.PI*2);
      ctx.fillStyle='#222230'; ctx.fill();
      ctx.strokeStyle='rgba(255,87,34,.3)'; ctx.lineWidth=1.5; ctx.stroke();
      // shin
      ctx.save();
      ctx.translate(0,48);
      robot_roundRect(-9,0,18,44,6);
      ctx.fillStyle = grd(0,0,0,44,'#1e1e28','#141420');
      ctx.fill(); ctx.stroke();
      // foot
      ctx.translate(side*4,44);
      robot_roundRect(-14,-6,28,14,6);
      ctx.fillStyle='#252532'; ctx.fill();
      ctx.strokeStyle='rgba(255,87,34,.25)'; ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    // ── torso ──
    robot_roundRect(-52,-50,104,120,16);
    ctx.fillStyle = grd(-52,-50,52,70,'#2e2e3e','#1c1c28');
    ctx.fill();
    ctx.strokeStyle='rgba(255,87,34,.3)'; ctx.lineWidth=1.5; ctx.stroke();

    // torso highlight stripe
    robot_roundRect(-46,-44,22,108,8);
    ctx.fillStyle='rgba(255,255,255,.03)'; ctx.fill();

    // chest panel
    robot_roundRect(-30,-30,60,55,8);
    ctx.fillStyle='rgba(0,0,0,.4)'; ctx.fill();
    ctx.strokeStyle='rgba(255,87,34,.15)'; ctx.lineWidth=1; ctx.stroke();

    // chest LED grid
    for (let row=0;row<3;row++) for (let col=0;col<4;col++) {
      const on = (Math.floor(t/8) + row*4+col) % 7 < 3;
      const hue = on ? `rgba(255,${80+col*30},34,${.8+Math.sin(t*.1+row)*.2})` : 'rgba(255,87,34,.1)';
      ctx.beginPath();
      ctx.arc(-22+col*15, -18+row*16, 4, 0, Math.PI*2);
      ctx.fillStyle = hue;
      ctx.fill();
      if (on) { ctx.shadowColor='rgba(255,87,34,.8)'; ctx.shadowBlur=8; ctx.fill(); ctx.shadowBlur=0; }
    }

    // power button
    ctx.beginPath();
    ctx.arc(0, 20, 10, 0, Math.PI*2);
    ctx.fillStyle = Math.sin(t*.06) > 0 ? 'rgba(74,222,128,.9)' : 'rgba(74,222,128,.5)';
    ctx.fill();
    ctx.shadowColor='rgba(74,222,128,.8)'; ctx.shadowBlur=12; ctx.fill(); ctx.shadowBlur=0;
    ctx.beginPath();
    ctx.arc(0,20,10,0,Math.PI*2);
    ctx.strokeStyle='rgba(255,255,255,.2)'; ctx.lineWidth=1.5; ctx.stroke();
    // power symbol
    ctx.beginPath();
    ctx.arc(0,20,6,-Math.PI*.7, -Math.PI*.3, false);
    ctx.moveTo(0,14); ctx.lineTo(0,17.5);
    ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.lineWidth=1.8; ctx.stroke();

    // torso rivets
    for (let side of [-1,1]) {
      ctx.beginPath(); ctx.arc(side*44, -30, 4, 0, Math.PI*2);
      ctx.fillStyle='#333345'; ctx.fill();
      ctx.beginPath(); ctx.arc(side*44, 60, 4, 0, Math.PI*2);
      ctx.fillStyle='#333345'; ctx.fill();
    }

    // ── arms ──
    for (let side of [-1,1]) {
      ctx.save();
      const isWaveArm = side === 1;
      const baseAngle = isWaveArm ? waveAngle : Math.sin(t*.1) * 0.12;
      const danceExtra = state===STATE.DANCE ? Math.sin(t*.18 + side) * 0.5 : 0;
      ctx.translate(side*52, -30);
      ctx.rotate(baseAngle + danceExtra);

      // shoulder joint
      ctx.beginPath(); ctx.arc(0,0,11,0,Math.PI*2);
      ctx.fillStyle = grd(-11,-11,11,11,'#3a3a4a','#252530');
      ctx.fill();
      ctx.strokeStyle='rgba(255,87,34,.3)'; ctx.lineWidth=1.5; ctx.stroke();

      // upper arm
      robot_roundRect(-9,0,18,50,7);
      ctx.fillStyle = grd(-9,0,-9,50,'#282835','#1e1e28');
      ctx.fill(); ctx.stroke();

      // elbow
      ctx.beginPath(); ctx.arc(0,50,8,0,Math.PI*2);
      ctx.fillStyle='#252532'; ctx.fill(); ctx.stroke();

      // forearm
      ctx.save();
      ctx.translate(0,50);
      const foreSwing = isWaveArm ? Math.sin(t*.15)*0.6 : 0.1;
      ctx.rotate(foreSwing);
      robot_roundRect(-7,0,14,42,6);
      ctx.fillStyle = grd(-7,0,-7,42,'#222230','#181820');
      ctx.fill(); ctx.stroke();

      // hand / claw
      ctx.translate(0,42);
      if (isWaveArm && state === STATE.COFFEE) {
        // coffee cup
        ctx.save();
        ctx.rotate(coffeeAngle * .3);
        robot_roundRect(-12,-10,24,28,5);
        ctx.fillStyle='#c87941'; ctx.fill();
        ctx.strokeStyle='rgba(255,140,60,.6)'; ctx.lineWidth=1.5; ctx.stroke();
        // cup handle
        ctx.beginPath();
        ctx.arc(14,2,8, -Math.PI*.6, Math.PI*.6);
        ctx.strokeStyle='#c87941'; ctx.lineWidth=4; ctx.stroke();
        // steam
        for (let s=0;s<3;s++) {
          ctx.beginPath();
          ctx.moveTo(-8+s*8, -12);
          const sx = Math.sin(t*.09 + s*1.2);
          ctx.bezierCurveTo(
            -8+s*8 + sx*5, -20,
            -8+s*8 - sx*5, -28,
            -8+s*8 + sx*3, -36
          );
          ctx.strokeStyle=`rgba(255,255,255,${.3-s*.08})`; ctx.lineWidth=2; ctx.stroke();
        }
        ctx.restore();
      } else {
        // normal hand
        ctx.beginPath(); ctx.arc(0,0,9,0,Math.PI*2);
        ctx.fillStyle='#2a2a38'; ctx.fill(); ctx.stroke();
        // fingers
        for (let f=-1;f<=1;f++) {
          ctx.save();
          ctx.translate(f*6, -1);
          robot_roundRect(-3,0,6,11,3);
          ctx.fillStyle='#222230'; ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore(); // forearm
      ctx.restore(); // arm
    }

    // ── neck ──
    robot_roundRect(-14,-60,28,14,5);
    ctx.fillStyle = grd(-14,-60,14,-46,'#252535','#1e1e2c');
    ctx.fill();
    ctx.strokeStyle='rgba(255,87,34,.2)'; ctx.lineWidth=1; ctx.stroke();
    // neck LED strip
    for (let i=0;i<5;i++) {
      ctx.beginPath();
      ctx.arc(-10+i*5,-53,2,0,Math.PI*2);
      const phase = (Math.floor(t/4)+i) % 5;
      ctx.fillStyle = phase < 2 ? 'rgba(255,87,34,.9)' : 'rgba(255,87,34,.1)';
      ctx.fill();
    }

    // ── head ──
    ctx.save();
    ctx.translate(0,-110);
    ctx.rotate(Math.sin(t*.025)*headTilt*.04);

    robot_roundRect(-46,-46,92,90,20);
    ctx.fillStyle = grd(-46,-46,46,44,'#323245','#1f1f30');
    ctx.fill();
    ctx.strokeStyle='rgba(255,87,34,.35)'; ctx.lineWidth=1.5; ctx.stroke();

    // head highlight
    robot_roundRect(-40,-40,30,82,12);
    ctx.fillStyle='rgba(255,255,255,.025)'; ctx.fill();

    // ── antenna ──
    ctx.save();
    ctx.translate(0,-46);
    const antSwing = Math.sin(t*.07) * antennaBob;
    ctx.rotate(antSwing * .08);
    // stick
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-32);
    ctx.strokeStyle='rgba(255,87,34,.6)'; ctx.lineWidth=2.5; ctx.stroke();
    // ball
    ctx.beginPath(); ctx.arc(0,-34,7,0,Math.PI*2);
    const antAlpha = .5 + Math.sin(t*.12)*.5;
    ctx.fillStyle = `rgba(255,87,34,${antAlpha})`;
    ctx.shadowColor='rgba(255,87,34,1)'; ctx.shadowBlur=14; ctx.fill(); ctx.shadowBlur=0;
    ctx.restore();

    // ── EYES ──
    for (let side of [-1,1]) {
      const ex = side*20, ey2 = -15;
      // eye socket
      ctx.beginPath(); ctx.arc(ex,ey2,16,0,Math.PI*2);
      ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fill();
      ctx.strokeStyle='rgba(255,87,34,.4)'; ctx.lineWidth=1.5; ctx.stroke();

      if (blink > 0) {
        // blink — horizontal line
        ctx.beginPath(); ctx.moveTo(ex-12,ey2); ctx.lineTo(ex+12,ey2);
        ctx.strokeStyle='rgba(255,87,34,.7)'; ctx.lineWidth=3; ctx.stroke();
      } else if (state === STATE.THINK) {
        // thinking eyes — look up-right
        ctx.beginPath(); ctx.arc(ex+4,ey2-4,8,0,Math.PI*2);
        ctx.fillStyle='rgba(255,87,34,.9)'; ctx.fill();
        ctx.shadowColor='rgba(255,87,34,1)'; ctx.shadowBlur=10; ctx.fill(); ctx.shadowBlur=0;
        // pupil
        ctx.beginPath(); ctx.arc(ex+5,ey2-5,4,0,Math.PI*2);
        ctx.fillStyle='#fff'; ctx.fill();
      } else if (state === STATE.SNEEZE) {
        // squeezed shut
        ctx.save(); ctx.translate(ex,ey2);
        ctx.beginPath(); ctx.moveTo(-12,-4); ctx.lineTo(12,4);
        ctx.strokeStyle='rgba(255,87,34,.9)'; ctx.lineWidth=3; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-12,4); ctx.lineTo(12,-4);
        ctx.stroke();
        ctx.restore();
      } else {
        // normal iris
        const pupilX = ex + Math.sin(t*.03)*3;
        const pupilY = ey2 + Math.cos(t*.04)*2;
        ctx.beginPath(); ctx.arc(pupilX,pupilY,10,0,Math.PI*2);
        ctx.fillStyle='rgba(255,87,34,.85)';
        ctx.shadowColor='rgba(255,87,34,.8)'; ctx.shadowBlur=10; ctx.fill(); ctx.shadowBlur=0;
        // pupil shine
        ctx.beginPath(); ctx.arc(pupilX-3,pupilY-3,4,0,Math.PI*2);
        ctx.fillStyle='rgba(255,180,120,.9)'; ctx.fill();
        // catchlight
        ctx.beginPath(); ctx.arc(pupilX+2,pupilY-5,2,0,Math.PI*2);
        ctx.fillStyle='rgba(255,255,255,.9)'; ctx.fill();
      }
    }

    // ── MOUTH ──
    ctx.save();
    ctx.translate(0, 22);
    ctx.beginPath();
    if (state===STATE.WAVE || state===STATE.DANCE || state===STATE.COFFEE) {
      // big happy grin
      const mw = 28 + mouth*4;
      ctx.moveTo(-mw, 0);
      ctx.bezierCurveTo(-mw, 16+mouth*3, mw, 16+mouth*3, mw, 0);
      ctx.strokeStyle='rgba(255,87,34,.8)'; ctx.lineWidth=2.5; ctx.stroke();
      // teeth
      ctx.beginPath();
      ctx.moveTo(-mw,0);
      ctx.bezierCurveTo(-mw,10+mouth*2, mw,10+mouth*2, mw,0);
      ctx.closePath();
      ctx.fillStyle='rgba(255,255,255,.15)'; ctx.fill();
    } else if (state===STATE.THINK) {
      // smirk
      ctx.moveTo(-20,0); ctx.bezierCurveTo(-20,4, 0,8, 20,2);
      ctx.strokeStyle='rgba(255,87,34,.6)'; ctx.lineWidth=2; ctx.stroke();
    } else if (state===STATE.SNEEZE) {
      // O mouth
      ctx.ellipse(0,0,14,10+mouth*5,0,0,Math.PI*2);
      ctx.strokeStyle='rgba(255,87,34,.9)'; ctx.lineWidth=2; ctx.stroke();
      ctx.fillStyle='rgba(0,0,0,.5)'; ctx.fill();
    } else {
      // neutral
      ctx.moveTo(-22,0); ctx.lineTo(22,0);
      ctx.strokeStyle='rgba(255,87,34,.5)'; ctx.lineWidth=2; ctx.stroke();
    }
    ctx.restore();

    // ── thinking bubbles ──
    if (state===STATE.THINK && thinkDots > 0) {
      for (let d=0;d<3;d++) {
        if (d*20 > thinkDots) continue;
        const da = .5 + Math.sin(t*.1+d)*.3;
        ctx.beginPath();
        ctx.arc(54+d*18, -50-d*8, 4+d*2, 0, Math.PI*2);
        ctx.fillStyle=`rgba(255,87,34,${da*.7})`;
        ctx.fill();
      }
    }

    // ── sneeze spray ──
    if (state===STATE.SNEEZE && sneezeShake > 5) {
      for (let sp=0;sp<12;sp++) {
        const ang = (-Math.PI*.15) + sp*(Math.PI*.3/11);
        const dist = 30 + sp*4 + sneezeShake*3;
        ctx.beginPath();
        ctx.arc(Math.cos(ang)*dist, 44+Math.sin(ang)*dist*.5, 2.5, 0, Math.PI*2);
        ctx.fillStyle=`rgba(100,200,255,${.6-sp*.04})`;
        ctx.fill();
      }
    }

    // head bolts
    for (let side of [-1,1]) {
      ctx.beginPath(); ctx.arc(side*42,-44,4,0,Math.PI*2);
      ctx.fillStyle='#2a2a3a'; ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.1)'; ctx.lineWidth=1; ctx.stroke();
    }

    ctx.restore(); // head

    // ── speech bubble ──
    if (speechText && speechAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = speechAlpha;
      ctx.translate(58, -160);
      const bw = Math.min(speechText.length*7.5 + 28, 200);
      const bh = 36;
      robot_roundRect(0,0,bw,bh,10);
      ctx.fillStyle='rgba(255,87,34,.92)'; ctx.fill();
      robot_roundRect(0,0,bw,bh,10);
      ctx.strokeStyle='rgba(255,180,120,.6)'; ctx.lineWidth=1.5; ctx.stroke();
      // tail
      ctx.beginPath();
      ctx.moveTo(6,bh); ctx.lineTo(-8,bh+14); ctx.lineTo(20,bh);
      ctx.fillStyle='rgba(255,87,34,.92)'; ctx.fill();
      ctx.fillStyle='#fff';
      ctx.font = 'bold 11px "JetBrains Mono",monospace';
      ctx.textAlign='left'; ctx.textBaseline='middle';
      ctx.fillText(speechText, 12, bh/2);
      ctx.restore();
    }

    ctx.restore(); // global translate
  }

  /* ══════════════════════════════════════════════════
     STATE MACHINE + ANIMATION LOOP
  ══════════════════════════════════════════════════ */
  const SCENE = [
    // [state, durationFrames]
    [STATE.ENTER,   55],
    [STATE.WAVE,    90],
    [STATE.LOOK,    50],
    [STATE.DANCE,   80],
    [STATE.THINK,   70],
    [STATE.SNEEZE,  60],
    [STATE.COFFEE,  75],
    [STATE.EXIT,    50],
  ];
  let sceneIdx = 0;
  let rafId;

  function nextState() {
    sceneIdx++;
    if (sceneIdx >= SCENE.length) return;
    state  = SCENE[sceneIdx][0];
    stateT = 0;
    thinkDots = 0;
    sneezeShake = 0;
    mouthOpen = 0;
    speechText = '';
    speechAlpha = 0;
  }

  function loop() {
    t++;
    stateT++;
    const [curState, dur] = SCENE[sceneIdx];

    /* ── blink logic ── */
    blinkCd--;
    if (blinkCd <= 0) { eyeL = 6; blinkCd = 60+Math.random()*60; }
    if (eyeL > 0) eyeL--;

    /* ── state-specific behavior ── */
    switch(state) {
      case STATE.ENTER:
        bodyBob  = Math.sin(t*.12)*4;
        antennaBob = 8;
        armSwing = 0;
        headTilt = 0;
        // drop in from top
        break;

      case STATE.WAVE:
        bodyBob  = Math.sin(t*.10)*6;
        armSwing = -1.1 + Math.sin(t*.18)*.6;  // wave arm up-down
        antennaBob = 14;
        headTilt = Math.sin(t*.06) * 1.2;
        mouthOpen = Math.abs(Math.sin(t*.1))*5;
        if (stateT===1) { speechText='Hello!! 👋'; speechAlpha=0; }
        speechAlpha = Math.min(speechAlpha+.06, 1);
        break;

      case STATE.LOOK:
        bodyBob  = Math.sin(t*.08)*3;
        armSwing = -0.3;
        headTilt = Math.sin(t*.04)*2.5;  // look left/right
        antennaBob = 6;
        mouthOpen = 0;
        if (stateT===1) { speechText=''; speechAlpha=0; }
        speechAlpha = Math.max(speechAlpha-.08, 0);
        break;

      case STATE.DANCE:
        bodyBob  = Math.sin(t*.16)*10;
        armSwing = Math.sin(t*.18)*1.0;
        headTilt = Math.sin(t*.18)*3;
        antennaBob = 20;
        mouthOpen = 8;
        if (stateT===1) {
          speechText='Let\'s go!! 🎉'; speechAlpha=0;
          showQuip(QUIPS[quipIdx++ % QUIPS.length]);
        }
        speechAlpha = Math.min(speechAlpha+.07, 1);
        break;

      case STATE.THINK:
        bodyBob  = Math.sin(t*.06)*2;
        armSwing = -0.5;
        headTilt = 1.2;
        antennaBob = 4;
        mouthOpen = 0;
        thinkDots = Math.min(stateT*1.2, 60);
        if (stateT===1) { speechText=''; speechAlpha=0; showQuip(QUIPS[quipIdx++ % QUIPS.length]); }
        break;

      case STATE.SNEEZE:
        bodyBob  = -Math.abs(Math.sin(t*.25))*6;
        headTilt = Math.sin(t*.3)*2;
        armSwing = -0.2;
        antennaBob = 20;
        // build up then release
        if (stateT < 30) {
          mouthOpen = stateT*.3;
          sneezeShake = 0;
          if (stateT===1) { speechText='Ahh...'; speechAlpha=0; }
          speechAlpha = Math.min(speechAlpha+.1, 1);
        } else {
          mouthOpen = Math.max(mouthOpen - 1.5, 0);
          sneezeShake = Math.max(60-stateT, 0)*.6;
          if (stateT===30) { speechText='CHOO! 🤧'; speechAlpha=0; }
          speechAlpha = Math.min(speechAlpha+.12, 1);
        }
        break;

      case STATE.COFFEE:
        bodyBob  = Math.sin(t*.08)*4;
        coffeeAngle = Math.sin(t*.05)*.3;
        armSwing = -1.2; // right arm up holding cup
        headTilt = Math.sin(t*.04)*.8;
        antennaBob = 8;
        mouthOpen = 4;
        if (stateT===1) { speechText='Mmm ☕ Coffee!'; speechAlpha=0; showQuip(QUIPS[quipIdx++ % QUIPS.length]); }
        speechAlpha = Math.min(speechAlpha+.06, 1);
        break;

      case STATE.EXIT:
        exitSlide = stateT * 14;
        speechAlpha = Math.max(speechAlpha-.06, 0);
        bodyBob = -exitSlide*.3;
        if (stateT===1) { speechText='Bye! 🚀'; speechAlpha=1; }
        if (!doneFlag && exitSlide > 300) {
          doneFlag = true;
          cancelAnimationFrame(rafId);
          ov.style.transition = 'opacity .5s ease';
          ov.style.opacity = '0';
          setTimeout(() => { ov.remove(); showMainSite(visitorName); }, 550);
          return;
        }
        break;
    }

    /* ── advance scene ── */
    if (stateT >= dur && sceneIdx < SCENE.length-1) nextState();

    drawRobot(bodyBob, headTilt, armSwing, eyeL, mouthOpen, sneezeShake, coffeeAngle, exitSlide > 0 ? -exitSlide : 0);

    rafId = requestAnimationFrame(loop);
  }

  /* reveal greeting text after wave starts */
  setTimeout(() => {
    const g = document.getElementById('robotGreet');
    const s = document.getElementById('robotSub');
    if (g) { g.style.opacity='1'; g.style.transform='translateY(0)'; }
    if (s) { s.style.opacity='1'; }
  }, 900);

  /* skip button */
  skipBtn.onclick = () => {
    cancelAnimationFrame(rafId);
    ov.style.transition='opacity .4s ease';
    ov.style.opacity='0';
    setTimeout(() => { ov.remove(); showMainSite(visitorName); }, 420);
  };

  rafId = requestAnimationFrame(loop);
}

function initBootCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const pts = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 1.5 + 0.3,
  }));

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(41,98,255,0.35)';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
}

function showMainSite(visitorName) {
  const main = document.getElementById('mainSite');
  if (!main) return;

  main.style.display = 'block';

  /* Personalize greeting */
  const greeting = document.getElementById('hhGreeting');
  if (greeting && visitorName) {
    greeting.textContent = `WELCOME, ${visitorName.toUpperCase()},`;
  }

  /* Zoom-in page transition */
  requestAnimationFrame(() => {
    main.classList.add('visible');
    main.style.opacity = '1';
  });

  startPortfolio();
}

/* ══════════════════════════════════════════════════════════
   SCROLL PROGRESS BAR
══════════════════════════════════════════════════════════ */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  const update = () => {
    const total = document.body.scrollHeight - window.innerHeight;
    const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ══════════════════════════════════════════════════════════
   NAV ACTIVE STATE + SCROLL BEHAVIOR
══════════════════════════════════════════════════════════ */
function initNavActive() {
  const nav      = document.getElementById('topNav');
  const navLinks = document.querySelectorAll('.nav-link.nav-anchor');
  const sections = document.querySelectorAll('section[id]');

  const onScroll = () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(link => {
      const section = (link.getAttribute('href') || '').replace('#', '');
      link.classList.toggle('active', section === current);

      /* Kinetic typography: bold section titles in view */
      if (section === current) {
        const sec = document.getElementById(section);
        const title = sec?.querySelector('.sec-title');
        if (title) title.classList.add('in-view');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ══════════════════════════════════════════════════════════
   TOPOLOGY NAV — ANIMATED SVG LINES
══════════════════════════════════════════════════════════ */
function initTopologyNav() {
  const svg   = document.getElementById('navTopologySVG');
  const nodes = document.querySelectorAll('.nav-node-dot');
  if (!svg || nodes.length < 2) return;

  const drawLines = () => {
    svg.innerHTML = '';
    const navRect = svg.getBoundingClientRect();
    const nodePositions = Array.from(nodes).map(n => {
      const r = n.getBoundingClientRect();
      return {
        x: r.left - navRect.left + r.width / 2,
        y: r.top  - navRect.top  + r.height / 2
      };
    });

    nodePositions.forEach((pos, i) => {
      if (i === 0) return;
      const prev = nodePositions[i - 1];
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', prev.x);
      line.setAttribute('y1', prev.y);
      line.setAttribute('x2', pos.x);
      line.setAttribute('y2', pos.y);
      line.classList.add('topo-line');
      line.style.animationDelay = `${0.8 + i * 0.15}s`;
      svg.appendChild(line);
    });
  };

  drawLines();
  window.addEventListener('resize', drawLines);

  /* Glow lines on nav link hover */
  nodes.forEach((node, i) => {
    const parent = node.closest('.nav-link');
    if (!parent) return;
    parent.addEventListener('mouseenter', () => {
      svg.querySelectorAll('line').forEach((l, li) => {
        if (li === i - 1 || li === i) l.classList.add('glow');
      });
    });
    parent.addEventListener('mouseleave', () => {
      svg.querySelectorAll('line').forEach(l => l.classList.remove('glow'));
    });
  });
}

/* ══════════════════════════════════════════════════════════
   SMOOTH SCROLL
══════════════════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('.nav-anchor').forEach(el => {
    el.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('topNav')?.offsetHeight || 68;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
      closeMobileDrawer();
    });
  });
}

/* ══════════════════════════════════════════════════════════
   MOBILE DRAWER
══════════════════════════════════════════════════════════ */
function initMobileDrawer() {
  const hamburger = document.getElementById('hamburgerBtn');
  const drawer    = document.getElementById('mobileDrawer');
  const closeBtn  = document.getElementById('mobClose');
  const overlay   = document.getElementById('mobOverlay');
  if (!hamburger || !drawer) return;

  hamburger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  if (closeBtn) closeBtn.addEventListener('click', closeMobileDrawer);
  if (overlay)  overlay.addEventListener('click', closeMobileDrawer);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobileDrawer(); });
}

function closeMobileDrawer() {
  const drawer    = document.getElementById('mobileDrawer');
  const hamburger = document.getElementById('hamburgerBtn');
  if (!drawer) return;
  drawer.classList.remove('open');
  if (hamburger) { hamburger.classList.remove('open'); hamburger.setAttribute('aria-expanded', 'false'); }
  document.body.style.overflow = '';
}

/* ══════════════════════════════════════════════════════════
   FAB
══════════════════════════════════════════════════════════ */
function initFAB() {
  const fabContainer = document.getElementById('fabContainer');
  const fabMain      = document.getElementById('fabMain');
  if (!fabMain || !fabContainer) return;

  const toggleVis = () => fabContainer.classList.toggle('fab-visible', window.scrollY > 300);
  window.addEventListener('scroll', toggleVis, { passive: true });
  toggleVis();

  fabMain.addEventListener('click', () => {
    const open = fabContainer.classList.toggle('open');
    fabMain.setAttribute('aria-expanded', String(open));
    const iconMain  = fabMain.querySelector('.fab-icon-main');
    const iconClose = fabMain.querySelector('.fab-icon-close');
    if (iconMain)  iconMain.style.display  = open ? 'none' : '';
    if (iconClose) iconClose.style.display = open ? '' : 'none';
  });

  document.addEventListener('click', (e) => {
    if (!fabContainer.contains(e.target)) fabContainer.classList.remove('open');
  });
}

/* ══════════════════════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════════════════════ */
function initCursor() {
  const core  = document.getElementById('cursorCore');
  const orbit = document.getElementById('cursorOrbit');
  if (!core || !orbit) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let ox = 0, oy = 0;

  document.addEventListener('mousemove', (e) => {
    core.style.left = e.clientX + 'px';
    core.style.top  = e.clientY + 'px';
  });

  (function lerp() {
    const cx = parseFloat(core.style.left) || 0;
    const cy = parseFloat(core.style.top)  || 0;
    ox += (cx - ox) * 0.12;
    oy += (cy - oy) * 0.12;
    orbit.style.left = ox + 'px';
    orbit.style.top  = oy + 'px';
    requestAnimationFrame(lerp);
  })();

  document.querySelectorAll('a, button, .bento-card').forEach(el => {
    el.addEventListener('mouseenter', () => { core.classList.add('hover'); orbit.classList.add('hover'); });
    el.addEventListener('mouseleave', () => { core.classList.remove('hover'); orbit.classList.remove('hover'); });
  });
}

/* ══════════════════════════════════════════════════════════
   EDUCATION TABS
══════════════════════════════════════════════════════════ */
function initEduTabs() {
  const tabs  = document.querySelectorAll('.edu-tab');
  const panes = document.querySelectorAll('.edu-pane');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const idx = this.dataset.tab;
      tabs.forEach(t  => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      panes.forEach(p => { p.classList.remove('active'); p.hidden = true; });
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');
      const target = document.getElementById('ep' + idx);
      if (target) { target.classList.add('active'); target.hidden = false; }
    });
  });
}

/* ══════════════════════════════════════════════════════════
   SLA RING ANIMATION
══════════════════════════════════════════════════════════ */
function initRingAnimation() {
  const ring   = document.getElementById('slaRing');
  const valEl  = document.getElementById('ringVal');
  if (!ring) return;

  const total  = 534; /* circumference */
  const target = 0.95;
  let triggered = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !triggered) {
      triggered = true;
      ring.style.strokeDashoffset = total * (1 - target);
      /* Animate number */
      let val = 0;
      const dur = 1500;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const ease = t < 0.5 ? 2*t*t : -1+(4-2*t)*t;
        val = Math.round(ease * 95);
        if (valEl) valEl.textContent = val;
        if (t < 1) requestAnimationFrame(step);
        else if (valEl) valEl.textContent = 95;
      };
      requestAnimationFrame(step);
      observer.disconnect();
    }
  }, { threshold: 0.4 });

  const wrap = ring.closest('.about-sla-ring');
  if (wrap) observer.observe(wrap);
}

/* ══════════════════════════════════════════════════════════
   COUNTER ANIMATION
══════════════════════════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const ease = (t) => t < 0.5 ? 2*t*t : -1+(4-2*t)*t;

  const animateEl = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const dur    = 1600;
    const start  = performance.now();
    const step   = (now) => {
      const t = Math.min((now - start) / dur, 1);
      el.textContent = Math.floor(ease(t) * target);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateEl(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════════════════
   HERO CANVAS — PARTICLE CONSTELLATION
══════════════════════════════════════════════════════════ */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  if (window.matchMedia('(max-width: 768px)').matches) return;

  const ctx = canvas.getContext('2d');
  let w, h, pts = [];

  const resize = () => {
    w = canvas.width  = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * w;
      this.y  = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.28;
      this.vy = (Math.random() - 0.5) * 0.28;
      this.r  = Math.random() * 1.2 + 0.3;
      this.a  = Math.random() * 0.35 + 0.08;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,87,34,${this.a})`;
      ctx.fill();
    }
  }

  const COUNT = Math.min(Math.floor((w * h) / 16000), 80);
  for (let i = 0; i < COUNT; i++) pts.push(new Particle());

  const loop = () => {
    ctx.clearRect(0, 0, w, h);
    pts.forEach(p => { p.update(); p.draw(); });
    /* Draw connecting lines */
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < 110) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(41,98,255,${0.07*(1-d/110)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  };
  loop();
}

/* ══════════════════════════════════════════════════════════
   MAGNETIC BUTTONS
══════════════════════════════════════════════════════════ */
function initMagneticBtns() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.btn-magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width  / 2) * 0.2;
      const dy = (e.clientY - rect.top  - rect.height / 2) * 0.2;
      btn.style.transform = `translate(${dx}px,${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

/* ══════════════════════════════════════════════════════════
   HERO FLOATING NODES
══════════════════════════════════════════════════════════ */
function initHeroNodes() {
  document.querySelectorAll('.hnode').forEach((node, i) => {
    node.style.setProperty('--float-range', `${14 + i * 3}px`);
  });
}

/* ══════════════════════════════════════════════════════════
   GLITCH LINE ANIMATION
══════════════════════════════════════════════════════════ */
function initGlitchLines() {
  const lines = document.querySelectorAll('.glitch-line');
  setInterval(() => {
    lines.forEach(line => {
      if (Math.random() > 0.96) {
        line.style.opacity = '1';
        setTimeout(() => { line.style.opacity = '0'; }, 70 + Math.random() * 130);
      }
    });
  }, 220);
}

/* ══════════════════════════════════════════════════════════
   HERO TERMINAL — SYSTEM BOOT TYPEWRITER
══════════════════════════════════════════════════════════ */
function initHeroTerminal() {
  const body = document.getElementById('htBody');
  if (!body) return;

  const lines = [
    { label: 'SYSTEM_LOAD', val: 'Sajid Mehmood // IT_Systems_Engineer' },
    { label: 'CREDENTIAL', val: 'CCNA_200-301 // CERT#9726449' },
    { label: 'LOCATION', val: 'Doha, Qatar // lat:25.2854°N lon:51.5310°E' },
    { label: 'SLA_TARGET', val: '95% // UPTIME: 99.9% // SITES: 10+' },
    { label: 'STATUS', val: 'AVAILABLE // ENTERPRISE_READY' },
  ];

  let lineIdx = 0;
  const cursor = document.createElement('span');
  cursor.className = 'ht-cursor';

  const typeLine = (lineData, onDone) => {
    const el = document.createElement('div');
    el.className = 'ht-line';
    el.innerHTML = `<span class="ht-prompt">${lineData.label}</span><span class="ht-sep">›</span> `;
    const valSpan = document.createElement('span');
    valSpan.className = 'ht-val';
    el.appendChild(valSpan);
    el.appendChild(cursor);
    body.appendChild(el);

    let i = 0;
    const interval = setInterval(() => {
      valSpan.textContent += lineData.val[i++];
      if (i >= lineData.val.length) {
        clearInterval(interval);
        el.removeChild(cursor);
        setTimeout(onDone, 120);
      }
    }, 28);
  };

  const next = () => {
    if (lineIdx >= lines.length) {
      /* Terminal done — add blinking cursor at end */
      const last = body.lastElementChild;
      if (last) last.appendChild(cursor);
      return;
    }
    typeLine(lines[lineIdx++], next);
  };

  setTimeout(next, 600);
}

/* ══════════════════════════════════════════════════════════
   TYPEWRITER — NAV LOGO
══════════════════════════════════════════════════════════ */
function initTypewriter() {
  const el = document.querySelector('.nav-logo-name');
  if (!el) return;
  const text = 'SAJID.MK';
  let i = 0;
  el.textContent = '';
  const type = () => {
    if (i < text.length) { el.textContent += text[i++]; setTimeout(type, 70); }
  };
  setTimeout(type, 900);
}

/* ══════════════════════════════════════════════════════════
   DEV MODE TOGGLE
══════════════════════════════════════════════════════════ */
function initDevMode() {
  const btn = document.getElementById('devModeToggle');
  const lbl = document.getElementById('dmtModeLabel');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const active = document.body.classList.toggle('dev-mode');
    btn.classList.toggle('dev-active', active);
    if (lbl) lbl.textContent = active ? 'DEV' : 'MINIMAL';
  });
}

/* ══════════════════════════════════════════════════════════
   SCROLL REVEAL (stagger)
══════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.exp-item, .arsenal-cat, .cert-card, .bento-card, .ach-item, .astat');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = (parseInt(el.dataset.delay || 0) || 0);
        setTimeout(() => el.classList.add('reveal-visible'), delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach((el, i) => {
    el.classList.add('reveal-up');
    el.dataset.delay = (i % 4) * 80;
    observer.observe(el);
  });

  /* Add .visible class to .reveal-up when in view */
  const allReveal = document.querySelectorAll('.reveal-up');
  const obs2 = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs2.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  allReveal.forEach(el => obs2.observe(el));
}

/* ══════════════════════════════════════════════════════════
   INJECT DYNAMIC KEYFRAMES
══════════════════════════════════════════════════════════ */
function injectDynamicStyles() {
  if (document.getElementById('smDynStyles')) return;
  const style = document.createElement('style');
  style.id = 'smDynStyles';
  style.textContent = `
    @keyframes floatNode {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50%       { transform: translateY(calc(-1 * var(--float-range, 14px))) rotate(5deg); }
    }
    .hpf-node { animation: floatNode 6s ease-in-out infinite; }
    .hpf-node-1 { animation-delay: 0s; }
    .hpf-node-2 { animation-delay: -1.5s; }
    .hpf-node-3 { animation-delay: -3s; }
    .hpf-node-4 { animation-delay: -4.5s; }

    .gate-exit { animation: gateSlideUp 0.75s cubic-bezier(.76,0,.24,1) forwards !important; }
    @keyframes gateSlideUp { to { transform: translateY(-100%); opacity: 0; } }

    .input-error { border-color: rgba(239,68,68,.6) !important; box-shadow: 0 0 0 3px rgba(239,68,68,.14) !important; }

    .shake { animation: shake 0.4s ease; }
    @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)} }

    .nav-scrolled { background: rgba(8,8,8,.97) !important; border-bottom-color: rgba(255,87,34,.2) !important; box-shadow: 0 4px 32px rgba(0,0,0,.65) !important; }

    .fab-visible { opacity: 1 !important; pointer-events: auto !important; }
    .fab-container { opacity: 0; pointer-events: none; transition: opacity .3s ease; }

    .cursor-core.hover { transform: translate(-50%,-50%) scale(2.8) !important; background: var(--cobalt) !important; }
    .cursor-orbit.hover { width: 44px !important; height: 44px !important; border-color: var(--cobalt) !important; }

    .reveal-visible { opacity: 1 !important; transform: translateY(0) !important; }

    #mainSite.visible { animation: pageZoomIn 0.5s cubic-bezier(0.4,0,0.2,1) both; }
    @keyframes pageZoomIn { from{opacity:0;transform:scale(.97)} to{opacity:1;transform:scale(1)} }

    .mobile-drawer.open .mob-overlay { opacity: 1; }
    .mobile-drawer.open .mob-panel   { transform: translateX(0) !important; }
    .hamburger.open .ham-bar--top    { transform: translateY(6.5px) rotate(45deg); }
    .hamburger.open .ham-bar--mid    { opacity: 0; }
    .hamburger.open .ham-bar--bot    { transform: translateY(-6.5px) rotate(-45deg); }

    .fab-container.open .fab-options { opacity: 1 !important; pointer-events: auto !important; transform: translateY(0) !important; }
    .fab-options { opacity: 0; pointer-events: none; transform: translateY(10px); transition: opacity .25s, transform .3s; }

    .nav-link.active { color: var(--ember-lt) !important; }
    .nav-link.active .nav-node-dot { background: var(--ember) !important; box-shadow: 0 0 10px var(--ember-glow) !important; transform: scale(1.4) !important; }
    .nav-link.active::after { transform: translateX(-50%) scaleX(1) !important; }
  `;
  document.head.appendChild(style);
}

/* ══════════════════════════════════════════════════════════
   MAIN PORTFOLIO INIT
══════════════════════════════════════════════════════════ */
function startPortfolio() {
  initScrollProgress();
  initNavActive();
  initTopologyNav();
  initSmoothScroll();
  initMobileDrawer();
  initFAB();
  initCursor();
  initEduTabs();
  initRingAnimation();
  initCounters();
  initHeroCanvas();
  initMagneticBtns();
  initHeroNodes();
  initGlitchLines();
  initTypewriter();
  initHeroTerminal();
  initDevMode();
  initScrollReveal();
}

/* ══════════════════════════════════════════════════════════
   DOM READY
══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  injectDynamicStyles();

  /* Render data-driven sections */
  renderProjects();
  renderExperience();
  renderArsenal();
  renderCerts();

  /* Gate */
  initGateInput();
  window.gateSubmit = gateSubmit;
});