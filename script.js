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
window.gateSubmit = gateSubmit;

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
      if (input) input.value = stored;
      if (nameEl) nameEl.textContent = `WELCOME BACK, ${stored.toUpperCase()},`;
      gateSubmit();
    }, 100);
  }
}

/* ══════════════════════════════════════════════════════════
   WELCOME VIDEO PAGE
══════════════════════════════════════════════════════════ */
function runBootSequence(visitorName) {
  const old = document.getElementById('bootSequence');
  if (old) old.style.display = 'none';
  showWelcomePage(visitorName);
}


function showWelcomePage(visitorName) {
  const fname = (visitorName || 'VISITOR').trim().split(' ')[0].toUpperCase();

  /* Dark full-screen backdrop */
  const backdrop = document.createElement('div');
  backdrop.id = 'welcomeOverlay';
  backdrop.style.cssText = [
    'position:fixed','inset:0','z-index:9900',
    'background:#050505',
    'display:flex','align-items:center','justify-content:center',
    'opacity:0','transition:opacity 0.8s ease',
  ].join(';');
  document.body.appendChild(backdrop);

  /* Laptop-resolution container: 1280x720, shrinks proportionally on smaller screens */
  const ov = document.createElement('div');
  ov.style.cssText = [
    'position:relative',
    'width:min(1280px,100vw)',
    'height:min(720px,56.25vw)',
    'max-height:100vh',
    'overflow:hidden',
    'border-radius:6px',
    'box-shadow:0 0 60px rgba(0,0,0,0.95)',
    'font-family:"Oxanium",sans-serif',
  ].join(';');
  backdrop.appendChild(ov);

  const video = document.createElement('video');
  video.src = 'VideoProject.mp4';
  video.autoplay = true;
  video.muted = false;
  video.playsInline = true;
  video.style.cssText = [
    'position:absolute','top:0','left:0',
    'width:100%','height:100%',
    'object-fit:contain','object-position:center center',
    'background:#050505',
    'opacity:0','transition:opacity 1s ease 0.3s',
  ].join(';');
  ov.appendChild(video);

  const vOverlay = document.createElement('div');
  vOverlay.style.cssText = [
    'position:absolute','inset:0',
    'background:linear-gradient(to bottom,rgba(5,5,5,0.45) 0%,rgba(5,5,5,0.2) 50%,rgba(5,5,5,0.75) 100%)',
    'z-index:1',
  ].join(';');
  ov.appendChild(vOverlay);

  const textWrap = document.createElement('div');
  textWrap.style.cssText = [
    'position:absolute','bottom:40px','left:0','right:0',
    'text-align:center','z-index:3','pointer-events:none',
    'opacity:0','transform:translateY(20px)',
    'transition:opacity 1s ease 1.2s, transform 1s cubic-bezier(.34,1.56,.64,1) 1.2s',
  ].join(';');
  textWrap.innerHTML =
    '<div style="font-size:clamp(11px,1.2vw,15px);font-family:\'JetBrains Mono\',monospace;color:rgba(229,199,107,0.7);letter-spacing:5px;text-transform:uppercase;margin-bottom:8px;">WELCOME, ' + fname + '</div>' +
    '<div style="font-size:clamp(20px,3.2vw,42px);font-weight:900;letter-spacing:3px;background:linear-gradient(135deg,#e5c76b,#b87333,#e5c76b);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;line-height:1.1;">SAJID MEHMOOD</div>' +
    '<div style="font-family:\'JetBrains Mono\',monospace;font-size:clamp(7px,0.85vw,11px);color:rgba(184,115,51,0.6);letter-spacing:4px;text-transform:uppercase;margin-top:8px;">IT SYSTEMS ENGINEER // CCNA CERTIFIED // DOHA, QATAR</div>';
  ov.appendChild(textWrap);

  const skipBtn = document.createElement('button');
  skipBtn.textContent = 'Skip \u2192';
  skipBtn.style.cssText = [
    'position:absolute','bottom:14px','right:18px','z-index:10',
    'background:rgba(184,115,51,0.1)','border:1px solid rgba(184,115,51,0.35)',
    'color:rgba(229,199,107,0.8)','border-radius:6px','padding:6px 16px',
    'font-family:"JetBrains Mono",monospace','font-size:11px',
    'cursor:pointer','letter-spacing:.5px','transition:all .2s',
  ].join(';');
  skipBtn.onmouseover  = function() { skipBtn.style.background='rgba(184,115,51,0.22)'; skipBtn.style.color='#fff'; };
  skipBtn.onmouseleave = function() { skipBtn.style.background='rgba(184,115,51,0.1)';  skipBtn.style.color='rgba(229,199,107,0.8)'; };
  ov.appendChild(skipBtn);

  requestAnimationFrame(function() {
    backdrop.style.opacity = '1';
    setTimeout(function() {
      video.style.opacity = '1';
      textWrap.style.opacity = '1';
      textWrap.style.transform = 'translateY(0)';
    }, 100);
  });

  var goToMain = function() {
    backdrop.style.transition = 'opacity 0.6s ease';
    backdrop.style.opacity = '0';
    setTimeout(function() { backdrop.remove(); showMainSite(visitorName); }, 650);
  };

  skipBtn.onclick = goToMain;
  video.addEventListener('ended', goToMain);
  video.addEventListener('error', function() { setTimeout(goToMain, 500); });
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