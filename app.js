/* 대한약전 · 약제학 · 생물약제학 비주얼 총괄 개념서 — Interactive Engine */
(function () {
  "use strict";

  const STORAGE_KEY = "kp_pharm_master_note_v1";
  const DEFAULT_LABELS = { 1: "중요", 2: "헷갈림", 3: "직전암기" };

  const SECTION_META = {
    visual_atlas: { title: "🖼️ 그림·장치 도감", short: "도감", accent: "visual", pill: "pill-visual" },
    integrated:   { title: "🔗 약전·약제 통합관", short: "통합", accent: "integrated", pill: "pill-integrated" },
    pharmaceutics:{ title: "💊 약제학 개념관", short: "약제학", accent: "pharm", pill: "pill-pharm" },
    biopharm:     { title: "🧬 생물약제학·약동학", short: "생물약제", accent: "bio", pill: "pill-bio" },
    kp:           { title: "📘 대한약전(KP 12)", short: "대한약전", accent: "kp", pill: "pill-kp" },
    dosage_guide: { title: "🧭 제형 완벽 비교", short: "제형비교", accent: "dosage", pill: "pill-dosage" },
    checked:      { title: "🔖 체크 1·2·3 모아보기", short: "체크", accent: "visual", pill: "pill-visual" },
    highlighted:  { title: "🖍️ 형광펜 모아보기", short: "형광펜", accent: "visual", pill: "pill-visual" }
  };

  const LINK_TYPE_TO_SECTION = {
    visual: "visual_atlas",
    integrated: "integrated",
    pharm: "pharmaceutics",
    bio: "biopharm",
    kp: "kp",
    dosage: "dosage_guide"
  };

  const DATA = window.KP_PHARM_DATA || {};
  const SVGS = window.SVG_DIAGRAMS || {};

  // Flatten and index all items
  const ALL_ITEMS = [];
  const ITEM_BY_ID = new Map();

  ["visual_atlas", "integrated", "pharmaceutics", "biopharm", "kp", "dosage_guide"].forEach((secKey) => {
    const arr = Array.isArray(DATA[secKey]) ? DATA[secKey] : [];
    arr.forEach((item, idx) => {
      const enriched = Object.assign({}, item, {
        _section: secKey,
        _order: idx
      });
      ALL_ITEMS.push(enriched);
      ITEM_BY_ID.set(enriched.id, enriched);
    });
  });

  // Persistent State
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { checks: {}, memos: {}, highlights: {}, labels: Object.assign({}, DEFAULT_LABELS) };
      const parsed = JSON.parse(raw);
      return {
        checks: parsed.checks || {},
        memos: parsed.memos || {},
        highlights: parsed.highlights || {},
        labels: Object.assign({}, DEFAULT_LABELS, parsed.labels || {})
      };
    } catch (e) {
      return { checks: {}, memos: {}, highlights: {}, labels: Object.assign({}, DEFAULT_LABELS) };
    }
  }

  let userState = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch (e) {
      showToast("저장 공간이 부족하여 일부 상태를 저장하지 못했습니다.");
    }
  }

  // UI View State
  const ui = {
    section: "visual_atlas",
    category: "ALL",
    checkFilter: "all",
    hlOnly: false,
    search: "",
    sort: "default",
    gridTwo: false,
    expandAllQuestions: false,
    hideSummary: false,
    hideAnswers: false,
    hideNames: false,
    quickPeekId: null
  };

  // DOM References
  const dom = {
    mainTabs: document.getElementById("mainTabs"),
    globalSearch: document.getElementById("globalSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    categoryList: document.getElementById("categoryList"),
    sidebar: document.getElementById("sidebar"),
    collapseSidebarBtn: document.getElementById("collapseSidebarBtn"),
    breadcrumb: document.getElementById("breadcrumb"),
    sortSelect: document.getElementById("sortSelect"),
    fontDownBtn: document.getElementById("fontDownBtn"),
    fontResetBtn: document.getElementById("fontResetBtn"),
    fontUpBtn: document.getElementById("fontUpBtn"),
    expandAllBtn: document.getElementById("expandAllBtn"),
    cardsContainer: document.getElementById("cardsContainer"),
    quickPeek: document.getElementById("quickPeek"),
    qpBadge: document.getElementById("qpBadge"),
    qpTitle: document.getElementById("qpTitle"),
    qpBody: document.getElementById("qpBody"),
    qpJumpBtn: document.getElementById("qpJumpBtn"),
    qpCloseBtn: document.getElementById("qpCloseBtn"),
    lightboxModal: document.getElementById("lightboxModal"),
    lightboxTag: document.getElementById("lightboxTag"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxStage: document.getElementById("lightboxStage"),
    lightboxCaption: document.getElementById("lightboxCaption"),
    lightboxCloseBtn: document.getElementById("lightboxCloseBtn"),
    labelModal: document.getElementById("labelModal"),
    editLabelsBtn: document.getElementById("editLabelsBtn"),
    closeLabelModal: document.getElementById("closeLabelModal"),
    inputLabel1: document.getElementById("inputLabel1"),
    inputLabel2: document.getElementById("inputLabel2"),
    inputLabel3: document.getElementById("inputLabel3"),
    resetLabelsBtn: document.getElementById("resetLabelsBtn"),
    saveLabelsBtn: document.getElementById("saveLabelsBtn"),
    toggleHideSummary: document.getElementById("toggleHideSummary"),
    toggleHideAnswers: document.getElementById("toggleHideAnswers"),
    toggleHideNames: document.getElementById("toggleHideNames"),
    toggleHlFilter: document.getElementById("toggleHlFilter"),
    toggleLayoutBtn: document.getElementById("toggleLayoutBtn"),
    exportDataBtn: document.getElementById("exportDataBtn"),
    importDataBtn: document.getElementById("importDataBtn"),
    importFileInput: document.getElementById("importFileInput"),
    hlToolbar: document.getElementById("hlToolbar"),
    hlEraseSelectionBtn: document.getElementById("hlEraseSelectionBtn"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2200);
  }

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getChecks(id) {
    return Array.isArray(userState.checks[id]) ? userState.checks[id] : [];
  }

  function hasAnyHighlight(id) {
    const arr = userState.highlights[id];
    return Array.isArray(arr) && arr.length > 0;
  }

  function getItemSearchText(item) {
    if (item._searchText) return item._searchText;
    const parts = [
      item.name || "",
      item.category || "",
      item.summary || "",
      item.mnemonic || "",
      item.imageAlt || "",
      userState.memos[item.id] || ""
    ];
    if (Array.isArray(item.warnings)) parts.push(item.warnings.join(" "));
    if (Array.isArray(item.keyPoints)) parts.push(item.keyPoints.join(" "));
    if (Array.isArray(item.traps)) parts.push(item.traps.join(" "));
    if (Array.isArray(item.tables)) {
      item.tables.forEach((t) => {
        parts.push(t.title || "", (t.headers || []).join(" "));
        (t.rows || []).forEach((r) => parts.push(r.join(" ")));
      });
    }
    if (Array.isArray(item.formulas)) {
      item.formulas.forEach((f) => parts.push(`${f.name || ""} ${f.eq || ""} ${f.note || ""}`));
    }
    if (Array.isArray(item.mnemonics)) {
      item.mnemonics.forEach((m) => parts.push(`${m.drug || ""} ${m.note || ""} ${m.tip || ""}`));
    }
    if (Array.isArray(item.matrix)) {
      item.matrix.forEach((r) => parts.push(`${r.axis || ""} ${r.kp || ""} ${r.pharm || ""} ${r.bio || ""}`));
    }
    if (Array.isArray(item.questions)) {
      item.questions.forEach((q) => parts.push(`${q.q || ""} ${q.a || ""}`));
    }
    item._searchText = parts.join(" ").toLowerCase();
    return item._searchText;
  }

  function applySavedHighlightsToHtml(itemId, html, zone) {
    const list = userState.highlights[itemId];
    if (!Array.isArray(list) || list.length === 0) return html;

    const zoneHighlights = list
      .filter((hl) => hl && hl.zone === zone && typeof hl.start === "number" && typeof hl.end === "number" && hl.end > hl.start)
      .sort((a, b) => a.start - b.start);

    const legacyHighlights = list.filter((hl) => hl && !hl.zone && hl.text && hl.text.length >= 2);

    if (zoneHighlights.length === 0 && legacyHighlights.length === 0) return html;

    const tmp = document.createElement("div");
    tmp.innerHTML = html;

    // 1. Apply exact offset-based highlights for this specific zone (reverse order keeps offsets valid)
    for (let hIdx = zoneHighlights.length - 1; hIdx >= 0; hIdx--) {
      const hl = zoneHighlights[hIdx];
      const walker = document.createTreeWalker(tmp, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      let n;
      while ((n = walker.nextNode())) textNodes.push(n);

      let pos = 0;
      for (let i = 0; i < textNodes.length; i++) {
        const node = textNodes[i];
        const len = node.nodeValue.length;
        const nodeStart = pos;
        const nodeEnd = pos + len;
        pos = nodeEnd;

        if (nodeEnd <= hl.start || nodeStart >= hl.end) continue;
        if (node.parentElement && node.parentElement.closest("mark.user-hl")) continue;

        const sliceStart = Math.max(0, hl.start - nodeStart);
        const sliceEnd = Math.min(len, hl.end - nodeStart);
        if (sliceEnd <= sliceStart) continue;

        const before = node.nodeValue.slice(0, sliceStart);
        const mid = node.nodeValue.slice(sliceStart, sliceEnd);
        const after = node.nodeValue.slice(sliceEnd);

        const frag = document.createDocumentFragment();
        if (before) frag.appendChild(document.createTextNode(before));
        const mark = document.createElement("mark");
        mark.className = `user-hl hl-${hl.color}`;
        if (hl.id) mark.dataset.hlId = hl.id;
        mark.dataset.hlText = hl.text || mid;
        mark.title = "클릭하면 형광펜 삭제";
        mark.textContent = mid;
        frag.appendChild(mark);
        if (after) frag.appendChild(document.createTextNode(after));

        node.parentNode.replaceChild(frag, node);
      }
    }

    // 2. Legacy fallback for old highlights saved without zone/offset
    if (legacyHighlights.length > 0) {
      let out = tmp.innerHTML;
      legacyHighlights.forEach((hl) => {
        const escaped = hl.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const chunks = out.split(/(<[^>]+>)/g);
        let replaced = false;
        for (let i = 0; i < chunks.length; i++) {
          if (chunks[i].startsWith("<")) continue;
          if (!replaced && new RegExp(escaped).test(chunks[i])) {
            chunks[i] = chunks[i].replace(
              new RegExp(escaped),
              `<mark class="user-hl hl-${hl.color}" data-hl-text="${escapeHtml(hl.text)}" title="클릭하면 형광펜 삭제">$&</mark>`
            );
            replaced = true;
          }
        }
        out = chunks.join("");
      });
      return out;
    }

    return tmp.innerHTML;
  }

  function updateCountsAndLabels() {
    // Update custom check labels everywhere
    document.querySelectorAll(".chk-label-text").forEach((el) => {
      const slot = el.dataset.slot;
      if (slot && userState.labels[slot]) {
        el.textContent = userState.labels[slot];
      }
    });

    // Tab counts
    ["visual_atlas", "integrated", "pharmaceutics", "biopharm", "kp", "dosage_guide"].forEach((sec) => {
      const el = document.getElementById(`count-${sec}`);
      if (el) el.textContent = (DATA[sec] || []).length;
    });

    let c1 = 0, c2 = 0, c3 = 0, cAny = 0, hlCnt = 0;
    ALL_ITEMS.forEach((item) => {
      const ch = getChecks(item.id);
      if (ch.includes(1)) c1++;
      if (ch.includes(2)) c2++;
      if (ch.includes(3)) c3++;
      if (ch.length > 0) cAny++;
      if (hasAnyHighlight(item.id)) hlCnt++;
    });

    document.getElementById("cntChk1").textContent = c1;
    document.getElementById("cntChk2").textContent = c2;
    document.getElementById("cntChk3").textContent = c3;
    document.getElementById("count-checked").textContent = cAny;
    document.getElementById("count-highlighted").textContent = hlCnt;
  }

  function getBaseSectionItems() {
    if (ui.section === "checked") {
      return ALL_ITEMS.filter((it) => getChecks(it.id).length > 0);
    }
    if (ui.section === "highlighted") {
      return ALL_ITEMS.filter((it) => hasAnyHighlight(it.id));
    }
    return ALL_ITEMS.filter((it) => it._section === ui.section);
  }

  function getFilteredItems() {
    let items = ui.search.trim() ? ALL_ITEMS.slice() : getBaseSectionItems();

    // If not searching globally, apply category filter
    if (!ui.search.trim() && ui.category !== "ALL") {
      items = items.filter((it) => it.category === ui.category);
    }

    // Check filter
    if (ui.checkFilter === "any") {
      items = items.filter((it) => getChecks(it.id).length > 0);
    } else if (ui.checkFilter !== "all") {
      const slot = Number(ui.checkFilter);
      items = items.filter((it) => getChecks(it.id).includes(slot));
    }

    // Highlight-only filter
    if (ui.hlOnly) {
      items = items.filter((it) => hasAnyHighlight(it.id));
    }

    // Search query
    const q = ui.search.trim().toLowerCase();
    if (q) {
      const tokens = q.split(/\s+/).filter(Boolean);
      items = items.filter((it) => {
        const hay = getItemSearchText(it) + " " + (userState.memos[it.id] || "").toLowerCase();
        return tokens.every((t) => hay.includes(t));
      });
    }

    // Sort
    if (ui.sort === "name") {
      items.sort((a, b) => (a.name || "").localeCompare(b.name || "", "ko"));
    } else if (ui.sort === "checked") {
      items.sort((a, b) => getChecks(b.id).length - getChecks(a.id).length || a._order - b._order);
    } else if (ui.sort === "questions") {
      items.sort((a, b) => (b.questions ? b.questions.length : 0) - (a.questions ? a.questions.length : 0));
    }

    return items;
  }

  function renderSidebar() {
    const baseItems = getBaseSectionItems();
    const catMap = new Map();
    baseItems.forEach((it) => {
      const cat = it.category || "기타";
      catMap.set(cat, (catMap.get(cat) || 0) + 1);
    });

    const buttons = [];
    buttons.push(`
      <button class="cat-item ${ui.category === "ALL" ? "active" : ""}" data-cat="ALL">
        <span>전체 보기</span>
        <span class="cat-badge">${baseItems.length}</span>
      </button>
    `);

    catMap.forEach((count, cat) => {
      buttons.push(`
        <button class="cat-item ${ui.category === cat ? "active" : ""}" data-cat="${escapeHtml(cat)}">
          <span>${escapeHtml(cat)}</span>
          <span class="cat-badge">${count}</span>
        </button>
      `);
    });

    dom.categoryList.innerHTML = buttons.join("");
  }

  function renderVisualBlock(item) {
    const blocks = [];
    if (item.image) {
      blocks.push(`
        <div class="visual-box" data-zoom-type="image" data-item-id="${escapeHtml(item.id)}" title="클릭하여 크게 확대 보기">
          <div class="visual-box-bar">
            <span>🖼️ 일러스트 도판 · ${escapeHtml(item.imageAlt || item.name)}</span>
            <span class="visual-zoom-hint">🔍 클릭해서 확대</span>
          </div>
          <img class="visual-plate-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.name)}" loading="lazy" />
        </div>
      `);
    }
    if (item.svgId && SVGS[item.svgId]) {
      const diag = SVGS[item.svgId];
      const svgMarkup = typeof diag === "string" ? diag : diag.svg;
      const svgTitle = typeof diag === "object" && diag.title ? diag.title : "핵심 도해 · 그래프 요약";
      const svgCaption = typeof diag === "object" && diag.caption ? `<div class="svg-caption">${escapeHtml(diag.caption)}</div>` : "";
      blocks.push(`
        <div class="visual-box" data-zoom-type="svg" data-svg-id="${escapeHtml(item.svgId)}" data-item-id="${escapeHtml(item.id)}" title="클릭하여 도해 크게 확대 보기">
          <div class="visual-box-bar">
            <span>📐 ${escapeHtml(svgTitle)}</span>
            <span class="visual-zoom-hint">🔍 클릭해서 확대</span>
          </div>
          <div class="svg-plate-wrap">${svgMarkup}</div>
          ${svgCaption}
        </div>
      `);
    }
    return blocks.length ? `<div class="visual-stack">${blocks.join("")}</div>` : "";
  }

  function renderCrossLinks(item) {
    if (!item.links || typeof item.links !== "object") return "";
    const chips = [];
    Object.entries(item.links).forEach(([linkType, ids]) => {
      if (!Array.isArray(ids)) return;
      ids.forEach((targetId) => {
        const target = ITEM_BY_ID.get(targetId);
        if (!target) return;
        const secMeta = SECTION_META[target._section] || SECTION_META.visual_atlas;
        chips.push(`
          <button class="link-chip" data-peek-id="${escapeHtml(target.id)}" title="우측 패널에서 바로 보기">
            <span>${secMeta.short}</span> · <span>${escapeHtml(target.name.slice(0, 26))}${target.name.length > 26 ? "…" : ""}</span>
          </button>
        `);
      });
    });
    if (!chips.length) return "";
    return `
      <div class="cross-links-row">
        <span class="links-label">🔗 연결 개념:</span>
        ${chips.join("")}
      </div>
    `;
  }

  function renderCard(item) {
    const meta = SECTION_META[item._section] || SECTION_META.visual_atlas;
    const ch = getChecks(item.id);
    const memo = userState.memos[item.id] || "";

    // Summary or Integrated 3-Axis Matrix
    let mainContentHtml = "";
    if (Array.isArray(item.matrix) && item.matrix.length > 0) {
      const rows = item.matrix.map((row, rIdx) => `
        <tr>
          <td class="blind-summary" data-hl-zone="mat-${rIdx}-kp">${applySavedHighlightsToHtml(item.id, escapeHtml(row.kp || ""), `mat-${rIdx}-kp`)}</td>
          <td class="blind-summary" data-hl-zone="mat-${rIdx}-pharm">${applySavedHighlightsToHtml(item.id, escapeHtml(row.pharm || ""), `mat-${rIdx}-pharm`)}</td>
          <td class="blind-summary" data-hl-zone="mat-${rIdx}-bio">${applySavedHighlightsToHtml(item.id, escapeHtml(row.bio || ""), `mat-${rIdx}-bio`)}</td>
        </tr>
      `).join("");
      mainContentHtml = `
        <div class="matrix-table-wrap">
          <table class="matrix-table">
            <thead>
              <tr>
                <th>📘 대한약전 (KP 12) 기준</th>
                <th>💊 약제학 (제제·설계·기제)</th>
                <th>🧬 생물약제학 · 약동학</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    } else if (Array.isArray(item.keyPoints) && item.keyPoints.length) {
      const liHtml = item.keyPoints.map((pt, pIdx) => {
        const colonIdx = pt.indexOf(":");
        let formatted = "";
        if (colonIdx > 0 && colonIdx < 28) {
          const lead = escapeHtml(pt.slice(0, colonIdx + 1));
          const rest = escapeHtml(pt.slice(colonIdx + 1));
          formatted = `<span class="kp-lead">${lead}</span>${rest}`;
        } else {
          formatted = escapeHtml(pt);
        }
        const z = `kp-${pIdx}`;
        return `<li data-hl-zone="${z}">${applySavedHighlightsToHtml(item.id, formatted, z)}</li>`;
      }).join("");
      mainContentHtml = `
        <div class="keypoints-box">
          <div class="summary-label">핵심 개념 정리</div>
          <ul class="keypoints-list blind-summary">${liHtml}</ul>
        </div>
      `;
    } else if (item.summary) {
      mainContentHtml = `
        <div class="summary-box">
          <div class="summary-label">핵심 개념 정리</div>
          <div class="summary-text blind-summary" data-hl-zone="summary">${applySavedHighlightsToHtml(item.id, escapeHtml(item.summary), "summary")}</div>
        </div>
      `;
    }

    // Structured Comparison Tables
    let tablesHtml = "";
    if (Array.isArray(item.tables) && item.tables.length) {
      tablesHtml = item.tables.map((tbl, tIdx) => `
        <div class="card-table-wrap">
          ${tbl.title ? `<div class="card-table-title">📊 ${escapeHtml(tbl.title)}</div>` : ""}
          <table class="card-table">
            <thead>
              <tr>${(tbl.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
            </thead>
            <tbody class="blind-summary">
              ${(tbl.rows || []).map((row, rIdx) => `
                <tr>${row.map((cell, cIdx) => {
                  const z = `tbl-${tIdx}-${rIdx}-${cIdx}`;
                  return `<td data-hl-zone="${z}">${applySavedHighlightsToHtml(item.id, escapeHtml(cell), z)}</td>`;
                }).join("")}</tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `).join("");
    }

    // Formulas & Calculations
    let formulasHtml = "";
    if (Array.isArray(item.formulas) && item.formulas.length) {
      formulasHtml = `
        <div class="formulas-box">
          <div class="summary-label" style="color:#5b21b6;margin-bottom:0;">📐 핵심 공식 · 계산 패턴</div>
          ${item.formulas.map((f, fIdx) => `
            <div class="formula-row">
              <span class="formula-name">${escapeHtml(f.name || "")}</span>
              <span class="formula-eq blind-answer">${escapeHtml(f.eq || "")}</span>
              ${f.note ? `<span class="formula-note" data-hl-zone="fm-${fIdx}">${applySavedHighlightsToHtml(item.id, escapeHtml(f.note), `fm-${fIdx}`)}</span>` : ""}
            </div>
          `).join("")}
        </div>
      `;
    }

    // Exam Traps / OX
    let trapsHtml = "";
    if (Array.isArray(item.traps) && item.traps.length) {
      trapsHtml = `
        <div class="traps-box">
          ${item.traps.map((t, tIdx) => `<div>🎯 <span data-hl-zone="trap-${tIdx}">${applySavedHighlightsToHtml(item.id, escapeHtml(t), `trap-${tIdx}`)}</span></div>`).join("")}
        </div>
      `;
    }

    // Warnings
    let warnHtml = "";
    if (Array.isArray(item.warnings) && item.warnings.length) {
      warnHtml = `
        <div class="warning-box">
          ${item.warnings.map((w, wIdx) => `<div data-hl-zone="warn-${wIdx}">${applySavedHighlightsToHtml(item.id, escapeHtml(w), `warn-${wIdx}`)}</div>`).join("")}
        </div>
      `;
    }

    // Mnemonics (string or array)
    let mnemHtml = "";
    if (item.mnemonic) {
      mnemHtml = `
        <div class="mnemonic-box">
          <div class="mnemonic-item">
            <span class="mnemonic-key">⚡ 한줄 암기</span>
            <span class="mnemonic-tip blind-answer" data-hl-zone="mnem-single">${applySavedHighlightsToHtml(item.id, escapeHtml(item.mnemonic), "mnem-single")}</span>
          </div>
        </div>
      `;
    } else if (Array.isArray(item.mnemonics) && item.mnemonics.length) {
      mnemHtml = `
        <div class="mnemonic-box">
          ${item.mnemonics.map((m, mIdx) => `
            <div class="mnemonic-item">
              <span class="mnemonic-key">⚡ ${escapeHtml(m.drug || "암기팁")}</span>
              <span data-hl-zone="mnem-${mIdx}">${applySavedHighlightsToHtml(item.id, escapeHtml(m.note || ""), `mnem-${mIdx}`)}</span>
              ${m.tip ? `<span class="mnemonic-tip blind-answer">👉 <span data-hl-zone="mnem-tip-${mIdx}">${applySavedHighlightsToHtml(item.id, escapeHtml(m.tip), `mnem-tip-${mIdx}`)}</span></span>` : ""}
            </div>
          `).join("")}
        </div>
      `;
    }

    // Past Exam Questions
    let questionsHtml = "";
    if (Array.isArray(item.questions) && item.questions.length) {
      const openAttr = ui.expandAllQuestions ? "" : "hidden";
      const arrow = ui.expandAllQuestions ? "▲" : "▼";
      questionsHtml = `
        <div class="questions-section">
          <button class="questions-toggle" data-toggle-q="${escapeHtml(item.id)}">
            <span>📝 국시 · 모의고사 대표 기출 (${item.questions.length}문항)</span>
            <span class="q-arrow">${arrow}</span>
          </button>
          <div class="questions-list" id="qlist-${escapeHtml(item.id)}" ${openAttr}>
            ${item.questions.map((q, qIdx) => `
              <div class="q-item">
                <div class="q-stem" data-hl-zone="q-${qIdx}">${applySavedHighlightsToHtml(item.id, q.q || "", `q-${qIdx}`)}</div>
                <div class="q-answer blind-answer">정답: ${escapeHtml(q.a || "")}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    return `
      <article class="concept-card accent-${meta.accent}" data-id="${escapeHtml(item.id)}">
        <header class="card-header">
          <div class="card-title-wrap">
            <div class="card-meta-row">
              <span class="type-pill ${meta.pill}">${meta.short}</span>
              <span class="cat-tag">${escapeHtml(item.category || "")}</span>
            </div>
            <h2 class="card-title blind-name">${escapeHtml(item.name || "")}</h2>
          </div>
          <div class="card-checks">
            ${[1, 2, 3].map((slot) => `
              <button class="chk-btn ${ch.includes(slot) ? `active-${slot}` : ""}" data-chk-id="${escapeHtml(item.id)}" data-chk-slot="${slot}" title="${escapeHtml(userState.labels[slot])}">
                <span class="dot dot-${slot}">${slot}</span>
                <span>${escapeHtml(userState.labels[slot])}</span>
              </button>
            `).join("")}
          </div>
        </header>

        <div class="card-body">
          ${renderVisualBlock(item)}
          ${mainContentHtml}
          ${tablesHtml}
          ${formulasHtml}
          ${trapsHtml}
          ${warnHtml}
          ${mnemHtml}
          ${questionsHtml}
          ${renderCrossLinks(item)}
          <div class="memo-row">
            <input type="text" class="memo-input" data-memo-id="${escapeHtml(item.id)}" value="${escapeHtml(memo)}" placeholder="✏️ 나만의 암기 메모를 남겨보세요 (자동 저장)" />
          </div>
        </div>
      </article>
    `;
  }

  function applySearchHighlights(rootEl, query) {
    if (!rootEl) return;
    rootEl.querySelectorAll("mark.search-hit").forEach((m) => {
      const parent = m.parentNode;
      if (!parent) return;
      while (m.firstChild) parent.insertBefore(m.firstChild, m);
      parent.removeChild(m);
      parent.normalize();
    });

    const q = (query || "").trim();
    if (!q) return;

    const tokens = Array.from(new Set(q.split(/\s+/).filter(Boolean)))
      .sort((a, b) => b.length - a.length);
    if (!tokens.length) return;

    const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");

    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest("script, style, textarea, input, select, option, button, svg, mark.search-hit, .card-checks, .card-check-group, .memo-section, .memo-row")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) textNodes.push(n);

    for (const node of textNodes) {
      const val = node.nodeValue;
      regex.lastIndex = 0;
      if (!regex.test(val)) continue;
      regex.lastIndex = 0;

      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;
      while ((match = regex.exec(val)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(val.slice(lastIdx, match.index)));
        }
        const mark = document.createElement("mark");
        mark.className = "search-hit";
        mark.textContent = match[0];
        frag.appendChild(mark);
        lastIdx = match.index + match[0].length;
        if (match[0].length === 0) break;
      }
      if (lastIdx < val.length) {
        frag.appendChild(document.createTextNode(val.slice(lastIdx)));
      }
      if (node.parentNode) {
        node.parentNode.replaceChild(frag, node);
      }
    }
  }

  function renderCards() {
    const items = getFilteredItems();
    const secMeta = SECTION_META[ui.section] || SECTION_META.visual_atlas;

    if (ui.search.trim()) {
      dom.breadcrumb.textContent = `🔍 전체 검색 "${ui.search.trim()}" · ${items.length}개 항목`;
    } else {
      const catLabel = ui.category === "ALL" ? "전체 보기" : ui.category;
      dom.breadcrumb.textContent = `${secMeta.title} · ${catLabel} (${items.length}개)`;
    }

    dom.cardsContainer.classList.toggle("grid-two", ui.gridTwo);
    dom.toggleLayoutBtn.classList.toggle("active", ui.gridTwo);

    if (!items.length) {
      dom.cardsContainer.innerHTML = `
        <div class="empty-state">
          <h3>조건에 맞는 개념 카드가 없습니다.</h3>
          <p>검색어, 체크 필터, 또는 형광펜 필터를 해제해 보세요.</p>
        </div>
      `;
      return;
    }

    dom.cardsContainer.innerHTML = items.map(renderCard).join("");
    applySearchHighlights(dom.cardsContainer, ui.search);
  }

  function renderAll() {
    updateCountsAndLabels();
    renderSidebar();
    renderCards();
  }

  // Quick-Peek Drawer
  function openQuickPeek(itemId) {
    const item = ITEM_BY_ID.get(itemId);
    if (!item) return;
    ui.quickPeekId = itemId;
    const meta = SECTION_META[item._section] || SECTION_META.visual_atlas;
    dom.qpBadge.textContent = `${meta.short} · ${item.category || ""}`;
    dom.qpTitle.textContent = item.name || "";

    let bodyParts = [];
    bodyParts.push(renderVisualBlock(item));
    if (item.summary) {
      bodyParts.push(`<div class="summary-box">${escapeHtml(item.summary)}</div>`);
    }
    if (Array.isArray(item.keyPoints) && item.keyPoints.length) {
      bodyParts.push(`<div class="keypoints-box"><ul class="keypoints-list">${item.keyPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul></div>`);
    }
    if (Array.isArray(item.tables) && item.tables.length) {
      item.tables.forEach((tbl) => {
        bodyParts.push(`
          <div class="card-table-wrap">
            ${tbl.title ? `<div class="card-table-title">📊 ${escapeHtml(tbl.title)}</div>` : ""}
            <table class="card-table">
              <thead><tr>${(tbl.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
              <tbody>${(tbl.rows || []).map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        `);
      });
    }
    if (Array.isArray(item.matrix)) {
      item.matrix.forEach((r) => {
        bodyParts.push(`
          <div class="summary-box">
            <strong>📘 KP 12:</strong> ${escapeHtml(r.kp || "")}<br/><br/>
            <strong>💊 약제학:</strong> ${escapeHtml(r.pharm || "")}<br/><br/>
            <strong>🧬 생물약제:</strong> ${escapeHtml(r.bio || "")}
          </div>
        `);
      });
    }
    if (item.mnemonic) {
      bodyParts.push(`<div class="mnemonic-box"><strong>⚡ 암기:</strong> ${escapeHtml(item.mnemonic)}</div>`);
    }
    if (Array.isArray(item.mnemonics) && item.mnemonics.length) {
      bodyParts.push(`<div class="mnemonic-box">${item.mnemonics.map((m) => `<div><strong>${escapeHtml(m.drug)}:</strong> ${escapeHtml(m.note)} ${m.tip ? "👉 " + escapeHtml(m.tip) : ""}</div>`).join("")}</div>`);
    }

    dom.qpBody.innerHTML = bodyParts.join("");
    dom.quickPeek.hidden = false;
  }

  // Lightbox Zoom
  function openLightbox(zoomType, itemId, svgId) {
    const item = ITEM_BY_ID.get(itemId);
    if (!item) return;
    const meta = SECTION_META[item._section] || SECTION_META.visual_atlas;
    dom.lightboxTag.textContent = `${meta.title} · ${item.category || ""}`;
    dom.lightboxTitle.textContent = item.name || "도해 확대 보기";
    dom.lightboxCaption.textContent = item.mnemonic || item.imageAlt || item.summary || "";

    if (zoomType === "image" && item.image) {
      dom.lightboxStage.innerHTML = `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.name)}" />`;
    } else if (zoomType === "svg" && svgId && SVGS[svgId]) {
      const diag = SVGS[svgId];
      const svgMarkup = typeof diag === "string" ? diag : diag.svg;
      if (typeof diag === "object" && diag.title) dom.lightboxTitle.textContent = diag.title;
      if (typeof diag === "object" && diag.caption) dom.lightboxCaption.textContent = diag.caption;
      dom.lightboxStage.innerHTML = svgMarkup;
    } else {
      return;
    }

    dom.lightboxModal.hidden = false;
  }

  function closeLightbox() {
    dom.lightboxModal.hidden = true;
    dom.lightboxStage.innerHTML = "";
  }

  // Highlighter Logic
  let pendingSelection = null;

  function hideHlToolbar() {
    dom.hlToolbar.hidden = true;
    pendingSelection = null;
  }

  function handleTextSelection() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      hideHlToolbar();
      return;
    }
    const range = sel.getRangeAt(0);
    const rawText = range.toString();
    const text = rawText.trim();
    if (text.length < 2 || text.length > 260) {
      hideHlToolbar();
      return;
    }
    const startEl = range.startContainer.nodeType === 3 ? range.startContainer.parentElement : range.startContainer;
    const endEl = range.endContainer.nodeType === 3 ? range.endContainer.parentElement : range.endContainer;
    const card = startEl && startEl.closest ? startEl.closest(".concept-card") : null;
    if (!card || startEl.closest("input, textarea, button")) {
      hideHlToolbar();
      return;
    }

    const startZone = startEl.closest("[data-hl-zone]");
    const endZone = endEl && endEl.closest ? endEl.closest("[data-hl-zone]") : null;
    if (!startZone || startZone !== endZone) {
      hideHlToolbar();
      return;
    }

    // Compute exact character offsets within startZone.textContent
    const preRange = document.createRange();
    preRange.selectNodeContents(startZone);
    preRange.setEnd(range.startContainer, range.startOffset);
    const leadingSpaces = rawText.length - rawText.trimStart().length;
    const trailingSpaces = rawText.length - rawText.trimEnd().length;
    const start = preRange.toString().length + leadingSpaces;
    const end = start + rawText.length - leadingSpaces - trailingSpaces;
    if (end <= start) {
      hideHlToolbar();
      return;
    }

    const rect = range.getBoundingClientRect();
    pendingSelection = {
      itemId: card.dataset.id,
      zone: startZone.dataset.hlZone,
      start,
      end,
      text
    };
    dom.hlToolbar.style.left = `${Math.max(12, Math.min(window.innerWidth - 240, rect.left + rect.width / 2 - 110))}px`;
    dom.hlToolbar.style.top = `${Math.max(10, rect.top - 44)}px`;
    dom.hlToolbar.hidden = false;
  }

  function applyHighlight(color) {
    if (!pendingSelection) return;
    const { itemId, zone, start, end, text } = pendingSelection;
    if (!Array.isArray(userState.highlights[itemId])) {
      userState.highlights[itemId] = [];
    }
    // Replace only overlapping highlights within the exact same zone
    userState.highlights[itemId] = userState.highlights[itemId].filter((h) => {
      if (h.zone !== zone) return true;
      return h.end <= start || h.start >= end;
    });
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    userState.highlights[itemId].push({ id, zone, start, end, text, color });
    saveState();
    window.getSelection().removeAllRanges();
    hideHlToolbar();
    renderAll();
    showToast("형광펜이 저장되었습니다.");
  }

  function eraseSelectedHighlight() {
    if (!pendingSelection) return;
    const { itemId, zone, start, end, text } = pendingSelection;
    if (Array.isArray(userState.highlights[itemId])) {
      userState.highlights[itemId] = userState.highlights[itemId].filter((h) => {
        if (h.zone) {
          if (h.zone !== zone) return true;
          return h.end <= start || h.start >= end;
        }
        return !text.includes(h.text) && !h.text.includes(text);
      });
      if (userState.highlights[itemId].length === 0) delete userState.highlights[itemId];
      saveState();
      renderAll();
      showToast("형광펜이 삭제되었습니다.");
    }
    window.getSelection().removeAllRanges();
    hideHlToolbar();
  }

  // Event Bindings
  dom.mainTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    ui.section = btn.dataset.section;
    ui.category = "ALL";
    dom.mainTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderAll();
    document.getElementById("contentArea").scrollTop = 0;
  });

  dom.categoryList.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-item");
    if (!btn) return;
    ui.category = btn.dataset.cat;
    renderSidebar();
    renderCards();
    document.getElementById("contentArea").scrollTop = 0;
  });

  dom.collapseSidebarBtn.addEventListener("click", () => {
    dom.sidebar.classList.toggle("collapsed");
    dom.collapseSidebarBtn.textContent = dom.sidebar.classList.contains("collapsed") ? "▶" : "◀";
  });

  // Search
  dom.globalSearch.addEventListener("input", () => {
    ui.search = dom.globalSearch.value;
    dom.clearSearchBtn.hidden = !ui.search;
    renderCards();
  });

  dom.clearSearchBtn.addEventListener("click", () => {
    dom.globalSearch.value = "";
    ui.search = "";
    dom.clearSearchBtn.hidden = true;
    renderCards();
  });

  // Check filters
  document.querySelectorAll(".chk-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.checkFilter = btn.dataset.chk;
      document.querySelectorAll(".chk-filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderCards();
    });
  });

  // Study blind toggles
  dom.toggleHideSummary.addEventListener("click", () => {
    ui.hideSummary = !ui.hideSummary;
    document.body.classList.toggle("hide-summary", ui.hideSummary);
    dom.toggleHideSummary.classList.toggle("active", ui.hideSummary);
  });

  dom.toggleHideAnswers.addEventListener("click", () => {
    ui.hideAnswers = !ui.hideAnswers;
    document.body.classList.toggle("hide-answers", ui.hideAnswers);
    dom.toggleHideAnswers.classList.toggle("active", ui.hideAnswers);
  });

  dom.toggleHideNames.addEventListener("click", () => {
    ui.hideNames = !ui.hideNames;
    document.body.classList.toggle("hide-names", ui.hideNames);
    dom.toggleHideNames.classList.toggle("active", ui.hideNames);
  });

  dom.toggleHlFilter.addEventListener("click", () => {
    ui.hlOnly = !ui.hlOnly;
    dom.toggleHlFilter.classList.toggle("active", ui.hlOnly);
    renderCards();
  });

  dom.toggleLayoutBtn.addEventListener("click", () => {
    ui.gridTwo = !ui.gridTwo;
    renderCards();
  });

  dom.sortSelect.addEventListener("change", () => {
    ui.sort = dom.sortSelect.value;
    renderCards();
  });

  dom.expandAllBtn.addEventListener("click", () => {
    ui.expandAllQuestions = !ui.expandAllQuestions;
    dom.expandAllBtn.textContent = ui.expandAllQuestions ? "기출 모두 접기" : "기출 모두 펼치기";
    renderCards();
  });

  // Card delegation: Checks, Zoom, Cross-links, Question Toggle, Highlight Click, Blind Reveal
  function handleCardInteraction(e) {
    // 1. Check button
    const chkBtn = e.target.closest(".chk-btn");
    if (chkBtn) {
      const id = chkBtn.dataset.chkId;
      const slot = Number(chkBtn.dataset.chkSlot);
      const list = getChecks(id).slice();
      const idx = list.indexOf(slot);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(slot);
      if (list.length) userState.checks[id] = list;
      else delete userState.checks[id];
      saveState();
      renderAll();
      return;
    }

    // 2. Visual zoom (image or SVG)
    const visualBox = e.target.closest(".visual-box");
    if (visualBox) {
      openLightbox(visualBox.dataset.zoomType, visualBox.dataset.itemId, visualBox.dataset.svgId);
      return;
    }

    // 3. Cross-link chip
    const linkChip = e.target.closest(".link-chip");
    if (linkChip) {
      openQuickPeek(linkChip.dataset.peekId);
      return;
    }

    // 4. Question accordion toggle
    const qToggle = e.target.closest(".questions-toggle");
    if (qToggle) {
      const qId = qToggle.dataset.toggleQ;
      const listEl = document.getElementById(`qlist-${qId}`);
      if (listEl) {
        listEl.hidden = !listEl.hidden;
        const arrow = qToggle.querySelector(".q-arrow");
        if (arrow) arrow.textContent = listEl.hidden ? "▼" : "▲";
      }
      return;
    }

    // 5. Click on saved highlight to remove
    const mark = e.target.closest("mark.user-hl");
    if (mark) {
      const card = mark.closest(".concept-card");
      if (card) {
        const id = card.dataset.id;
        const hlId = mark.dataset.hlId;
        const hlText = mark.dataset.hlText;
        if (Array.isArray(userState.highlights[id])) {
          userState.highlights[id] = userState.highlights[id].filter((h) =>
            hlId ? h.id !== hlId : h.text !== hlText
          );
          if (userState.highlights[id].length === 0) delete userState.highlights[id];
          saveState();
          renderAll();
          showToast("형광펜을 지웠습니다.");
        }
      }
      return;
    }

    // 6. Click blurred element to reveal
    const blindEl = e.target.closest(".blind-summary, .blind-answer, .blind-name");
    if (blindEl && (ui.hideSummary || ui.hideAnswers || ui.hideNames)) {
      blindEl.classList.toggle("revealed");
    }
  }

  dom.cardsContainer.addEventListener("click", handleCardInteraction);
  dom.qpBody.addEventListener("click", handleCardInteraction);

  // Memo auto-save
  dom.cardsContainer.addEventListener("input", (e) => {
    const inp = e.target.closest(".memo-input");
    if (!inp) return;
    const id = inp.dataset.memoId;
    const val = inp.value.trim();
    if (val) userState.memos[id] = val;
    else delete userState.memos[id];
    saveState();
  });

  // Quick-Peek controls
  dom.qpCloseBtn.addEventListener("click", () => {
    dom.quickPeek.hidden = true;
    ui.quickPeekId = null;
  });

  dom.qpJumpBtn.addEventListener("click", () => {
    if (!ui.quickPeekId) return;
    const target = ITEM_BY_ID.get(ui.quickPeekId);
    if (!target) return;
    ui.section = target._section;
    ui.category = "ALL";
    ui.search = "";
    dom.globalSearch.value = "";
    dom.clearSearchBtn.hidden = true;
    dom.mainTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.section === ui.section));
    renderAll();
    const cardEl = dom.cardsContainer.querySelector(`.concept-card[data-id="${target.id}"]`);
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
      cardEl.style.boxShadow = "0 0 0 3px #0d9488";
      setTimeout(() => { cardEl.style.boxShadow = ""; }, 1600);
    }
  });

  // Lightbox controls
  dom.lightboxCloseBtn.addEventListener("click", closeLightbox);
  dom.lightboxModal.addEventListener("click", (e) => {
    if (e.target === dom.lightboxModal) closeLightbox();
  });

  // Label modal controls
  dom.editLabelsBtn.addEventListener("click", () => {
    dom.inputLabel1.value = userState.labels[1] || "";
    dom.inputLabel2.value = userState.labels[2] || "";
    dom.inputLabel3.value = userState.labels[3] || "";
    dom.labelModal.hidden = false;
  });

  dom.closeLabelModal.addEventListener("click", () => { dom.labelModal.hidden = true; });
  dom.labelModal.addEventListener("click", (e) => {
    if (e.target === dom.labelModal) dom.labelModal.hidden = true;
  });

  dom.resetLabelsBtn.addEventListener("click", () => {
    dom.inputLabel1.value = DEFAULT_LABELS[1];
    dom.inputLabel2.value = DEFAULT_LABELS[2];
    dom.inputLabel3.value = DEFAULT_LABELS[3];
  });

  dom.saveLabelsBtn.addEventListener("click", () => {
    userState.labels = {
      1: dom.inputLabel1.value.trim() || DEFAULT_LABELS[1],
      2: dom.inputLabel2.value.trim() || DEFAULT_LABELS[2],
      3: dom.inputLabel3.value.trim() || DEFAULT_LABELS[3]
    };
    saveState();
    dom.labelModal.hidden = true;
    renderAll();
    showToast("체크 라벨이 저장되었습니다.");
  });

  // Highlighter toolbar events
  document.addEventListener("mouseup", () => setTimeout(handleTextSelection, 10));
  dom.hlToolbar.addEventListener("mousedown", (e) => e.preventDefault());
  dom.hlToolbar.addEventListener("click", (e) => {
    const sw = e.target.closest(".hl-swatch");
    if (sw) {
      applyHighlight(sw.dataset.color);
      return;
    }
    if (e.target === dom.hlEraseSelectionBtn) {
      eraseSelectedHighlight();
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      dom.globalSearch.focus();
      dom.globalSearch.select();
      return;
    }
    if (e.key === "Escape") {
      if (!dom.lightboxModal.hidden) closeLightbox();
      else if (!dom.labelModal.hidden) dom.labelModal.hidden = true;
      else if (!dom.quickPeek.hidden) dom.quickPeek.hidden = true;
      hideHlToolbar();
      return;
    }
    if (pendingSelection && !dom.hlToolbar.hidden) {
      if (e.key === "1") { e.preventDefault(); applyHighlight("yellow"); }
      else if (e.key === "2") { e.preventDefault(); applyHighlight("green"); }
      else if (e.key === "3") { e.preventDefault(); applyHighlight("pink"); }
    }
  });

  // JSON Backup & Restore
  dom.exportDataBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(userState, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kp-pharm-master-note-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("체크·메모·형광펜 백업 파일이 다운로드되었습니다.");
  });

  dom.importDataBtn.addEventListener("click", () => dom.importFileInput.click());
  dom.importFileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        userState = {
          checks: parsed.checks || {},
          memos: parsed.memos || {},
          highlights: parsed.highlights || {},
          labels: Object.assign({}, DEFAULT_LABELS, parsed.labels || {})
        };
        saveState();
        renderAll();
        showToast("백업 데이터를 성공적으로 복원했습니다!");
      } catch (err) {
        showToast("올바른 JSON 백업 파일이 아닙니다.");
      }
      dom.importFileInput.value = "";
    };
    reader.readAsText(file);
  });

  // Card-only font scale control (keeps topbar & subtoolbar slim!)
  const FONT_SCALE_KEY = "kp_pharm_font_scale";
  let cardScale = parseFloat(localStorage.getItem(FONT_SCALE_KEY) || "1");
  if (isNaN(cardScale) || cardScale < 0.85 || cardScale > 1.5) cardScale = 1;

  function applyCardScale(scale) {
    cardScale = Math.round(Math.max(0.85, Math.min(1.5, scale)) * 100) / 100;
    document.documentElement.style.setProperty("--card-scale", String(cardScale));
    if (dom.fontResetBtn) dom.fontResetBtn.textContent = `${Math.round(cardScale * 100)}%`;
    try { localStorage.setItem(FONT_SCALE_KEY, String(cardScale)); } catch (e) {}
  }

  if (dom.fontDownBtn) dom.fontDownBtn.addEventListener("click", () => applyCardScale(cardScale - 0.1));
  if (dom.fontUpBtn) dom.fontUpBtn.addEventListener("click", () => applyCardScale(cardScale + 0.1));
  if (dom.fontResetBtn) dom.fontResetBtn.addEventListener("click", () => applyCardScale(1));
  applyCardScale(cardScale);

  // ===== View & Scroll Persistence (separate key so userState is untouched) =====
  const VIEW_STORAGE_KEY = "kp_pharm_master_note_view_v1";
  let viewSaveTimer = null;

  function saveViewState() {
    try {
      const contentEl = document.getElementById("contentArea");
      const sidebarEl = document.querySelector(".sidebar, #sidebar");
      const payload = {
        section: ui.section,
        category: ui.category,
        checkFilter: ui.checkFilter,
        hlOnly: ui.hlOnly,
        search: ui.search,
        sort: ui.sort,
        gridTwo: ui.gridTwo,
        expandAllQuestions: ui.expandAllQuestions,
        contentScroll: contentEl ? contentEl.scrollTop : 0,
        winScroll: window.scrollY || 0,
        sidebarScroll: sidebarEl ? sidebarEl.scrollTop : 0
      };
      localStorage.setItem(VIEW_STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function scheduleSaveViewState() {
    clearTimeout(viewSaveTimer);
    viewSaveTimer = setTimeout(saveViewState, 150);
  }

  function restoreViewState() {
    try {
      const raw = localStorage.getItem(VIEW_STORAGE_KEY);
      if (!raw) return null;
      const savedView = JSON.parse(raw);
      if (savedView.section && SECTION_META[savedView.section]) ui.section = savedView.section;
      if (typeof savedView.category === "string") ui.category = savedView.category;
      if (typeof savedView.checkFilter === "string") ui.checkFilter = savedView.checkFilter;
      if (typeof savedView.hlOnly === "boolean") ui.hlOnly = savedView.hlOnly;
      if (typeof savedView.search === "string") ui.search = savedView.search;
      if (typeof savedView.sort === "string") ui.sort = savedView.sort;
      if (typeof savedView.gridTwo === "boolean") ui.gridTwo = savedView.gridTwo;
      if (typeof savedView.expandAllQuestions === "boolean") ui.expandAllQuestions = savedView.expandAllQuestions;

      if (dom.mainTabs) {
        dom.mainTabs.querySelectorAll(".tab-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.section === ui.section)
        );
      }
      document.querySelectorAll(".chk-filter-btn").forEach((b) =>
        b.classList.toggle("active", b.dataset.chk === ui.checkFilter)
      );
      if (dom.globalSearch) dom.globalSearch.value = ui.search || "";
      if (dom.sortSelect) dom.sortSelect.value = ui.sort || "default";
      if (dom.hlOnlyToggle) dom.hlOnlyToggle.checked = !!ui.hlOnly;
      return savedView;
    } catch (e) {
      return null;
    }
  }

  // Initial Render
  const restoredView = restoreViewState();
  renderAll();

  if (restoredView) {
    const applySavedScroll = () => {
      const contentEl = document.getElementById("contentArea");
      const sidebarEl = document.querySelector(".sidebar, #sidebar");
      if (contentEl && typeof restoredView.contentScroll === "number") {
        contentEl.scrollTop = restoredView.contentScroll;
      }
      if (sidebarEl && typeof restoredView.sidebarScroll === "number") {
        sidebarEl.scrollTop = restoredView.sidebarScroll;
      }
      if (typeof restoredView.winScroll === "number" && restoredView.winScroll > 0) {
        window.scrollTo(0, restoredView.winScroll);
      }
    };
    requestAnimationFrame(() => {
      applySavedScroll();
      setTimeout(applySavedScroll, 100);
    });
  }

  const contentAreaForPersist = document.getElementById("contentArea");
  if (contentAreaForPersist) contentAreaForPersist.addEventListener("scroll", scheduleSaveViewState, { passive: true });
  const sidebarForPersist = document.querySelector(".sidebar, #sidebar");
  if (sidebarForPersist) sidebarForPersist.addEventListener("scroll", scheduleSaveViewState, { passive: true });
  window.addEventListener("scroll", scheduleSaveViewState, { passive: true });
  document.addEventListener("click", scheduleSaveViewState, { passive: true });
  document.addEventListener("input", scheduleSaveViewState, { passive: true });
  document.addEventListener("change", scheduleSaveViewState, { passive: true });
  window.addEventListener("beforeunload", saveViewState);
  window.addEventListener("pagehide", saveViewState);
})();
