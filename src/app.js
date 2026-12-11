(() => {
  const STORAGE_KEY = "creator_innovia_workspace_v3";

  const NICHE_LABELS = {
    lifestyle: "Lifestyle & Aesthetic",
    tech: "Tech & AI",
    editorial: "Wellness & Cozy",
    cafe: "Food & Coffee"
  };

  const NICHE_QUOTES = {
    lifestyle: "“Make things that feel like you. The numbers will tell the rest of the story.”",
    tech: "“Build calm tools with sharp craft. Clarity always outlasts hype.”",
    editorial: "“Slow down the frame, soften the light, and let the story breathe.”",
    cafe: "“Good mornings start with warm light, honest notes, and steady focus.”"
  };

  const ROLE_LABELS = {
    creator: "Content Creator",
    member: "Team Member",
    collaborator: "Collaborator"
  };

  const ROLE_SCOPES = {
    creator: [
      "Money & Profit Diary",
      "Brand Collaborations",
      "Team & Content Studio"
    ],
    member: [
      "Content Studio & Cuts",
      "25:00 Focus Timer & Tasks",
      "Financial Ledger Hidden"
    ],
    collaborator: [
      "Shared Campaign Desk",
      "Brief Updates & Deliverables",
      "Creator Niche Matching"
    ]
  };

  const FREE_DOMAINS = [
    "gmail.com", "yahoo.com", "hotmail.com", "outlook.com",
    "icloud.com", "proton.me", "protonmail.com", "rediffmail.com", "aol.com"
  ];

  const COMMON_PASSWORDS = [
    "password", "password123", "12345678", "qwerty123", "admin123",
    "letmein123", "creator123", "welcome123"
  ];

  const DEFAULT_STATE = {
    session: null,
    stickyNote: "Make things that feel like you. The numbers will tell the rest of the story.",
    cameraView: "overview",
    collaborations: [
      {
        id: "c1",
        brand: "Glossier",
        platform: "Instagram",
        tagline: "A little everyday glow",
        status: "In progress",
        dueDate: "2026-12-16",
        fee: 28000,
        received: 18000,
        bg: "#F6E6E8",
        briefNotes: "Warm natural daylight reel highlighting Cloud Paint & balm dotcom."
      },
      {
        id: "c2",
        brand: "Blue Tokai",
        platform: "YouTube",
        tagline: "Slow mornings, good coffee",
        status: "In progress",
        dueDate: "2026-12-22",
        fee: 42000,
        received: 0,
        bg: "#E8F0E6",
        briefNotes: "Pour-over morning routine at home plus cafe location shoot."
      },
      {
        id: "c3",
        brand: "Notion",
        platform: "Instagram",
        tagline: "Make room for your ideas",
        status: "Completed",
        dueDate: "2026-12-06",
        fee: 18000,
        received: 18000,
        bg: "#EFEAF7",
        briefNotes: "Weekly creator planner carousel and template walkthrough."
      }
    ],
    expenses: [
      { id: "e1", desc: "Reel edit + colour grade", category: "Editing", collab: "Glossier", date: "2026-12-03", amount: 5500 },
      { id: "e2", desc: "Camera and lighting rental", category: "Equipment", collab: "Blue Tokai", date: "2026-12-04", amount: 8500 },
      { id: "e3", desc: "Cafe location shoot", category: "Travel", collab: "Blue Tokai", date: "2026-12-04", amount: 2200 },
      { id: "e4", desc: "Carousel design", category: "Designing", collab: "Notion", date: "2026-12-02", amount: 3000 }
    ],
    tasks: [
      { id: "t1", title: "Edit the golden-hour reel", collab: "Glossier", stage: "Editing", owner: "Palak", dueLabel: "13 Dec", done: false },
      { id: "t2", title: "Write the morning ritual script", collab: "Blue Tokai", stage: "Scripting", owner: "Riddhi", dueLabel: "15 Dec", done: false },
      { id: "t3", title: "Send first cut for review", collab: "Glossier", stage: "Review", owner: "Palak", dueLabel: "16 Dec", done: false },
      { id: "t4", title: "Publish workspace carousel", collab: "Notion", stage: "Publishing", owner: "Riddhi", dueLabel: "06 Dec", done: true }
    ],
    timeLogs: [
      { id: "tl1", activity: "Editing", collab: "Glossier", member: "Palak", date: "2026-12-09", hours: 8.0 },
      { id: "tl2", activity: "Scripting & Storyboard", collab: "Blue Tokai", member: "Riddhi", date: "2026-12-10", hours: 4.5 }
    ],
    brandMatches: [
      {
        id: "bm1",
        brand: "Sol de Janeiro",
        fitScore: "94% niche fit",
        niches: ["lifestyle", "editorial"],
        summary: "Matches warm golden-hour reels and high-save skincare and bodycare storytelling.",
        offeredFee: "INR 36,000",
        invited: false
      },
      {
        id: "bm2",
        brand: "Third Wave Coffee",
        fitScore: "91% niche fit",
        niches: ["cafe", "lifestyle"],
        summary: "Strong alignment with slow-morning vlogs, desk setups, and weekend cafe notes.",
        offeredFee: "INR 30,000",
        invited: false
      },
      {
        id: "bm3",
        brand: "Arc Browser",
        fitScore: "89% niche fit",
        niches: ["tech", "editorial"],
        summary: "Ideal for calm productivity workflows, study systems, and clean visual demos.",
        offeredFee: "INR 40,000",
        invited: false
      }
    ],
    briefLogs: [
      {
        timestamp: "10 Dec · 04:15 PM",
        author: "Glossier Partnerships",
        summary: "Confirmed natural daylight pacing and requested 15s vertical cut for story preview."
      }
    ]
  };

  let state = loadState();
  let authMode = "signin";
  let timerInterval = null;
  let timerSeconds = 25 * 60;
  let timerRunning = false;

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      return Object.assign(cloneDefault(), JSON.parse(raw));
    } catch (e) {
      return cloneDefault();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function formatINR(num) {
    const val = Math.round(Number(num) || 0);
    return "₹" + val.toLocaleString("en-IN");
  }

  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function spawnSoftPetals(count = 12) {
    const layer = document.getElementById("petal-layer");
    if (!layer) return;
    const palette = ["#F4C7D0", "#D9EAD3", "#DFD4F2", "#F7E5B7"];
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = Math.random() * 100 + "vw";
      petal.style.backgroundColor = palette[i % palette.length];
      petal.style.setProperty("--drift-x", (Math.random() * 80 - 40).toFixed(0) + "px");
      petal.style.setProperty("--fall-duration", (1400 + Math.random() * 900).toFixed(0) + "ms");
      layer.appendChild(petal);
      setTimeout(() => petal.remove(), 2500);
    }
  }

  function applyNicheTheme(nicheKey) {
    const valid = Object.keys(NICHE_LABELS).includes(nicheKey) ? nicheKey : "lifestyle";
    document.body.className = "niche-" + valid;
    const hiddenNiche = document.getElementById("auth-niche");
    if (hiddenNiche) hiddenNiche.value = valid;

    document.querySelectorAll(".niche-pill").forEach((pill) => {
      const isSelected = pill.dataset.niche === valid;
      pill.classList.toggle("active", isSelected);
      pill.setAttribute("aria-pressed", String(isSelected));
    });

    const stickyNiche = document.getElementById("sticky-niche-name");
    if (stickyNiche) stickyNiche.textContent = NICHE_LABELS[valid];
    const stickyQuote = document.getElementById("sticky-quote-text");
    if (stickyQuote) stickyQuote.textContent = NICHE_QUOTES[valid];
    const footerLabel = document.getElementById("footer-niche-label");
    if (footerLabel) footerLabel.textContent = "Theme: " + NICHE_LABELS[valid];
  }

  function evaluatePasswordStrength(pw, email = "") {
    if (!pw) return { score: 0, text: "Enter password", color: "#D4CFC4" };
    const localPart = (email.split("@")[0] || "").toLowerCase();
    const lower = pw.toLowerCase();

    if (COMMON_PASSWORDS.includes(lower)) {
      return { score: 15, text: "Too common", color: "#B83B4A" };
    }
    if (localPart.length >= 3 && lower.includes(localPart)) {
      return { score: 25, text: "Avoid email name", color: "#B83B4A" };
    }

    let score = 0;
    if (pw.length >= 8) score += 30;
    if (pw.length >= 12) score += 15;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 20;
    if (/\d/.test(pw)) score += 20;
    if (/[^A-Za-z0-9]/.test(pw)) score += 15;

    if (score < 50) return { score, text: "Weak", color: "#C45B45" };
    if (score < 80) return { score, text: "Fair", color: "#C89B2B" };
    return { score: 100, text: "Strong", color: "#4E8A5E" };
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (err) err.textContent = message || "";
    if (input) {
      if (message) input.classList.add("invalid");
      else input.classList.remove("invalid");
    }
    return !message;
  }

  function selectRole(role) {
    const validRole = ROLE_LABELS[role] ? role : "creator";
    document.getElementById("auth-role").value = validRole;

    document.querySelectorAll(".role-select-card").forEach((card) => {
      const active = card.dataset.role === validRole;
      card.classList.toggle("active", active);
      card.setAttribute("aria-pressed", String(active));
    });

    const proofLabel = document.getElementById("dynamic-role-label");
    const proofInput = document.getElementById("auth-role-proof");
    const emailLabel = document.getElementById("email-field-label");
    const emailMeta = document.getElementById("email-field-meta");
    const emailInput = document.getElementById("auth-email");

    if (validRole === "creator") {
      proofLabel.textContent = "Primary Creator Handle / Channel *";
      proofInput.placeholder = "@riddhi.journal";
      emailLabel.textContent = "Creator Email Address *";
      emailMeta.textContent = "Personal or studio email";
      emailInput.placeholder = "riddhi@creativestudio.in";
    } else if (validRole === "member") {
      proofLabel.textContent = "Squad Invite Code *";
      proofInput.placeholder = "INNOVIA-TEAM-26";
      emailLabel.textContent = "Team Member Email *";
      emailMeta.textContent = "Workspace squad email";
      emailInput.placeholder = "palak@creativestudio.in";
    } else {
      proofLabel.textContent = "Brand Website URL *";
      proofInput.placeholder = "https://glossier.com";
      emailLabel.textContent = "Official Brand Email *";
      emailMeta.textContent = "Company domain required";
      emailInput.placeholder = "partners@glossier.com";
    }

    document.getElementById("scope-role-name").textContent = ROLE_LABELS[validRole];
    const badgesRow = document.getElementById("scope-badges-row");
    badgesRow.innerHTML = (ROLE_SCOPES[validRole] || [])
      .map((item) => `<span class="scope-pill">${item}</span>`)
      .join("");

    setFieldError("auth-role-proof", "err-role-proof", "");
    setFieldError("auth-email", "err-email", "");
  }

  function applyDemoPreset(key) {
    const presets = {
      creator: {
        role: "creator",
        niche: "lifestyle",
        name: "Riddhi Naskari",
        proof: "@riddhi.journal",
        email: "riddhi@creativestudio.in",
        pw: "StudioFlow#2026"
      },
      member: {
        role: "member",
        niche: "editorial",
        name: "Palak",
        proof: "INNOVIA-TEAM-26",
        email: "palak@creativestudio.in",
        pw: "CutReview#2026"
      },
      collaborator: {
        role: "collaborator",
        niche: "lifestyle",
        name: "Glossier Partnerships",
        proof: "https://glossier.com",
        email: "partners@glossier.com",
        pw: "GlowBrief#2026"
      }
    };

    const p = presets[key];
    if (!p) return;

    document.querySelectorAll(".profile-preset-card").forEach((c) => {
      c.classList.toggle("selected", c.dataset.demo === key);
    });

    selectRole(p.role);
    applyNicheTheme(p.niche);

    document.getElementById("auth-name").value = p.name;
    document.getElementById("auth-role-proof").value = p.proof;
    document.getElementById("auth-email").value = p.email;
    document.getElementById("auth-password").value = p.pw;
    const confEl = document.getElementById("auth-password-confirm");
    if (confEl) confEl.value = p.pw;

    const st = evaluatePasswordStrength(p.pw, p.email);
    document.getElementById("pw-bar-fill").style.width = st.score + "%";
    document.getElementById("pw-bar-fill").style.backgroundColor = st.color;
    document.getElementById("pw-strength-label").textContent = st.text;

    ["err-name", "err-role-proof", "err-email", "err-password", "err-password-confirm"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    });

    showToast("Filled verified profile for " + p.name + " (" + ROLE_LABELS[p.role] + ").");
  }

  function validateAuthForm() {
    const role = document.getElementById("auth-role").value;
    const nameVal = document.getElementById("auth-name").value.trim();
    const proofVal = document.getElementById("auth-role-proof").value.trim();
    const emailVal = document.getElementById("auth-email").value.trim();
    const pwVal = document.getElementById("auth-password").value;
    const confirmVal = document.getElementById("auth-password-confirm").value;

    let valid = true;

    if (nameVal.length < 2) {
      valid = setFieldError("auth-name", "err-name", "Enter your name or brand name (min 2 chars).") && valid;
    } else {
      setFieldError("auth-name", "err-name", "");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(emailVal)) {
      valid = setFieldError("auth-email", "err-email", "Enter a valid email address (e.g., name@domain.com).") && valid;
    } else {
      const domain = emailVal.split("@")[1].toLowerCase();
      if (role === "collaborator" && FREE_DOMAINS.includes(domain)) {
        valid = setFieldError(
          "auth-email",
          "err-email",
          "Brand Collaborators must use an official company email, not @" + domain + "."
        ) && valid;
      } else {
        setFieldError("auth-email", "err-email", "");
      }
    }

    if (role === "creator") {
      const handleOk = /^@[A-Za-z0-9._]{3,30}$/.test(proofVal);
      let urlOk = false;
      try {
        const u = new URL(proofVal);
        urlOk = u.protocol === "https:" || u.protocol === "http:";
      } catch (e) {
        urlOk = false;
      }
      if (!handleOk && !urlOk) {
        valid = setFieldError(
          "auth-role-proof",
          "err-role-proof",
          "Enter a @handle (e.g., @riddhi.journal) or https:// URL."
        ) && valid;
      } else {
        setFieldError("auth-role-proof", "err-role-proof", "");
      }
    } else if (role === "member") {
      const codeOk = /^[A-Z0-9-]{6,24}$/i.test(proofVal) && proofVal.toUpperCase().includes("INNOVIA");
      if (!codeOk) {
        valid = setFieldError(
          "auth-role-proof",
          "err-role-proof",
          "Enter a valid squad code containing INNOVIA (e.g., INNOVIA-TEAM-26)."
        ) && valid;
      } else {
        setFieldError("auth-role-proof", "err-role-proof", "");
      }
    } else if (role === "collaborator") {
      let siteOk = false;
      let parsedHost = "";
      try {
        const u = new URL(proofVal);
        siteOk = (u.protocol === "https:" || u.protocol === "http:") && u.hostname.includes(".");
        parsedHost = u.hostname.replace(/^www\./, "").toLowerCase();
      } catch (e) {
        siteOk = false;
      }
      const emailDomain = (emailVal.split("@")[1] || "").toLowerCase();
      if (!siteOk) {
        valid = setFieldError(
          "auth-role-proof",
          "err-role-proof",
          "Enter a brand website URL starting with https:// (e.g., https://glossier.com)."
        ) && valid;
      } else if (emailDomain && parsedHost && !emailDomain.includes(parsedHost.split(".")[0])) {
        valid = setFieldError(
          "auth-role-proof",
          "err-role-proof",
          "Website (" + parsedHost + ") must match work email (" + emailDomain + ")."
        ) && valid;
      } else {
        setFieldError("auth-role-proof", "err-role-proof", "");
      }
    }

    const strength = evaluatePasswordStrength(pwVal, emailVal);
    if (pwVal.length < 8) {
      valid = setFieldError("auth-password", "err-password", "Password must be at least 8 characters long.") && valid;
    } else if (strength.score < 50) {
      valid = setFieldError("auth-password", "err-password", "Add mixed-case letters, a number, or a symbol.") && valid;
    } else {
      setFieldError("auth-password", "err-password", "");
    }

    if (authMode === "signup") {
      if (confirmVal !== pwVal) {
        valid = setFieldError("auth-password-confirm", "err-password-confirm", "Passwords do not match.") && valid;
      } else {
        setFieldError("auth-password-confirm", "err-password-confirm", "");
      }
    }

    return valid;
  }

  function enterWorkspace(session) {
    state.session = session;
    saveState();
    applyNicheTheme(session.niche);

    document.getElementById("auth-screen").style.display = "none";
    document.getElementById("app-shell").style.display = "flex";

    const initial = (session.name || "R").trim().charAt(0).toUpperCase();
    document.getElementById("sidebar-avatar").textContent = initial;
    document.getElementById("topbar-avatar-sm").textContent = initial;
    document.getElementById("sidebar-username").textContent = session.name;
    document.getElementById("sidebar-role-badge").textContent = ROLE_LABELS[session.role];
    document.getElementById("locked-role-tag").textContent = "Role: " + ROLE_LABELS[session.role];

    buildSidebarNav(session.role);
    renderWorkspace();
    spawnSoftPetals(10);
  }

  function buildSidebarNav(role) {
    const nav = document.getElementById("sidebar-nav");
    nav.innerHTML = "";

    const itemsByRole = {
      creator: [
        { id: "sec-journal", label: "My journal", icon: "book" },
        { id: "sec-collaborations", label: "Collaborations", icon: "spark" },
        { id: "sec-studio", label: "Content studio", icon: "film" },
        { id: "sec-money", label: "Money diary", icon: "wallet" },
        { id: "sec-team", label: "Team & time", icon: "clock" },
        { id: "sec-insights", label: "Insights", icon: "chart" }
      ],
      member: [
        { id: "sec-member-journal", label: "My journal", icon: "book" },
        { id: "sec-member-collabs", label: "Collaborations", icon: "spark" },
        { id: "sec-member-studio", label: "Content studio", icon: "film" },
        { id: "sec-member-team", label: "Team & time", icon: "clock" },
        { id: "sec-member-insights", label: "Insights", icon: "chart" }
      ],
      collaborator: [
        { id: "sec-brand-journal", label: "My journal", icon: "book" },
        { id: "sec-brand-collabs", label: "Collaborations", icon: "spark" },
        { id: "sec-brand-brief", label: "Campaign brief", icon: "edit" },
        { id: "sec-brand-match", label: "Brand matching", icon: "layers" }
      ]
    };

    const list = itemsByRole[role] || itemsByRole.creator;
    list.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item" + (idx === 0 ? " active" : "");
      btn.dataset.target = item.id;
      btn.dataset.label = item.label;
      btn.innerHTML = `${renderNavIcon(item.icon)}<span>${item.label}</span>`;
      btn.addEventListener("click", () => {
        nav.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("topbar-breadcrumb").textContent = "My workspace › " + item.label;

        const targetEl = document.getElementById(item.id);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          targetEl.classList.remove("section-highlight");
          void targetEl.offsetWidth;
          targetEl.classList.add("section-highlight");
          setTimeout(() => targetEl.classList.remove("section-highlight"), 1200);
        }

        document.getElementById("sidebar").classList.remove("open");
        document.getElementById("sidebar-backdrop").classList.remove("open");
      });
      nav.appendChild(btn);
    });
  }

  function renderNavIcon(type) {
    const svgs = {
      book: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
      spark: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>`,
      film: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 12h20"/></svg>`,
      wallet: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 14h2"/></svg>`,
      clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
      chart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20V10M10 20V4M16 20v-7M22 20V8"/></svg>`,
      edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
      layers: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
    };
    return svgs[type] || svgs.book;
  }

  function computeFinancials() {
    const earnedOnPaper = state.collaborations.reduce((sum, c) => sum + Number(c.fee || 0), 0);
    const actuallyReceived = state.collaborations.reduce((sum, c) => sum + Number(c.received || 0), 0);
    const stillOnWay = Math.max(0, earnedOnPaper - actuallyReceived);
    const totalExpenses = state.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const netProfit = earnedOnPaper - totalExpenses;
    const totalHours = state.timeLogs.reduce((sum, t) => sum + Number(t.hours || 0), 0) || 12.5;
    const profitPerHour = Math.round(netProfit / totalHours);
    const marginPct = earnedOnPaper > 0 ? ((netProfit / earnedOnPaper) * 100).toFixed(1) : "0.0";
    return {
      earnedOnPaper,
      actuallyReceived,
      stillOnWay,
      totalExpenses,
      netProfit,
      profitPerHour,
      marginPct,
      totalHours
    };
  }

  function renderStudioScene(viewMode) {
    const map = {
      overview: {
        title: "Full Studio Desk",
        sub: "Camera, mic, and pastel mood board aligned for today's shoot.",
        icon: `<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>`
      },
      mic: {
        title: "Voiceover & Script Mic",
        sub: "Warm room tone ready for voiceover narration.",
        icon: `<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>`
      },
      camera: {
        title: "Golden-Hour Lens",
        sub: "50mm prime set to f/2.0 for soft editorial depth.",
        icon: `<path d="M4 7h4l2-3h4l2 3h4v12H4z"/><circle cx="12" cy="13" r="3.5"/>`
      }
    };
    const item = map[viewMode] || map.overview;
    return `
      <div class="studio-scene-box" id="studio-scene-box">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#E4D8FA" stroke-width="1.5">
          ${item.icon}
        </svg>
        <div class="studio-scene-caption"><strong>${item.title}</strong> &middot; ${item.sub}</div>
      </div>
    `;
  }

  function renderCollaborationsHTML(list, showFee = true, interactive = false) {
    return list.map((c) => `
      <article class="collab-card">
        <div class="collab-thumb" style="background:${c.bg};">
          <span>${c.brand}</span>
        </div>
        <div class="collab-body">
          <div class="collab-title-row">
            <span class="collab-brand">${c.brand}</span>
            <span class="status-badge ${c.status === "Completed" ? "done" : ""}">${c.status}</span>
          </div>
          <p class="collab-desc">${c.tagline}</p>
          <div class="collab-meta-row">
            <span>Due ${c.dueDate}</span>
            ${showFee ? `<span class="collab-fee">${formatINR(c.fee)}</span>` : `<span>${c.platform}</span>`}
          </div>
          ${interactive ? `
            <div class="collab-actions-row">
              <button type="button" class="mini-pill-btn toggle-collab-status-btn" data-id="${c.id}">
                ${c.status === "Completed" ? "Reopen" : "Mark complete"}
              </button>
              ${Number(c.received || 0) < Number(c.fee || 0)
                ? `<button type="button" class="mini-pill-btn mark-paid-btn" data-id="${c.id}">Record payout</button>`
                : `<span style="font-size:11px;color:#2E7D4A;font-weight:600;">Paid in full</span>`}
            </div>
          ` : ""}
        </div>
      </article>
    `).join("");
  }

  function renderStickyAndCalendarHTML() {
    const days = ["M", "T", "W", "T", "F", "S", "S"];
    const deadlinedays = [6, 16, 22];
    const calCells = [];
    for (let i = 0; i < 1; i++) calCells.push(`<span class="cal-day"></span>`);
    for (let d = 1; d <= 31; d++) {
      const isDead = deadlinedays.includes(d);
      calCells.push(`<span class="cal-day ${isDead ? "deadline" : ""}">${d}</span>`);
    }

    return `
      <aside class="side-widgets">
        <div class="sticky-note-card">
          <div class="sticky-tape" aria-hidden="true"></div>
          <div class="sticky-kicker">Note to self</div>
          <textarea id="sticky-note-input" class="sticky-textarea" aria-label="Note to self">${state.stickyNote}</textarea>
          <div class="sticky-footer-note">
            <span>a gentle reminder</span>
            <span id="sticky-saved-indicator">Saved</span>
          </div>
        </div>

        <div class="mini-calendar-card">
          <div class="cal-header">
            <span>December 2026</span>
            <span style="font-size:11px;font-weight:500;color:var(--text-faint);">Campaigns</span>
          </div>
          <div class="cal-grid">
            ${days.map((d) => `<span class="cal-dow">${d}</span>`).join("")}
            ${calCells.join("")}
          </div>
        </div>
      </aside>
    `;
  }

  function renderCreatorView() {
    const fin = computeFinancials();
    const firstName = (state.session.name || "Riddhi").split(" ")[0];

    const categoryTotals = state.expenses.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + Number(item.amount || 0);
      return acc;
    }, {});

    const collabOptions = state.collaborations
      .map((c) => `<option value="${c.brand}">${c.brand}</option>`)
      .join("");

    return `
      <div id="sec-journal" class="section-anchor">
        <div class="page-hero-row">
          <div>
            <div class="page-kicker">A NEW PAGE, A LITTLE POSSIBILITY</div>
            <h1 class="page-serif-title">
              Hello, ${firstName}
              <span class="italic-accent">let&apos;s make something lovely.</span>
            </h1>
            <p class="page-subcopy">Your ideas, your people, your progress. All in one little journal.</p>
          </div>
          <button type="button" id="open-collab-modal-btn" class="primary-btn">+ New collaboration</button>
        </div>

        <div class="studio-banner">
          <div>
            <div class="studio-banner-kicker">YOUR SPACE TO CREATE</div>
            <h2>Big ideas.<br/><span class="dim-line">Another dimension.</span></h2>
            <p>Your own little studio. A whole world of possibilities.</p>
          </div>
          ${renderStudioScene(state.cameraView)}
          <div class="studio-controls-bar">
            <div class="camera-pills" role="group" aria-label="Studio camera angles">
              <button type="button" class="camera-pill ${state.cameraView === "overview" ? "active" : ""}" data-cam="overview">Overview</button>
              <button type="button" class="camera-pill ${state.cameraView === "mic" ? "active" : ""}" data-cam="mic">Microphone</button>
              <button type="button" class="camera-pill ${state.cameraView === "camera" ? "active" : ""}" data-cam="camera">Camera</button>
            </div>
            <span class="drag-hint">Switch angles to inspect studio setup</span>
          </div>
        </div>

        <div class="metrics-grid-4">
          <div class="pastel-stat-card c1">
            <div class="stat-top-label">Total revenue</div>
            <div class="stat-big-num" id="stat-revenue">${formatINR(fin.earnedOnPaper)}</div>
            <div class="stat-sub-note">from your collaborations</div>
          </div>
          <div class="pastel-stat-card c2">
            <div class="stat-top-label">Production expenses</div>
            <div class="stat-big-num" id="stat-expenses">${formatINR(fin.totalExpenses)}</div>
            <div class="stat-sub-note">every little cost, counted</div>
          </div>
          <div class="pastel-stat-card c3">
            <div class="stat-top-label">Net profit</div>
            <div class="stat-big-num" id="stat-profit">${formatINR(fin.netProfit)}</div>
            <div class="stat-sub-note">${fin.marginPct}% profit margin</div>
          </div>
          <div class="pastel-stat-card c4">
            <div class="stat-top-label">Profit per hour</div>
            <div class="stat-big-num" id="stat-pph">${formatINR(fin.profitPerHour)}</div>
            <div class="stat-sub-note">${fin.totalHours.toFixed(1)} hours of creative work</div>
          </div>
        </div>
      </div>

      <div class="split-layout">
        <div>
          <section id="sec-collaborations" class="section-block section-anchor">
            <div class="section-head-row">
              <h2 class="section-serif-heading">
                On the collaboration desk
                <span class="count-pill">${state.collaborations.length}</span>
              </h2>
              <button type="button" class="link-action" data-jump="sec-money">View ledger &rarr;</button>
            </div>
            <div class="collab-grid">
              ${renderCollaborationsHTML(state.collaborations, true, true)}
            </div>
          </section>

          <section id="sec-studio" class="section-block section-anchor">
            <div class="section-head-row">
              <h2 class="section-serif-heading">
                A little focus for today
                <span class="italic-note">one thing at a time</span>
              </h2>
              <button type="button" id="open-task-modal-btn" class="secondary-btn">+ Add task</button>
            </div>
            <div class="checklist-card">
              ${state.tasks.map((t) => `
                <div class="task-row">
                  <div class="task-left">
                    <input type="checkbox" class="task-check creator-task-check" data-id="${t.id}" ${t.done ? "checked" : ""} />
                    <div>
                      <div class="task-title ${t.done ? "completed" : ""}">${t.title}</div>
                      <div class="task-sub">${t.collab} &middot; ${t.stage}</div>
                    </div>
                  </div>
                  <div class="task-right">
                    <span>${t.owner}</span>
                    <span>${t.dueLabel}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </section>

          <section id="sec-money" class="section-block section-anchor">
            <div class="page-hero-row" style="margin-bottom:12px;">
              <div>
                <div class="page-kicker">YOUR CREATIVE BUSINESS, BEAUTIFULLY CONNECTED</div>
                <h2 class="page-serif-title" style="font-size:26px;">Money diary</h2>
                <p class="page-subcopy">Every little expense, every well-earned win.</p>
              </div>
              <button type="button" id="open-expense-modal-btn" class="primary-btn">+ Log expense</button>
            </div>

            <div class="ledger-banner">
              <div>
                <div class="ledger-metric-label">Earned on paper</div>
                <div class="ledger-metric-val">${formatINR(fin.earnedOnPaper)}</div>
              </div>
              <div>
                <div class="ledger-metric-label">Actually received</div>
                <div class="ledger-metric-val">${formatINR(fin.actuallyReceived)}</div>
              </div>
              <div>
                <div class="ledger-metric-label">Still on its way</div>
                <div class="ledger-metric-val">${formatINR(fin.stillOnWay)}</div>
              </div>
              <div>
                <div class="ledger-metric-label">Net profit</div>
                <div class="ledger-metric-val">${formatINR(fin.netProfit)}</div>
              </div>
            </div>

            <div class="toolbar-row">
              <input type="search" id="expense-search" class="search-input" placeholder="Find an expense or campaign..." />
              <select id="expense-collab-filter" class="filter-select">
                <option value="ALL">All collaborations</option>
                ${collabOptions}
              </select>
              <select id="expense-cat-filter" class="filter-select">
                <option value="ALL">All categories</option>
                <option value="Editing">Editing</option>
                <option value="Equipment">Equipment</option>
                <option value="Travel">Travel</option>
                <option value="Designing">Designing</option>
              </select>
              <button type="button" id="export-expenses-btn" class="secondary-btn">Export report</button>
            </div>

            <div class="category-pills-row">
              ${["Editing", "Equipment", "Travel", "Designing"].map((cat) => `
                <span class="cat-pill">${cat}: ${formatINR(categoryTotals[cat] || 0)}</span>
              `).join("")}
            </div>

            <div class="data-table-wrap">
              <table class="clean-table">
                <thead>
                  <tr>
                    <th>Little details</th>
                    <th>Category</th>
                    <th>Collaboration</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody id="expense-table-body"></tbody>
              </table>
            </div>
          </section>

          <section id="sec-team" class="section-block section-anchor">
            <h2 class="section-serif-heading" style="margin-bottom:12px;">Team &amp; time logged</h2>
            <div class="data-table-wrap">
              <table class="clean-table">
                <thead>
                  <tr>
                    <th>Activity</th>
                    <th>Collaboration</th>
                    <th>Team member</th>
                    <th>Date</th>
                    <th>Hours</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.timeLogs.map((tl) => `
                    <tr>
                      <td>${tl.activity}</td>
                      <td>${tl.collab}</td>
                      <td>${tl.member}</td>
                      <td>${tl.date}</td>
                      <td>${Number(tl.hours).toFixed(2)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </section>

          <section id="sec-insights" class="section-block section-anchor">
            <h2 class="section-serif-heading" style="margin-bottom:12px;">Insights &amp; brand matches</h2>
            <div class="match-grid">
              ${state.brandMatches.map((m) => `
                <div class="match-card">
                  <span class="match-score-badge">${m.fitScore}</span>
                  <div style="font-weight:700;font-size:15px;">${m.brand}</div>
                  <p style="margin:0;font-size:12.5px;color:var(--text-muted);">${m.summary}</p>
                  <div style="margin-top:auto;font-size:12.5px;font-weight:700;">Est. ${m.offeredFee}</div>
                </div>
              `).join("")}
            </div>
          </section>
        </div>

        ${renderStickyAndCalendarHTML()}
      </div>
    `;
  }

  function renderMemberView() {
    const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    const secs = String(timerSeconds % 60).padStart(2, "0");
    const collabOptions = state.collaborations
      .map((c) => `<option value="${c.brand}">${c.brand}</option>`)
      .join("");

    return `
      <div id="sec-member-journal" class="section-anchor">
        <div class="page-hero-row">
          <div>
            <div class="page-kicker">YOUR CREATIVE BUSINESS, BEAUTIFULLY CONNECTED</div>
            <h1 class="page-serif-title">Team &amp; time</h1>
            <p class="page-subcopy">Good things happen when we make them together. Financial ledgers remain scoped to the creator.</p>
          </div>
          <button type="button" id="open-task-modal-btn" class="primary-btn">+ Add studio task</button>
        </div>
      </div>

      <div id="sec-member-collabs" class="section-block section-anchor">
        <h2 class="section-serif-heading" style="margin-bottom:12px;">Active production briefs</h2>
        <div class="collab-grid">
          ${renderCollaborationsHTML(state.collaborations, false, false)}
        </div>
      </div>

      <div id="sec-member-studio" class="section-block section-anchor">
        <div class="focus-timer-card">
          <div>
            <div style="font-weight:700;font-size:14px;">Make a little room for focus.</div>
            <div style="font-size:12px;color:var(--text-muted);">Focus blocks log directly into your time sheet when completed.</div>
          </div>
          <div class="timer-controls">
            <select id="focus-collab-select" class="filter-select">
              ${collabOptions}
            </select>
            <span id="focus-timer-display" class="timer-readout">${mins}:${secs}</span>
            <button type="button" id="focus-start-btn" class="primary-btn">${timerRunning ? "Pause" : "Start focus"}</button>
            <button type="button" id="focus-log-btn" class="secondary-btn">Log 25m now</button>
          </div>
        </div>
      </div>

      <div id="sec-member-team" class="section-block section-anchor">
        <h2 class="section-serif-heading" style="margin-bottom:12px;">Your creative checklist</h2>
        <div class="checklist-card" style="margin-bottom:18px;">
          ${state.tasks.map((t) => `
            <div class="task-row">
              <div class="task-left">
                <input type="checkbox" class="task-check creator-task-check" data-id="${t.id}" ${t.done ? "checked" : ""} />
                <div>
                  <div class="task-title ${t.done ? "completed" : ""}">${t.title}</div>
                  <div class="task-sub">${t.collab} &middot; ${t.stage}</div>
                </div>
              </div>
              <div class="task-right">
                <span>${t.owner}</span>
                <span>${t.dueLabel}</span>
              </div>
            </div>
          `).join("")}
        </div>

        <h2 class="section-serif-heading" style="margin-bottom:12px;">Time well spent</h2>
        <div class="data-table-wrap">
          <table class="clean-table">
            <thead>
              <tr>
                <th>Activity</th>
                <th>Collaboration</th>
                <th>Team member</th>
                <th>Date</th>
                <th>Hours</th>
              </tr>
            </thead>
            <tbody id="member-timelog-body">
              ${state.timeLogs.map((tl) => `
                <tr>
                  <td>${tl.activity}</td>
                  <td>${tl.collab}</td>
                  <td>${tl.member}</td>
                  <td>${tl.date}</td>
                  <td>${Number(tl.hours).toFixed(2)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div id="sec-member-insights" class="section-block section-anchor">
        <h2 class="section-serif-heading" style="margin-bottom:10px;">Production summary</h2>
        <p style="font-size:13px;color:var(--text-muted);">
          ${state.tasks.filter((t) => t.done).length} of ${state.tasks.length} checklist items completed &middot;
          ${state.timeLogs.reduce((a, b) => a + Number(b.hours || 0), 0).toFixed(1)} total hours logged.
        </p>
      </div>
    `;
  }

  function renderCollaboratorView() {
    const activeCollab = state.collaborations[0];
    const firstName = (state.session.name || "Glossier").split(" ")[0];

    return `
      <div id="sec-brand-journal" class="section-anchor">
        <div class="page-hero-row">
          <div>
            <div class="page-kicker">A NEW PAGE, A LITTLE POSSIBILITY</div>
            <h1 class="page-serif-title">
              Hello, ${firstName}
              <span class="italic-accent">let&apos;s make something lovely.</span>
            </h1>
            <p class="page-subcopy">Your brand, in good hands. Review deliverables, send brief updates, and explore creator matches.</p>
          </div>
        </div>
      </div>

      <div id="sec-brand-collabs" class="section-block section-anchor">
        <h2 class="section-serif-heading" style="margin-bottom:12px;">Shared campaign desk</h2>
        <div class="collab-grid">
          ${renderCollaborationsHTML(state.collaborations.slice(0, 1), true, false)}
        </div>
      </div>

      <section id="sec-brand-brief" class="brief-update-panel section-anchor">
        <div class="page-kicker">LIVE PARTNERSHIP BRIEF</div>
        <h2 class="section-serif-heading" style="margin-bottom:12px;">Send campaign brief update</h2>
        <form id="brief-update-form" class="modal-form" novalidate>
          <div class="form-row">
            <div class="field-group">
              <label for="brief-tagline-input">Campaign Angle / Hook</label>
              <input type="text" id="brief-tagline-input" value="${activeCollab.tagline}" required />
              <span class="field-error" id="err-brief-tagline"></span>
            </div>
            <div class="field-group">
              <label for="brief-due-input">Target Delivery Date</label>
              <input type="date" id="brief-due-input" value="${activeCollab.dueDate}" required />
              <span class="field-error" id="err-brief-due"></span>
            </div>
          </div>
          <div class="field-group">
            <label for="brief-notes-input">Creative Direction &amp; Revision Note</label>
            <textarea id="brief-notes-input" rows="2" required>${activeCollab.briefNotes}</textarea>
            <span class="field-error" id="err-brief-notes"></span>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="primary-btn">Send brief update to creator &rarr;</button>
          </div>
        </form>

        <div class="brief-log-list" id="brief-log-list">
          ${state.briefLogs.map((b) => `
            <div><strong>${b.author}</strong> (${b.timestamp}): ${b.summary}</div>
          `).join("")}
        </div>
      </section>

      <section id="sec-brand-match" class="section-block section-anchor">
        <h2 class="section-serif-heading" style="margin-bottom:12px;">Brand &amp; creator matching</h2>
        <div class="match-grid">
          ${state.brandMatches.map((m) => `
            <div class="match-card">
              <span class="match-score-badge">${m.fitScore}</span>
              <div style="font-weight:700;font-size:15px;">Riddhi Naskari &middot; ${m.brand}</div>
              <p style="margin:0;font-size:12.5px;color:var(--text-muted);">${m.summary}</p>
              <button type="button" class="secondary-btn match-invite-btn" data-id="${m.id}" data-brand="${m.brand}" ${m.invited ? "disabled" : ""}>
                ${m.invited ? "Match invite sent" : "Send match invite"}
              </button>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderExpenseTableRows() {
    const tbody = document.getElementById("expense-table-body");
    if (!tbody) return;

    const query = (document.getElementById("expense-search")?.value || "").trim().toLowerCase();
    const collabFilter = document.getElementById("expense-collab-filter")?.value || "ALL";
    const catFilter = document.getElementById("expense-cat-filter")?.value || "ALL";

    const filtered = state.expenses.filter((e) => {
      const matchesQuery = !query ||
        e.desc.toLowerCase().includes(query) ||
        e.collab.toLowerCase().includes(query) ||
        e.category.toLowerCase().includes(query);
      const matchesCollab = collabFilter === "ALL" || e.collab === collabFilter;
      const matchesCat = catFilter === "ALL" || e.category === catFilter;
      return matchesQuery && matchesCollab && matchesCat;
    });

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-faint);padding:20px;">No expenses match this filter yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((e) => `
      <tr>
        <td style="font-weight:600;">${e.desc}</td>
        <td><span class="cat-tag">${e.category}</span></td>
        <td>${e.collab}</td>
        <td style="color:var(--text-muted);">${e.date}</td>
        <td style="font-weight:700;">${formatINR(e.amount)}</td>
        <td style="text-align:right;">
          <button type="button" class="icon-btn delete-expense-btn" data-id="${e.id}" title="Delete expense" aria-label="Delete expense">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
            </svg>
          </button>
        </td>
      </tr>
    `).join("");

    tbody.querySelectorAll(".delete-expense-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        state.expenses = state.expenses.filter((x) => x.id !== id);
        saveState();
        renderWorkspace();
        showToast("Expense removed and profit recalculated.");
      });
    });
  }

  function renderWorkspace() {
    const main = document.getElementById("workspace-main");
    const role = state.session.role;

    if (role === "creator") main.innerHTML = renderCreatorView();
    else if (role === "member") main.innerHTML = renderMemberView();
    else main.innerHTML = renderCollaboratorView();

    bindWorkspaceEvents();
  }

  function bindWorkspaceEvents() {
    const sticky = document.getElementById("sticky-note-input");
    if (sticky) {
      sticky.addEventListener("input", () => {
        state.stickyNote = sticky.value;
        saveState();
        const ind = document.getElementById("sticky-saved-indicator");
        if (ind) ind.textContent = "Saved";
      });
    }

    document.querySelectorAll(".camera-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.cameraView = pill.dataset.cam;
        saveState();
        renderWorkspace();
      });
    });

    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.jump);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    document.querySelectorAll(".toggle-collab-status-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = state.collaborations.find((x) => x.id === btn.dataset.id);
        if (c) {
          c.status = c.status === "Completed" ? "In progress" : "Completed";
          saveState();
          renderWorkspace();
          showToast(c.brand + " marked as " + c.status + ".");
        }
      });
    });

    document.querySelectorAll(".mark-paid-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = state.collaborations.find((x) => x.id === btn.dataset.id);
        if (c) {
          c.received = c.fee;
          saveState();
          renderWorkspace();
          spawnSoftPetals(10);
          showToast("Recorded full payout for " + c.brand + ".");
        }
      });
    });

    document.querySelectorAll(".creator-task-check").forEach((chk) => {
      chk.addEventListener("change", () => {
        const task = state.tasks.find((t) => t.id === chk.dataset.id);
        if (task) {
          task.done = chk.checked;
          saveState();
          renderWorkspace();
          if (chk.checked) {
            spawnSoftPetals(10);
            showToast("Completed: " + task.title);
          }
        }
      });
    });

    const openTaskBtn = document.getElementById("open-task-modal-btn");
    if (openTaskBtn) {
      openTaskBtn.addEventListener("click", () => {
        const sel = document.getElementById("task-collab-select");
        sel.innerHTML = state.collaborations
          .map((c) => `<option value="${c.brand}">${c.brand}</option>`)
          .join("");
        document.getElementById("task-title-input").value = "";
        setFieldError("task-title-input", "err-task-title", "");
        document.getElementById("task-modal").style.display = "flex";
        document.getElementById("task-title-input").focus();
      });
    }

    const openExpBtn = document.getElementById("open-expense-modal-btn");
    if (openExpBtn) {
      openExpBtn.addEventListener("click", () => {
        const expCollabSel = document.getElementById("exp-collab");
        expCollabSel.innerHTML = state.collaborations
          .map((c) => `<option value="${c.brand}">${c.brand} &middot; ${c.tagline}</option>`)
          .join("");
        document.getElementById("exp-desc").value = "";
        document.getElementById("exp-amount").value = "";
        document.getElementById("exp-date").value = "2026-12-11";
        setFieldError("exp-desc", "err-exp-desc", "");
        setFieldError("exp-amount", "err-exp-amount", "");
        setFieldError("exp-date", "err-exp-date", "");
        document.getElementById("expense-modal").style.display = "flex";
        document.getElementById("exp-desc").focus();
      });
    }

    const openCollabBtn = document.getElementById("open-collab-modal-btn");
    if (openCollabBtn) {
      openCollabBtn.addEventListener("click", () => {
        document.getElementById("collab-brand").value = "";
        document.getElementById("collab-tagline").value = "";
        document.getElementById("collab-fee").value = "";
        document.getElementById("collab-due").value = "2026-12-20";
        setFieldError("collab-brand", "err-collab-brand", "");
        setFieldError("collab-tagline", "err-collab-tagline", "");
        setFieldError("collab-fee", "err-collab-fee", "");
        setFieldError("collab-due", "err-collab-due", "");
        document.getElementById("collab-modal").style.display = "flex";
        document.getElementById("collab-brand").focus();
      });
    }

    renderExpenseTableRows();
    ["expense-search", "expense-collab-filter", "expense-cat-filter"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", renderExpenseTableRows);
      if (el) el.addEventListener("change", renderExpenseTableRows);
    });

    const exportBtn = document.getElementById("export-expenses-btn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const headers = ["Description", "Category", "Collaboration", "Date", "Amount_INR"];
        const rows = state.expenses.map((e) =>
          [e.desc, e.category, e.collab, e.date, e.amount]
            .map((v) => `"${String(v).replaceAll('"', '""')}"`)
            .join(",")
        );
        const csv = [headers.join(","), ...rows].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "creator-innovia-money-diary.csv";
        a.click();
        URL.revokeObjectURL(url);
        showToast("Downloaded Money Diary CSV report.");
      });
    }

    const startTimerBtn = document.getElementById("focus-start-btn");
    if (startTimerBtn) {
      startTimerBtn.addEventListener("click", () => {
        if (timerRunning) {
          clearInterval(timerInterval);
          timerRunning = false;
          startTimerBtn.textContent = "Start focus";
        } else {
          timerRunning = true;
          startTimerBtn.textContent = "Pause";
          timerInterval = setInterval(() => {
            if (timerSeconds > 0) {
              timerSeconds--;
              const disp = document.getElementById("focus-timer-display");
              if (disp) {
                const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
                const s = String(timerSeconds % 60).padStart(2, "0");
                disp.textContent = `${m}:${s}`;
              }
            } else {
              clearInterval(timerInterval);
              timerRunning = false;
              timerSeconds = 25 * 60;
              logFocusSession();
            }
          }, 1000);
        }
      });
    }

    const logNowBtn = document.getElementById("focus-log-btn");
    if (logNowBtn) {
      logNowBtn.addEventListener("click", logFocusSession);
    }

    const briefForm = document.getElementById("brief-update-form");
    if (briefForm) {
      briefForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const taglineVal = document.getElementById("brief-tagline-input").value.trim();
        const dueVal = document.getElementById("brief-due-input").value;
        const notesVal = document.getElementById("brief-notes-input").value.trim();

        let ok = true;
        if (taglineVal.length < 4) {
          ok = setFieldError("brief-tagline-input", "err-brief-tagline", "Enter at least 4 characters for the campaign angle.") && ok;
        } else {
          setFieldError("brief-tagline-input", "err-brief-tagline", "");
        }

        if (!dueVal) {
          ok = setFieldError("brief-due-input", "err-brief-due", "Please select a valid target delivery date.") && ok;
        } else {
          setFieldError("brief-due-input", "err-brief-due", "");
        }

        if (notesVal.length < 6) {
          ok = setFieldError("brief-notes-input", "err-brief-notes", "Add a short creative direction note (min 6 characters).") && ok;
        } else {
          setFieldError("brief-notes-input", "err-brief-notes", "");
        }

        if (!ok) return;

        state.collaborations[0].tagline = taglineVal;
        state.collaborations[0].dueDate = dueVal;
        state.collaborations[0].briefNotes = notesVal;
        state.briefLogs.unshift({
          timestamp: "11 Dec · Just now",
          author: state.session.name,
          summary: `Updated angle to "${taglineVal}" (due ${dueVal}) — ${notesVal}`
        });

        saveState();
        renderWorkspace();
        spawnSoftPetals(8);
        showToast("Campaign brief update sent to creator.");
      });
    }

    document.querySelectorAll(".match-invite-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = state.brandMatches.find((x) => x.id === btn.dataset.id);
        if (m) m.invited = true;
        saveState();
        renderWorkspace();
        spawnSoftPetals(8);
        showToast("Match request sent for " + btn.dataset.brand + ".");
      });
    });
  }

  function logFocusSession() {
    const collab = document.getElementById("focus-collab-select")?.value || "Glossier";
    state.timeLogs.unshift({
      id: "tl_" + Date.now(),
      activity: "Focused creative session",
      collab,
      member: state.session?.name || "Palak",
      date: "2026-12-11",
      hours: 0.42
    });
    saveState();
    renderWorkspace();
    spawnSoftPetals(10);
    showToast("Logged 25m focus session to Time well spent.");
  }

  function syncAuthTabs() {
    const isSignup = authMode === "signup";
    document.getElementById("tab-signin").classList.toggle("active", !isSignup);
    document.getElementById("tab-signin").setAttribute("aria-selected", String(!isSignup));
    document.getElementById("tab-signup").classList.toggle("active", isSignup);
    document.getElementById("tab-signup").setAttribute("aria-selected", String(isSignup));
    document.getElementById("signup-confirm-row").style.display = isSignup ? "flex" : "none";
    document.getElementById("auth-submit-btn").querySelector("span").textContent = isSignup
      ? "Create & Enter Creative Space"
      : "Enter Creative Space";
  }

  function init() {
    document.getElementById("tab-signin").addEventListener("click", () => {
      authMode = "signin";
      syncAuthTabs();
    });

    document.getElementById("tab-signup").addEventListener("click", () => {
      authMode = "signup";
      syncAuthTabs();
    });

    document.querySelectorAll(".role-select-card").forEach((card) => {
      card.addEventListener("click", () => selectRole(card.dataset.role));
    });

    document.querySelectorAll(".niche-pill").forEach((pill) => {
      pill.addEventListener("click", () => applyNicheTheme(pill.dataset.niche));
    });

    document.querySelectorAll(".profile-preset-card").forEach((card) => {
      card.addEventListener("click", () => applyDemoPreset(card.dataset.demo));
    });

    document.getElementById("toggle-pw").addEventListener("click", (e) => {
      const pw = document.getElementById("auth-password");
      const isText = pw.type === "text";
      pw.type = isText ? "password" : "text";
      e.target.textContent = isText ? "Show" : "Hide";
    });

    document.getElementById("auth-password").addEventListener("input", () => {
      const pw = document.getElementById("auth-password").value;
      const email = document.getElementById("auth-email").value;
      const st = evaluatePasswordStrength(pw, email);
      document.getElementById("pw-bar-fill").style.width = st.score + "%";
      document.getElementById("pw-bar-fill").style.backgroundColor = st.color;
      document.getElementById("pw-strength-label").textContent = st.text;
    });

    document.getElementById("auth-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateAuthForm()) return;

      const role = document.getElementById("auth-role").value;
      const niche = document.getElementById("auth-niche").value;
      const email = document.getElementById("auth-email").value.trim();
      const name = document.getElementById("auth-name").value.trim() || "Riddhi Naskari";
      enterWorkspace({ role, niche, email, name });
    });

    document.getElementById("sign-out-btn").addEventListener("click", () => {
      state.session = null;
      saveState();
      clearInterval(timerInterval);
      timerRunning = false;
      document.getElementById("app-shell").style.display = "none";
      document.getElementById("auth-screen").style.display = "flex";
      showToast("Signed out safely. Select a profile to sign in again.");
    });

    document.getElementById("open-sidebar-btn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebar-backdrop").classList.add("open");
    });

    const closeSidebar = () => {
      document.getElementById("sidebar").classList.remove("open");
      document.getElementById("sidebar-backdrop").classList.remove("open");
    };
    document.getElementById("close-sidebar-btn").addEventListener("click", closeSidebar);
    document.getElementById("sidebar-backdrop").addEventListener("click", closeSidebar);

    document.getElementById("close-expense-modal").addEventListener("click", () => {
      document.getElementById("expense-modal").style.display = "none";
    });
    document.getElementById("cancel-expense-btn").addEventListener("click", () => {
      document.getElementById("expense-modal").style.display = "none";
    });

    document.getElementById("expense-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const desc = document.getElementById("exp-desc").value.trim();
      const collab = document.getElementById("exp-collab").value;
      const category = document.getElementById("exp-category").value;
      const amountRaw = Number(document.getElementById("exp-amount").value);
      const date = document.getElementById("exp-date").value;

      let ok = true;
      if (desc.length < 3) {
        ok = setFieldError("exp-desc", "err-exp-desc", "Please enter a brief description (at least 3 characters).") && ok;
      } else {
        setFieldError("exp-desc", "err-exp-desc", "");
      }

      if (!Number.isFinite(amountRaw) || amountRaw < 1 || amountRaw > 5000000) {
        ok = setFieldError("exp-amount", "err-exp-amount", "Enter a valid amount between 1 and 50,00,000.") && ok;
      } else {
        setFieldError("exp-amount", "err-exp-amount", "");
      }

      if (!date) {
        ok = setFieldError("exp-date", "err-exp-date", "Please pick a valid expense date.") && ok;
      } else {
        setFieldError("exp-date", "err-exp-date", "");
      }

      if (!ok) return;

      state.expenses.unshift({
        id: "exp_" + Date.now(),
        desc,
        collab,
        category,
        amount: Math.round(amountRaw),
        date
      });
      saveState();
      document.getElementById("expense-modal").style.display = "none";
      renderWorkspace();
      spawnSoftPetals(10);
      showToast("Saved expense to Money diary.");
    });

    document.getElementById("close-collab-modal").addEventListener("click", () => {
      document.getElementById("collab-modal").style.display = "none";
    });
    document.getElementById("cancel-collab-btn").addEventListener("click", () => {
      document.getElementById("collab-modal").style.display = "none";
    });

    document.getElementById("collab-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const brand = document.getElementById("collab-brand").value.trim();
      const tagline = document.getElementById("collab-tagline").value.trim();
      const fee = Number(document.getElementById("collab-fee").value);
      const dueDate = document.getElementById("collab-due").value;

      let ok = true;
      if (brand.length < 2) {
        ok = setFieldError("collab-brand", "err-collab-brand", "Enter a brand name.") && ok;
      } else {
        setFieldError("collab-brand", "err-collab-brand", "");
      }

      if (tagline.length < 3) {
        ok = setFieldError("collab-tagline", "err-collab-tagline", "Enter a short campaign angle.") && ok;
      } else {
        setFieldError("collab-tagline", "err-collab-tagline", "");
      }

      if (!Number.isFinite(fee) || fee < 1000) {
        ok = setFieldError("collab-fee", "err-collab-fee", "Enter an agreed fee of at least 1,000.") && ok;
      } else {
        setFieldError("collab-fee", "err-collab-fee", "");
      }

      if (!dueDate) {
        ok = setFieldError("collab-due", "err-collab-due", "Pick a delivery date.") && ok;
      } else {
        setFieldError("collab-due", "err-collab-due", "");
      }

      if (!ok) return;

      const bgPalette = ["#F6E6E8", "#E8F0E6", "#EFEAF7", "#E7EEF7"];
      state.collaborations.push({
        id: "c_" + Date.now(),
        brand,
        platform: "Instagram",
        tagline,
        status: "In progress",
        dueDate,
        fee: Math.round(fee),
        received: 0,
        bg: bgPalette[state.collaborations.length % bgPalette.length],
        briefNotes: tagline
      });
      saveState();
      document.getElementById("collab-modal").style.display = "none";
      renderWorkspace();
      spawnSoftPetals(12);
      showToast("Added " + brand + " to your collaboration desk.");
    });

    document.getElementById("close-task-modal").addEventListener("click", () => {
      document.getElementById("task-modal").style.display = "none";
    });
    document.getElementById("cancel-task-btn").addEventListener("click", () => {
      document.getElementById("task-modal").style.display = "none";
    });

    document.getElementById("task-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("task-title-input").value.trim();
      const collab = document.getElementById("task-collab-select").value || "Glossier";
      const stage = document.getElementById("task-stage-select").value || "Editing";
      const owner = document.getElementById("task-owner-input").value.trim() || "Palak";
      const dueLabel = document.getElementById("task-due-input").value.trim() || "15 Dec";

      if (title.length < 3) {
        setFieldError("task-title-input", "err-task-title", "Enter a task title (min 3 characters).");
        return;
      }
      setFieldError("task-title-input", "err-task-title", "");

      state.tasks.unshift({
        id: "t_" + Date.now(),
        title,
        collab,
        stage,
        owner,
        dueLabel,
        done: false
      });
      saveState();
      document.getElementById("task-modal").style.display = "none";
      renderWorkspace();
      spawnSoftPetals(8);
      showToast("Added task to creative checklist.");
    });

    selectRole("creator");
    applyNicheTheme("lifestyle");

    if (state.session && state.session.role) {
      enterWorkspace(state.session);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
