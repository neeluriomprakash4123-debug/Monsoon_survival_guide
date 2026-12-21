(function () {
  "use strict";

  const data = window.MONSOON_DATA;
  if (!data) return;

  const STORAGE_KEY_KIT = "monsoon_survival_kit_v1";
  const STORAGE_KEY_CUSTOM = "monsoon_survival_custom_v1";
  const STORAGE_KEY_THEME = "monsoon_portal_theme";

  let selectedSeverityId = data.severityChart[0].id;
  let activeAtmoMode = "summer";
  let activeVulnMode = "geographic";
  let activeDistrictIdx = 0;
  let activeKitFilter = "all";
  let activeTriageKey = "power";

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // Ignore storage quota / privacy mode failures
    }
  }

  let checkedMap = loadJson(STORAGE_KEY_KIT, {});
  let customItems = loadJson(STORAGE_KEY_CUSTOM, []);

  // 1. Theme Toggle
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("theme-dark", isDark);
    themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
  }

  applyTheme(loadJson(STORAGE_KEY_THEME, "light"));
  themeBtn.addEventListener("click", () => {
    const next = document.body.classList.contains("theme-dark") ? "light" : "dark";
    applyTheme(next);
    saveJson(STORAGE_KEY_THEME, next);
  });

  // Print & Mobile Menu
  document.getElementById("print-btn").addEventListener("click", () => window.print());
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  mobileBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // 2. Keywords
  const kwContainer = document.getElementById("keyword-pills");
  data.meta.keywords.forEach((kw) => {
    const span = document.createElement("span");
    span.className = "pill";
    span.textContent = kw;
    kwContainer.appendChild(span);
  });

  // 3. Atmospheric Wind Reversal Simulator
  function renderAtmo(modeKey) {
    activeAtmoMode = modeKey;
    const mode = data.atmosphericModes[modeKey];
    const svg = document.getElementById("atmo-svg");
    const isSummer = modeKey === "summer";

    svg.innerHTML = `
      <rect x="0" y="108" width="215" height="42" fill="#0369a1" opacity="0.85"/>
      <path d="M210 150 L210 108 L295 108 L345 64 L390 108 L460 108 L460 150 Z" fill="${isSummer ? "#92400e" : "#475569"}"/>
      <text x="20" y="133" fill="#e0f2fe" font-size="12" font-weight="700">OCEAN (${isSummer ? "Cooler • High Pressure" : "Warmer • Low Pressure"})</text>
      <text x="240" y="133" fill="#fef3c7" font-size="12" font-weight="700">CONTINENT (${isSummer ? "Hot • Low Pressure" : "Cool • High Pressure"})</text>
      ${isSummer
        ? `<path d="M45 72 Q155 58 265 72" stroke="#5eead4" stroke-width="4" fill="none" stroke-dasharray="6 4"/>
           <polygon points="268,72 256,65 256,79" fill="#5eead4"/>
           <text x="72" y="50" fill="#5eead4" font-size="12" font-weight="700">Moist Onshore Monsoon Winds →</text>
           <ellipse cx="335" cy="36" rx="46" ry="18" fill="#cbd5e1" opacity="0.9"/>
           <line x1="316" y1="56" x2="310" y2="80" stroke="#38bdf8" stroke-width="2.5"/>
           <line x1="335" y1="56" x2="329" y2="82" stroke="#38bdf8" stroke-width="2.5"/>
           <line x1="354" y1="56" x2="348" y2="80" stroke="#38bdf8" stroke-width="2.5"/>
           <text x="288" y="16" fill="#fcd34d" font-size="11" font-weight="700">Orographic Lift &amp; Heavy Rain</text>`
        : `<path d="M295 72 Q185 58 75 72" stroke="#fcd34d" stroke-width="4" fill="none" stroke-dasharray="6 4"/>
           <polygon points="72,72 84,65 84,79" fill="#fcd34d"/>
           <text x="95" y="50" fill="#fcd34d" font-size="12" font-weight="700">← Dry Offshore Continental Winds</text>
           <circle cx="355" cy="34" r="14" fill="#fbbf24" opacity="0.9"/>
           <text x="292" y="16" fill="#e2e8f0" font-size="11" font-weight="700">Reversed Gradient • Dry Phase</text>`
      }
    `;

    document.getElementById("atmo-details").innerHTML = `
      <p style="margin:0 0 10px;font-size:0.93rem;">${mode.outcome}</p>
      <div class="sim-meta-grid">
        <div class="sim-stat"><small>Wind Flow</small><strong>${mode.windDirection}</strong></div>
        <div class="sim-stat"><small>ITCZ Position</small><strong>${mode.itcz}</strong></div>
        <div class="sim-stat"><small>Thermal Contrast</small><strong>${mode.landTemp}</strong></div>
        <div class="sim-stat"><small>Pressure System</small><strong>${mode.pressure}</strong></div>
      </div>
      <p style="margin:12px 0 0;font-size:0.86rem;color:var(--text-muted);"><strong>Climate Variability Note:</strong> ${mode.ensoNote}</p>
    `;

    document.querySelectorAll("[data-atmo]").forEach((btn) => {
      const active = btn.dataset.atmo === modeKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  document.querySelectorAll("[data-atmo]").forEach((btn) => {
    btn.addEventListener("click", () => renderAtmo(btn.dataset.atmo));
  });
  renderAtmo("summer");

  // 4. Severity Chart
  function renderSeverityChart() {
    const container = document.getElementById("severity-chart");
    container.innerHTML = "";
    data.severityChart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "bar-row" + (item.id === selectedSeverityId ? " selected" : "");
      row.tabIndex = 0;
      row.setAttribute("role", "button");
      row.innerHTML = `
        <div class="bar-label-line">
          <span>${item.label}</span>
          <span style="font-family:var(--font-mono);">${item.score} / 100</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${item.score}%;background:${item.color};"></div>
        </div>
      `;
      const select = () => {
        selectedSeverityId = item.id;
        renderSeverityChart();
      };
      row.addEventListener("click", select);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });
      container.appendChild(row);
    });

    const selected = data.severityChart.find((x) => x.id === selectedSeverityId);
    document.getElementById("severity-detail").innerHTML = `
      <strong>${selected.label} (Relative Severity: ${selected.score}/100)</strong>
      <p style="margin:6px 0 4px;"><strong>Field Evidence:</strong> ${selected.evidence}</p>
      <p style="margin:0;"><strong>Community Impact:</strong> ${selected.impact}</p>
    `;
  }
  renderSeverityChart();

  // 5. Vulnerability Tabs
  function renderVulnerability(key) {
    activeVulnMode = key;
    const v = data.vulnerabilities[key];
    document.getElementById("vuln-panel").innerHTML = `
      <h4 style="margin:0 0 6px;">${v.title}</h4>
      <p style="margin:0 0 12px;color:var(--text-muted);">${v.summary}</p>
      <ul style="margin:0;padding-left:20px;display:grid;gap:8px;">
        ${v.points.map((p) => `<li>${p}</li>`).join("")}
      </ul>
    `;
    document.querySelectorAll("[data-vuln]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.vuln === key);
    });
  }
  document.querySelectorAll("[data-vuln]").forEach((btn) => {
    btn.addEventListener("click", () => renderVulnerability(btn.dataset.vuln));
  });
  renderVulnerability("geographic");

  // 6. AP District Selector & Case Studies
  function renderDistricts() {
    const sel = document.getElementById("district-selector");
    sel.innerHTML = "";
    data.districts.forEach((d, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "district-btn" + (idx === activeDistrictIdx ? " active" : "");
      btn.textContent = d.name;
      btn.addEventListener("click", () => {
        activeDistrictIdx = idx;
        renderDistricts();
      });
      sel.appendChild(btn);
    });

    const current = data.districts[activeDistrictIdx];
    document.getElementById("district-detail").innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;padding:16px;background:var(--surface-alt);border-radius:var(--radius-sm);">
        <div>
          <span class="badge">${current.zone}</span>
          <h4 style="margin:4px 0 6px;font-size:1.1rem;">${current.name} District</h4>
          <p style="margin:0;font-size:0.9rem;color:var(--text-muted);">${current.summary}</p>
        </div>
        <div>
          <strong style="font-size:0.82rem;text-transform:uppercase;color:var(--text-muted);">Documented Outage Window</strong>
          <div style="font-size:1.35rem;font-weight:800;font-family:var(--font-mono);color:var(--amber);margin:4px 0 10px;">${current.outageRange}</div>
          <strong style="font-size:0.82rem;text-transform:uppercase;color:var(--text-muted);">Primary Risk Drivers</strong>
          <ul style="margin:6px 0 0;padding-left:18px;font-size:0.88rem;">
            ${current.keyRisks.map((r) => `<li>${r}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }
  renderDistricts();

  const caseContainer = document.getElementById("case-comparison-cards");
  [
    { obj: data.caseStudies.montha, cls: "case-card", badgeCls: "badge" },
    { obj: data.caseStudies.ditwah, cls: "case-card amber-top", badgeCls: "badge amber" }
  ].forEach(({ obj, cls, badgeCls }) => {
    const card = document.createElement("article");
    card.className = `card ${cls}`;
    card.innerHTML = `
      <span class="${badgeCls}">${obj.badge}</span>
      <h3>${obj.name}</h3>
      <p style="margin:0;font-size:0.9rem;color:var(--text-muted);">${obj.region}</p>
      <ul class="case-list">
        <li><strong>Rainfall &amp; Hydrology</strong>${obj.trigger} ${obj.hydrology}</li>
        <li><strong>Infrastructure Impact</strong>${obj.infrastructure}</li>
        <li><strong>Agriculture &amp; Livelihoods</strong>${obj.livelihoods}</li>
        <li><strong>Public Health Fallout</strong>${obj.health}</li>
        <li><strong>Strategic Takeaway</strong>${obj.takeaway}</li>
      </ul>
    `;
    caseContainer.appendChild(card);
  });

  const compBody = document.getElementById("comparative-table-body");
  data.caseStudies.comparative.forEach((row) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td><strong>${row.dimension}</strong></td><td>${row.montha}</td><td>${row.ditwah}</td>`;
    compBody.appendChild(tr);
  });

  // 7. Interactive Survival Kit Builder
  function getAllKitItems() {
    return [...data.survivalKitItems, ...customItems];
  }

  function updateReadinessMetrics() {
    const all = getAllKitItems();
    const packedCount = all.filter((item) => Boolean(checkedMap[item.id])).length;
    const pct = all.length ? Math.round((packedCount / all.length) * 100) : 0;

    document.getElementById("kit-count-label").textContent = `${packedCount} / ${all.length} (${pct}%)`;
    document.getElementById("kit-progress-bar").style.width = `${pct}%`;
    document.getElementById("hero-readiness-pct").textContent = `${pct}%`;
    document.getElementById("hero-readiness-bar").style.width = `${pct}%`;
  }

  function renderKitList() {
    const listEl = document.getElementById("kit-list");
    listEl.innerHTML = "";
    const all = getAllKitItems();
    const filtered = activeKitFilter === "all"
      ? all
      : all.filter((item) => item.category === activeKitFilter);

    filtered.forEach((item) => {
      const isChecked = Boolean(checkedMap[item.id]);
      const label = document.createElement("label");
      label.className = "kit-item" + (isChecked ? " checked" : "");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = isChecked;
      checkbox.addEventListener("change", () => {
        checkedMap[item.id] = checkbox.checked;
        saveJson(STORAGE_KEY_KIT, checkedMap);
        renderKitList();
        updateReadinessMetrics();
      });

      const body = document.createElement("div");
      body.style.flex = "1";

      const title = document.createElement("span");
      title.className = "kit-item-title";
      title.textContent = item.name;

      const meta = document.createElement("span");
      meta.className = "kit-item-meta";
      meta.textContent = `${item.problem} • ${item.priority}`;

      const desc = document.createElement("p");
      desc.className = "kit-item-desc";
      desc.textContent = item.detail;

      body.appendChild(title);
      body.appendChild(meta);
      body.appendChild(desc);

      label.appendChild(checkbox);
      label.appendChild(body);
      listEl.appendChild(label);
    });

    updateReadinessMetrics();
  }

  document.getElementById("kit-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    activeKitFilter = btn.dataset.filter;
    document.querySelectorAll("#kit-filters [data-filter]").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    renderKitList();
  });

  document.getElementById("custom-item-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("custom-item-input");
    const val = input.value.trim();
    if (!val) return;
    const id = "custom-" + Date.now();
    customItems.push({
      id,
      name: val,
      category: activeKitFilter === "all" ? "first-aid" : activeKitFilter,
      problem: "Household Custom Need",
      priority: "Personal",
      detail: "User-added household preparedness item."
    });
    checkedMap[id] = true;
    saveJson(STORAGE_KEY_CUSTOM, customItems);
    saveJson(STORAGE_KEY_KIT, checkedMap);
    input.value = "";
    renderKitList();
  });

  document.getElementById("reset-kit-btn").addEventListener("click", () => {
    checkedMap = {};
    customItems = [];
    saveJson(STORAGE_KEY_KIT, checkedMap);
    saveJson(STORAGE_KEY_CUSTOM, customItems);
    renderKitList();
  });

  renderKitList();

  // Evaluation Cards & Evidence Table
  const evalContainer = document.getElementById("evaluation-cards");
  data.evaluationCriteria.forEach((ev) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="section-tag">Prototype Metric</span>
      <div style="font-size:1.7rem;font-weight:800;font-family:var(--font-mono);color:var(--primary);margin-bottom:4px;">${ev.score}</div>
      <h3 style="margin-bottom:6px;">${ev.metric}</h3>
      <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">${ev.detail}</p>
    `;
    evalContainer.appendChild(card);
  });

  const evBody = document.getElementById("evidence-table-body");
  data.evidenceMatrix.forEach((row) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td><strong>${row.problem}</strong></td><td>${row.evidence}</td><td>${row.response}</td>`;
    evBody.appendChild(tr);
  });

  // 8. Emergency Triage & 5 Pillars
  function renderTriage(key) {
    activeTriageKey = key;
    const btnWrap = document.getElementById("triage-buttons");
    btnWrap.innerHTML = "";
    Object.entries(data.triageScenarios).forEach(([k, val]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "triage-btn" + (k === activeTriageKey ? " active" : "");
      btn.innerHTML = `<span>${val.title}</span><span style="font-size:0.78rem;opacity:0.8;">${val.badge}</span>`;
      btn.addEventListener("click", () => renderTriage(k));
      btnWrap.appendChild(btn);
    });

    const active = data.triageScenarios[activeTriageKey];
    document.getElementById("triage-panel").innerHTML = `
      <span class="badge amber">${active.badge}</span>
      <h4 style="margin:4px 0 8px;font-size:1.15rem;">${active.title} — Immediate Action Protocol</h4>
      <ul class="step-list">
        ${active.steps.map((s, i) => `<li><span class="step-num">${i + 1}</span><span>${s}</span></li>`).join("")}
      </ul>
    `;
  }
  renderTriage("power");

  const pillarsGrid = document.getElementById("pillars-grid");
  data.fivePillars.forEach((pillar) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${pillar.title}</h3>
      <p style="font-size:0.9rem;color:var(--text-muted);">${pillar.summary}</p>
      <ul style="margin:0;padding-left:18px;display:grid;gap:7px;font-size:0.88rem;">
        ${pillar.actions.map((a) => `<li>${a}</li>`).join("")}
      </ul>
    `;
    pillarsGrid.appendChild(card);
  });

  // 9. Credits

  document.getElementById("institution-meta").textContent =
    `${data.meta.institution} • ${data.meta.location} • ${data.meta.programme} (Submitted: ${data.meta.submissionDate})`;

  const teamList = document.getElementById("team-list");
  data.meta.team.forEach((member, i) => {
    const div = document.createElement("div");
    div.style.cssText = "display:flex;justify-content:space-between;padding:10px 12px;background:var(--surface-alt);border-radius:8px;font-size:0.92rem;";
    div.innerHTML = `<strong>${i + 1}. ${member.name}</strong><span style="font-family:var(--font-mono);color:var(--primary);">${member.id}</span>`;
    teamList.appendChild(div);
  });

  document.getElementById("supervisor-box").innerHTML = `
    <small style="text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);font-weight:700;">Project Supervisor</small>
    <div style="font-weight:700;margin-top:2px;">${data.meta.supervisor.name}</div>
    <div style="font-size:0.88rem;color:var(--text-muted);">${data.meta.supervisor.role}</div>
  `;

  // 10. Scroll Spy for Sticky Header
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll("#nav-links a");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
