/* ==========================================================================
   PORTFOLIO_DATA — Single source of truth for content, links & metrics.
   Update values here (e.g., LinkedIn URL, metrics, resume path, role dates)
   and the page stays synchronized automatically.
   ========================================================================== */
const PORTFOLIO_DATA = {
  profile: {
    name: "Mishika Sethi",
    brandName: "MISHIKA SETHI",
    brandTag: "// PROD.ENG",
    roleTitle: "FinTech Production Engineer & Technical Analyst",
    statusText: "Systems Operational · Production Engineering & FinTech Ops",
    headline: "Keeping Global Electronic Trading Platforms Resilient, Automated, and Connected.",
    subheadline:
      "Technical Analyst with 3.5 years of experience in production engineering, Fixed Income market connectivity, and Python/Bash automation for global banking platforms at ION Trading.",
    copyrightYear: 2026,
    footerNote: "Built for reliability & speed",
  },

  contact: {
    email: "sethimishika19@gmail.com",
    // Update this placeholder once the exact LinkedIn vanity URL is confirmed
    linkedinUrl: "https://linkedin.com/in/mishika-sethi",
    resumeUrl: "./Mishika_Sethi_Resume.pdf",
    resumeFilename: "Mishika_Sethi_Resume.pdf",
    heading: "Let's Connect",
    subtext:
      "Open to discussions on Production Engineering, SRE, Technical Operations, and FinTech Infrastructure roles.",
  },

  telemetry: [
    {
      value: "80+",
      unit: "ENVS",
      accent: false,
      description:
        "Deployed trading environments supported (+ 12 on-prem global client environments across US & EU)",
    },
    {
      value: "1,000+",
      unit: "RCA",
      accent: false,
      description:
        "Production incidents investigated & resolved across P1/P2 SLAs and root-cause analysis",
    },
    {
      value: "95%",
      unit: "AUTO",
      accent: true,
      description:
        "Reduction in manual monitoring dependency via Python & LLaMA intelligent alerting",
    },
    {
      value: "80%",
      unit: "STABILITY",
      accent: true,
      description:
        "Fewer post-deployment issues & 55% faster FIX connectivity validation across 8 gateways",
    },
  ],

  caseStudies: [
    {
      id: "CS-01",
      title: "End-to-End Trading Gateway Implementation & Market Connectivity",
      tags: [
        { label: "ION MarketView", tone: "cyan" },
        { label: "FIX Protocol", tone: "cyan" },
        { label: "CME iLink3", tone: "cyan" },
        { label: "Linux", tone: "neutral" },
        { label: "AWS", tone: "neutral" },
      ],
      contextHtml:
        "Led end-to-end implementation of 8 ION trading gateways across hosted platforms covering major futures exchanges (<strong>ICE, Eurex, CME</strong>), cash markets, and liquidity providers (<strong>Virtu, Jump, BrokerTec, MTS</strong>).",
      executionHtml:
        "Coordinated across 6+ cross-functional teams (Market, Exchange, Network, Infrastructure, Windows, and Citrix) to deliver gateway rollouts, regression checks, and end-to-end FIX connectivity validation with trading desks.",
      outcomes: [
        { strong: "55% faster", text: "connectivity validation" },
        { strong: "80% fewer", text: "post-deployment issues" },
        { strong: "8 gateways", text: "live across futures & cash venues" },
      ],
      diagramCaption:
        "End-to-end FIX & CME iLink3 connectivity topology across hosted Linux / AWS trading gateways.",
    },
    {
      id: "CS-02",
      title: "Automated Production Monitoring & Intelligent Alerting",
      tags: [
        { label: "Python", tone: "cyan" },
        { label: "Bash", tone: "cyan" },
        { label: "Jenkins", tone: "neutral" },
        { label: "LLaMA", tone: "cyan" },
        { label: "Microsoft Teams", tone: "neutral" },
      ],
      contextHtml:
        "Eliminated high-touch manual health checks and noisy incident triage across multi-environment trading infrastructure.",
      executionHtml:
        "Engineered Python and Bash health-check workflows orchestrated via Jenkins, integrating <strong>LLaMA-based sentiment analysis</strong> to classify operational anomalies and automatically route structured alerts to <strong>Microsoft Teams</strong> and <strong>Outlook</strong>.",
      outcomes: [
        { strong: "95% reduction", text: "in manual monitoring dependency" },
        { strong: "Automated", text: "multi-channel alerting (Teams & Outlook)" },
        { strong: "Faster triage", text: "via AI-assisted anomaly classification" },
      ],
      diagramCaption:
        "Automated multi-environment health-check pipeline with LLaMA anomaly classification and dual-channel dispatch.",
    },
  ],

  experience: {
    role: "Technical Analyst",
    company: "ION Trading India Pvt. Ltd.",
    location: "Noida, India",
    dates: "July 2023 – Present",
    duration: "3.5 yrs",
    filters: [
      "All",
      "Capital Markets",
      "Incident & Prod Ops",
      "Automation & Releases",
      "Leadership",
    ],
    bullets: [
      {
        category: "Incident & Prod Ops",
        tone: "neutral",
        badge: null,
        html: "Supported mission-critical trading platforms across <strong>80+ deployed environments</strong> and <strong>12 on-premises client environments</strong> spanning US and European markets.",
      },
      {
        category: "Incident & Prod Ops",
        tone: "neutral",
        badge: "P1 / P2 SLA",
        html: "Investigated <strong>1,000+ production incidents</strong> across ION components, managing <strong>P1/P2 escalations</strong>, SLA commitments, trading-impact prioritization, and client-facing Root Cause Analysis (RCA).",
      },
      {
        category: "Incident & Prod Ops",
        tone: "neutral",
        badge: null,
        html: "Analyzed production logs and application telemetry using <strong>Linux utilities (<code>grep</code>, <code>awk</code>, <code>tail</code>)</strong>, <strong>Kibana</strong>, and <strong>SQL</strong> to diagnose anomalies and validate trade and post-trade data.",
      },
      {
        category: "Capital Markets",
        tone: "cyan",
        badge: null,
        html: "Operated across Fixed Income and electronic trading workflows including <strong>Rates, Credit, Bonds, RFQs, pricing, quoting, trade management, and auto-hedging</strong>.",
      },
      {
        category: "Automation & Releases",
        tone: "emerald",
        badge: null,
        html: "Built automated <strong>Python/Bash health checks</strong>, <strong>Jenkins monitoring jobs</strong>, and operational alerts to eliminate repetitive toil.",
      },
      {
        category: "Automation & Releases",
        tone: "emerald",
        badge: null,
        html: "Led production deployments, configuration changes, weekend patching, regression testing, and end-to-end market connectivity validation with trading desks.",
      },
      {
        category: "Leadership",
        tone: "neutral",
        badge: null,
        html: "Authored operational runbooks and RCA documentation in <strong>Jira</strong> and <strong>Confluence</strong>; trained and mentored <strong>5 new joiners</strong> on Fixed Income fundamentals, MarketView architecture, and D2D/D2C connectivity.",
      },
    ],
  },

  stack: [
    {
      title: "Capital Markets & Trading",
      featured: true,
      badge: "Core Domain",
      icon: "trend",
      items: [
        { label: "ION MarketView", accent: true },
        { label: "Fixed Income", accent: true },
        { label: "MMI" },
        { label: "PXE" },
        { label: "RefData" },
        { label: "D2D / D2C" },
        { label: "FIX", accent: true },
        { label: "CME iLink3", accent: true },
        { label: "MiFID II" },
        { label: "Rates" },
        { label: "Credit" },
        { label: "Bonds" },
        { label: "RFQ" },
      ],
    },
    {
      title: "Production Operations",
      featured: false,
      icon: "shield",
      items: [
        "Incident Management",
        "P1 / P2 Escalations",
        "RCA",
        "Log Analysis",
        "ITIL / ITSM",
        "SLA Management",
        "Release Management",
        "Troubleshooting",
      ],
    },
    {
      title: "Programming & Scripting",
      featured: false,
      icon: "code",
      items: ["Python", "Bash / Shell", "SQL", "Java"],
    },
    {
      title: "Infrastructure & Systems",
      featured: false,
      icon: "server",
      items: ["Linux", "AWS", "Docker", "Process Monitoring", "Service Management"],
    },
    {
      title: "Monitoring & Automation",
      featured: false,
      icon: "pulse",
      items: [
        "Kibana",
        "Grafana",
        "Jenkins",
        "Operational Alerting",
        "LLaMA",
        "Automation",
      ],
    },
    {
      title: "Tooling & Workflows",
      featured: false,
      icon: "git",
      items: ["Git", "Nexus", "REST APIs", "Postman", "Jira", "Confluence", "CI/CD", "SDLC"],
    },
  ],

  education: {
    degree: "B.Tech in Computer Science",
    institution: "Kurukshetra University, Kurukshetra, India",
    period: "2019 – 2023",
    badge: "CGPA: 9.04 / 10",
  },

  mentorship: {
    org: "ION Trading",
    title: "Mentorship & Knowledge Sharing",
    bodyHtml:
      "Trained and mentored <strong>5 engineers</strong> on Fixed Income fundamentals, <strong>ION MarketView</strong> architecture, and D2D/D2C connectivity, alongside authoring operational runbooks and incident RCA documentation in <strong>Confluence</strong> and <strong>Jira</strong>.",
  },
};

/* ==========================================================================
   ICON HELPERS (consistent 1.75px stroke inline SVGs)
   ========================================================================== */
const ICONS = {
  trend: '<path d="M3 17l6-6 4 4 8-8"></path><path d="M14 7h7v7"></path>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></path><path d="m9 12 2 2 4-4"></path>',
  code: '<path d="m8 9-4 3 4 3m8-6 4 3-4 3m-5 4 2-14"></path>',
  server: '<rect x="3" y="4" width="18" height="6" rx="2"></rect><rect x="3" y="14" width="18" height="6" rx="2"></rect><circle cx="7" cy="7" r="1"></circle><circle cx="7" cy="17" r="1"></circle>',
  pulse: '<path d="M22 12h-4l-3 7-4-14-3 7H2"></path>',
  git: '<circle cx="6" cy="6" r="2.5"></circle><circle cx="18" cy="6" r="2.5"></circle><circle cx="6" cy="18" r="2.5"></circle><path d="M6 8.5v7M8.5 6H15.5M18 8.5a6.5 6.5 0 0 1-6.5 6.5H8.5"></path>',
  hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"></path>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>',
  download: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"></path>',
  external: '<path d="M7 17 17 7M9 7h8v8"></path>',
  theme: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>',
};

function svgIcon(name, cls = "icon icon-sm") {
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.hash}</svg>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ==========================================================================
   SYNC DOM FROM PORTFOLIO_DATA (keeps static HTML as ATS/no-JS baseline)
   ========================================================================== */
function syncPortfolioData() {
  const { profile, contact, telemetry, caseStudies, experience, stack, education, mentorship } = PORTFOLIO_DATA;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("hero-headline", profile.headline);
  setText("hero-subheadline", profile.subheadline);
  setText("footer-copy", `© ${profile.copyrightYear} ${profile.name}`);
  setText("footer-meta", profile.footerNote);

  const statusText = document.querySelector("#hero-status .status-text");
  if (statusText) statusText.textContent = profile.statusText;

  const brandName = document.querySelector(".brand-name");
  const brandTag = document.querySelector(".brand-tag");
  if (brandName) brandName.textContent = profile.brandName;
  if (brandTag) brandTag.textContent = profile.brandTag;

  document.querySelectorAll("[data-resume-link]").forEach((el) => {
    el.setAttribute("href", contact.resumeUrl);
    el.setAttribute("download", contact.resumeFilename);
  });
  document.querySelectorAll("[data-linkedin-link]").forEach((el) => {
    el.setAttribute("href", contact.linkedinUrl);
  });
  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.setAttribute("href", `mailto:${contact.email}`);
    el.textContent = contact.email;
  });

  // Telemetry strip
  const telemetryEl = document.getElementById("telemetry-strip");
  if (telemetryEl && Array.isArray(telemetry)) {
    telemetryEl.innerHTML = telemetry
      .map(
        (m) => `
      <article class="telemetry-card">
        <div class="telemetry-head">
          <span class="telemetry-value${m.accent ? " telemetry-accent" : ""}">${escapeHtml(m.value)}</span>
          <span class="telemetry-unit">${escapeHtml(m.unit)}</span>
        </div>
        <p class="telemetry-desc">${escapeHtml(m.description)}</p>
      </article>`
      )
      .join("");
  }

  // Sync Case Study prose, tags & outcomes while keeping authored inline SVGs intact
  const caseCards = document.querySelectorAll("#case-studies-container .case-card");
  caseStudies.forEach((cs, idx) => {
    const card = caseCards[idx];
    if (!card) return;
    const indexEl = card.querySelector(".case-index");
    const titleEl = card.querySelector(".case-title");
    const tagsEl = card.querySelector(".tag-row");
    const details = card.querySelectorAll(".case-detail p");
    const outcomesEl = card.querySelector(".outcome-row");
    const captionEl = card.querySelector(".arch-caption");

    if (indexEl) indexEl.textContent = cs.id;
    if (titleEl) titleEl.textContent = cs.title;
    if (tagsEl) {
      tagsEl.innerHTML = cs.tags
        .map(
          (t) =>
            `<span class="mono-tag${t.tone === "cyan" ? " mono-tag-cyan" : ""}">${escapeHtml(t.label)}</span>`
        )
        .join("");
    }
    if (details[0]) details[0].innerHTML = cs.contextHtml;
    if (details[1]) details[1].innerHTML = cs.executionHtml;
    if (outcomesEl) {
      outcomesEl.innerHTML = cs.outcomes
        .map(
          (o) =>
            `<span class="outcome-pill"><strong>${escapeHtml(o.strong)}</strong> ${escapeHtml(o.text)}</span>`
        )
        .join("");
    }
    if (captionEl) captionEl.textContent = cs.diagramCaption;
  });

  // Experience panel
  const roleEl = document.querySelector(".experience-role");
  const companyEl = document.querySelector(".experience-company");
  const dateEl = document.querySelector(".experience-meta .mono-date");
  const durEl = document.querySelector(".experience-meta .mono-duration");
  if (roleEl) roleEl.textContent = experience.role;
  if (companyEl) {
    companyEl.innerHTML = `<strong>${escapeHtml(experience.company)}</strong> · ${escapeHtml(experience.location)}`;
  }
  if (dateEl) dateEl.textContent = experience.dates;
  if (durEl) durEl.textContent = experience.duration;

  const filterBar = document.getElementById("experience-filters");
  if (filterBar) {
    filterBar.innerHTML = experience.filters
      .map((cat, idx) => {
        const count =
          cat === "All"
            ? experience.bullets.length
            : experience.bullets.filter((b) => b.category === cat).length;
        return `
          <button type="button" class="filter-pill${idx === 0 ? " is-active" : ""}" data-filter="${escapeHtml(cat)}" aria-pressed="${idx === 0}">
            <span>${escapeHtml(cat)}</span><span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");
  }

  const expList = document.getElementById("experience-list");
  if (expList) {
    expList.innerHTML = experience.bullets
      .map((b) => {
        const badgeCls =
          b.tone === "cyan"
            ? "cat-badge cat-badge-cyan"
            : b.tone === "emerald"
              ? "cat-badge cat-badge-emerald"
              : "cat-badge";
        const incident = b.badge
          ? `<span class="incident-badge">${escapeHtml(b.badge)}</span>`
          : "";
        return `
          <li class="exp-item" data-category="${escapeHtml(b.category)}">
            <div class="exp-tags">
              <span class="${badgeCls}">${escapeHtml(b.category)}</span>
              ${incident}
            </div>
            <p class="exp-text">${b.html}</p>
          </li>`;
      })
      .join("");
  }

  // Stack matrix bento grid
  const stackEl = document.getElementById("stack-container");
  if (stackEl) {
    stackEl.innerHTML = stack
      .map((group) => {
        const iconCls = group.featured ? "stack-icon stack-icon-cyan" : "stack-icon";
        const coreBadge = group.badge
          ? `<span class="core-badge">${escapeHtml(group.badge)}</span>`
          : "";
        const pills = group.items
          .map((item) => {
            const label = typeof item === "string" ? item : item.label;
            const accent = typeof item === "object" && item.accent;
            return `<li class="stack-pill${accent ? " stack-pill-accent" : ""}">${escapeHtml(label)}</li>`;
          })
          .join("");
        return `
          <article class="stack-card${group.featured ? " stack-card-featured" : ""}">
            <div class="stack-card-head">
              <span class="${iconCls}" aria-hidden="true">${svgIcon(group.icon)}</span>
              <h3 class="stack-title">${escapeHtml(group.title)}</h3>
              ${coreBadge}
            </div>
            <ul class="pill-list" aria-label="${escapeHtml(group.title)} skills">
              ${pills}
            </ul>
          </article>`;
      })
      .join("");
  }

  // Education & Mentorship
  const eduTitle = document.querySelector("#edu-mentorship-container .info-card:first-child .info-title");
  const eduSub = document.querySelector("#edu-mentorship-container .info-card:first-child .info-subtitle");
  const eduDate = document.querySelector("#edu-mentorship-container .info-card:first-child .mono-date");
  const eduBadge = document.querySelector("#edu-mentorship-container .cgpa-badge");
  if (eduTitle) eduTitle.textContent = education.degree;
  if (eduSub) eduSub.textContent = education.institution;
  if (eduDate) eduDate.textContent = education.period;
  if (eduBadge) eduBadge.textContent = education.badge;

  const menOrg = document.querySelector("#edu-mentorship-container .info-card:last-child .mono-date");
  const menTitle = document.querySelector("#edu-mentorship-container .info-card:last-child .info-title");
  const menBody = document.querySelector("#edu-mentorship-container .info-body");
  if (menOrg) menOrg.textContent = mentorship.org;
  if (menTitle) menTitle.textContent = mentorship.title;
  if (menBody) menBody.innerHTML = mentorship.bodyHtml;

  const contactTitle = document.getElementById("contact-heading");
  const contactSub = document.querySelector(".contact-subtext");
  if (contactTitle) contactTitle.textContent = contact.heading;
  if (contactSub) contactSub.textContent = contact.subtext;
}

/* ==========================================================================
   THEME TOGGLE (persisted in localStorage, defaults to dark)
   ========================================================================== */
const THEME_KEY = "mishika-theme";

function getTheme() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    /* ignore storage errors in private mode */
  }
  const meta = document.getElementById("theme-color-meta");
  if (meta) meta.setAttribute("content", theme === "light" ? "#F8FAFC" : "#0A0D12");

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    const isLight = theme === "light";
    toggle.setAttribute("aria-pressed", String(isLight));
    toggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }
}

function toggleTheme() {
  const next = getTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(next === "light" ? "Switched to light mode" : "Switched to dark mode");
}

/* ==========================================================================
   TOAST & COPY EMAIL
   ========================================================================== */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  const msg = document.getElementById("toast-message");
  if (!toast || !msg) return;
  msg.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function copyEmail(triggerBtn) {
  const email = PORTFOLIO_DATA.contact.email;
  let copied = false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch (e) {
      copied = false;
    }
  }
  if (!copied) {
    const textarea = document.createElement("textarea");
    textarea.value = email;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      copied = document.execCommand("copy");
    } catch (e) {
      copied = false;
    }
    textarea.remove();
  }

  if (!copied) {
    showToast(`Email: ${email}`);
    return;
  }

  showToast(`Copied ${email}`);

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    const isTarget = !triggerBtn || btn === triggerBtn;
    if (!isTarget) return;
    const label = btn.querySelector(".copy-label");
    if (!btn.dataset.originalLabel && label) {
      btn.dataset.originalLabel = label.textContent;
    }
    btn.classList.add("is-copied");
    if (label) label.textContent = "Copied ✓";
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove("is-copied");
      if (label && btn.dataset.originalLabel) {
        label.textContent = btn.dataset.originalLabel;
      }
    }, 2200);
  });
}

/* ==========================================================================
   EXPERIENCE INTERACTIVE FILTERS
   ========================================================================== */
function initExperienceFilters() {
  const filterBar = document.getElementById("experience-filters");
  const list = document.getElementById("experience-list");
  if (!filterBar || !list) return;

  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-pill");
    if (!btn) return;
    const selected = btn.getAttribute("data-filter");

    filterBar.querySelectorAll(".filter-pill").forEach((pill) => {
      const active = pill === btn;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", String(active));
    });

    list.querySelectorAll(".exp-item").forEach((item) => {
      const matches = selected === "All" || item.getAttribute("data-category") === selected;
      item.hidden = !matches;
      item.classList.remove("is-entering");
      if (matches) {
        void item.offsetWidth;
        item.classList.add("is-entering");
      }
    });
  });
}

/* ==========================================================================
   COMMAND PALETTE (Cmd+K / Ctrl+K)
   ========================================================================== */
function initCommandPalette() {
  const backdrop = document.getElementById("command-palette");
  const input = document.getElementById("palette-input");
  const list = document.getElementById("palette-list");
  const openBtn = document.getElementById("cmd-open-btn");
  const closeBtn = document.getElementById("palette-close-btn");
  const kbd = document.getElementById("cmd-shortcut-kbd");
  if (!backdrop || !input || !list) return;

  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
  if (kbd) kbd.textContent = isMac ? "⌘K" : "Ctrl K";

  const commands = [
    { group: "Navigate", label: "Jump to Overview & Metrics", hint: "#top", icon: "hash", action: () => jumpTo("#top") },
    { group: "Navigate", label: "Jump to Case Studies", hint: "#case-studies", icon: "hash", action: () => jumpTo("#case-studies") },
    { group: "Navigate", label: "Jump to Experience", hint: "#experience", icon: "hash", action: () => jumpTo("#experience") },
    { group: "Navigate", label: "Jump to Technical Stack", hint: "#stack", icon: "hash", action: () => jumpTo("#stack") },
    { group: "Navigate", label: "Jump to Education & Mentorship", hint: "#education", icon: "hash", action: () => jumpTo("#education") },
    { group: "Navigate", label: "Jump to Contact", hint: "#contact", icon: "hash", action: () => jumpTo("#contact") },
    {
      group: "Actions",
      label: `Copy Email (${PORTFOLIO_DATA.contact.email})`,
      hint: "Clipboard",
      icon: "copy",
      action: () => copyEmail(null),
    },
    {
      group: "Actions",
      label: "Download Resume (PDF)",
      hint: "PDF",
      icon: "download",
      action: () => {
        const a = document.createElement("a");
        a.href = PORTFOLIO_DATA.contact.resumeUrl;
        a.download = PORTFOLIO_DATA.contact.resumeFilename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast("Downloading resume PDF");
      },
    },
    {
      group: "Actions",
      label: "Open LinkedIn Profile",
      hint: "External",
      icon: "external",
      action: () => window.open(PORTFOLIO_DATA.contact.linkedinUrl, "_blank", "noopener,noreferrer"),
    },
    {
      group: "Preferences",
      label: "Toggle Dark / Light Mode",
      hint: "Theme",
      icon: "theme",
      action: () => toggleTheme(),
    },
  ];

  let filtered = commands.slice();
  let activeIndex = 0;
  let lastFocused = null;

  function jumpTo(selector) {
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  function render() {
    const query = input.value.trim().toLowerCase();
    filtered = commands.filter(
      (cmd) =>
        !query ||
        cmd.label.toLowerCase().includes(query) ||
        cmd.group.toLowerCase().includes(query) ||
        cmd.hint.toLowerCase().includes(query)
    );
    if (activeIndex >= filtered.length) activeIndex = 0;

    if (filtered.length === 0) {
      list.innerHTML = `<li class="palette-empty" role="option" aria-selected="false">No matching commands for “${escapeHtml(input.value)}”</li>`;
      return;
    }

    let lastGroup = "";
    list.innerHTML = filtered
      .map((cmd, idx) => {
        const groupHeader =
          cmd.group !== lastGroup
            ? `<li class="palette-group-label" role="presentation">${escapeHtml(cmd.group)}</li>`
            : "";
        lastGroup = cmd.group;
        return `${groupHeader}
          <li role="presentation">
            <button type="button" class="palette-item${idx === activeIndex ? " is-selected" : ""}" role="option" aria-selected="${idx === activeIndex}" data-cmd-idx="${idx}">
              <span class="palette-item-left">${svgIcon(cmd.icon)}<span>${escapeHtml(cmd.label)}</span></span>
              <span class="palette-item-hint">${escapeHtml(cmd.hint)}</span>
            </button>
          </li>`;
      })
      .join("");
  }

  function updateSelection() {
    list.querySelectorAll(".palette-item").forEach((btn, idx) => {
      const selected = idx === activeIndex;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-selected", String(selected));
      if (selected) btn.scrollIntoView({ block: "nearest" });
    });
  }

  function openPalette() {
    lastFocused = document.activeElement;
    input.value = "";
    activeIndex = 0;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    render();
    requestAnimationFrame(() => input.focus());
  }

  function closePalette() {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function runCommand(idx) {
    const cmd = filtered[idx];
    if (!cmd) return;
    closePalette();
    cmd.action();
  }

  if (openBtn) openBtn.addEventListener("click", openPalette);
  if (closeBtn) closeBtn.addEventListener("click", closePalette);

  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closePalette();
  });

  input.addEventListener("input", () => {
    activeIndex = 0;
    render();
  });

  list.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-cmd-idx]");
    if (!btn) return;
    runCommand(Number(btn.getAttribute("data-cmd-idx")));
  });

  list.addEventListener("mousemove", (event) => {
    const btn = event.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const idx = Number(btn.getAttribute("data-cmd-idx"));
    if (idx !== activeIndex) {
      activeIndex = idx;
      updateSelection();
    }
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (backdrop.hidden) openPalette();
      else closePalette();
      return;
    }

    if (backdrop.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length) {
        activeIndex = (activeIndex + 1) % filtered.length;
        updateSelection();
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length) {
        activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
        updateSelection();
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      runCommand(activeIndex);
    }
  });
}

/* ==========================================================================
   MOBILE NAV & SCROLL SPY
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const menu = document.getElementById("mobile-nav");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    menu.hidden = !open;
  };

  toggle.addEventListener("click", () => setOpen(menu.hidden));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 820 && !menu.hidden) setOpen(false);
  });
}

function initScrollSpy() {
  const links = Array.from(document.querySelectorAll(".nav-link[data-nav]"));
  const sections = links
    .map((l) => document.getElementById(l.getAttribute("data-nav")))
    .filter(Boolean);
  if (!("IntersectionObserver" in window) || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const activeId = visible[0].target.id;
      links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("data-nav") === activeId));
    },
    { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   INIT
   ========================================================================== */
function init() {
  syncPortfolioData();
  applyTheme(getTheme());

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) themeToggle.addEventListener("click", toggleTheme);

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", () => copyEmail(btn));
  });

  initExperienceFilters();
  initCommandPalette();
  initMobileNav();
  initScrollSpy();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
