// ICSE Class 10 (2027) Compiled Papers — Pure Vanilla JS App (No Build Step)
(function () {
  "use strict";

  const OPTION_LETTERS = ["a", "b", "c", "d", "e"];
  const ROMAN_ORDER = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10 };

  const SELF_MARKS_KEY = "icse_papers_self_marks_v1";

  function loadSelfMarks() {
    try {
      const raw = localStorage.getItem(SELF_MARKS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveSelfMarks(marks) {
    try {
      localStorage.setItem(SELF_MARKS_KEY, JSON.stringify(marks));
    } catch {
      /* ignore storage errors */
    }
  }

  let poolLoadPromise = null;
  function ensurePoolLoaded() {
    if (window.ICSE_RESHUFFLE_POOL) return Promise.resolve();
    if (poolLoadPromise) return poolLoadPromise;
    poolLoadPromise = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "data/reshuffle-pool.js";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
    return poolLoadPromise;
  }

  const state = {
    view: "papers",
    subject: "history",
    setIndex: 0,
    sourceFilter: "all",
    allAnswersOpen: false,
    mcqChoices: {}, // key -> chosen option index
    selfMarks: loadSelfMarks(), // subpartKey -> awarded numeric mark
    openAnswers: {}, // key -> boolean
    searchInitialized: false,
    generatedPapers: {}, // subjectId -> { paperSet, report }
    generationCounts: {}, // subjectId -> number
    timer: {
      secondsLeft: 120 * 60,
      running: false,
      readingMode: false,
      intervalId: null
    }
  };

  // DOM Elements
  const el = {
    navTabs: document.querySelectorAll(".nav-tab"),
    themeToggle: document.getElementById("theme-toggle"),
    views: {
      papers: document.getElementById("view-papers"),
      search: document.getElementById("view-search"),
      archive: document.getElementById("view-archive"),
      rules: document.getElementById("view-rules")
    },
    subjectBtns: document.querySelectorAll(".subject-btn"),
    englishNote: document.getElementById("english-note"),
    setSwitcher: document.getElementById("set-switcher"),
    sourceFilter: document.getElementById("source-filter"),
    mcqScoreChip: document.getElementById("mcq-score-chip"),
    totalScoreChip: document.getElementById("total-score-chip"),
    timerDisplay: document.getElementById("timer-display"),
    timerToggle: document.getElementById("timer-toggle"),
    timerReading: document.getElementById("timer-reading"),
    timerReset: document.getElementById("timer-reset"),
    refreshBtn: document.getElementById("refresh-paper"),
    toggleAllBtn: document.getElementById("toggle-all-answers"),
    jsonPaperLink: document.getElementById("json-paper-link"),
    printBtn: document.getElementById("print-paper"),
    printKeyBtn: document.getElementById("print-key"),
    paperContainer: document.getElementById("paper-container"),
    searchContainer: document.getElementById("search-container"),
    archiveContainer: document.getElementById("archive-container"),
    rulesContainer: document.getElementById("rules-container")
  };

  // Helpers
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function matchesFilter(yearGroup) {
    const filter = state.sourceFilter;
    if (filter === "all") return true;
    const yg = String(yearGroup || "").trim();
    if (filter === "2024") {
      const n = parseInt(yg, 10);
      return !isNaN(n) && n <= 2024;
    }
    return yg === filter;
  }

  function yearChipClass(yearGroup) {
    const yg = String(yearGroup || "");
    if (yg === "2027") return "tag-chip year-2027";
    if (yg === "2026") return "tag-chip year-2026";
    return "tag-chip";
  }

  function romanSortKey(label) {
    const m = String(label || "").toLowerCase().match(/\((i|ii|iii|iv|v|vi|vii|viii|ix|x)\)/);
    if (!m) return 99;
    return ROMAN_ORDER[m[1]] || 99;
  }

  function formatSeconds(sec) {
    const s = Math.max(0, sec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    return [h, m, rem].map((v) => String(v).padStart(2, "0")).join(":");
  }

  function getCurrentPaper() {
    return (window.ICSE_PAPERS && window.ICSE_PAPERS[state.subject]) || null;
  }

  function getCurrentSet() {
    const gen = state.generatedPapers[state.subject];
    if (gen && gen.paperSet) return gen.paperSet;
    const paper = getCurrentPaper();
    if (!paper || !paper.sets || !paper.sets.length) return null;
    if (state.setIndex >= paper.sets.length) state.setIndex = 0;
    return paper.sets[state.setIndex];
  }

  // Timer Logic
  function stopTimerInterval() {
    if (state.timer.intervalId !== null) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.running = false;
  }

  function resetTimer(readingMode) {
    stopTimerInterval();
    const paper = getCurrentPaper();
    const mins = readingMode ? 15 : (paper ? paper.durationMinutes : 120);
    state.timer.readingMode = !!readingMode;
    state.timer.secondsLeft = mins * 60;
    updateTimerDisplay();
  }

  function toggleTimer() {
    if (state.timer.running) {
      stopTimerInterval();
      updateTimerDisplay();
      return;
    }
    if (state.timer.secondsLeft <= 0) {
      resetTimer(state.timer.readingMode);
    }
    state.timer.running = true;
    state.timer.intervalId = setInterval(() => {
      state.timer.secondsLeft -= 1;
      if (state.timer.secondsLeft <= 0) {
        state.timer.secondsLeft = 0;
        stopTimerInterval();
      }
      updateTimerDisplay();
    }, 1000);
    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    el.timerDisplay.textContent = formatSeconds(state.timer.secondsLeft);
    el.timerDisplay.classList.toggle("reading", state.timer.readingMode && state.timer.secondsLeft > 300);
    el.timerDisplay.classList.toggle("urgent", state.timer.secondsLeft <= 300 && state.timer.secondsLeft >= 0);
    el.timerToggle.textContent = state.timer.running ? "Pause" : (state.timer.secondsLeft === 0 ? "Restart" : "Start");
    el.timerReading.textContent = state.timer.readingMode ? "Exam Time" : "15m Read";
  }

  // Render Reusable Blocks
  function renderTable(table) {
    if (!table || !table.headers || !table.rows) return "";
    const headHtml = table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
    const rowsHtml = table.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
      .join("");
    const cap = table.caption ? `<p class="table-caption">${escapeHtml(table.caption)}</p>` : "";
    return `
      <div class="paper-table-scroll">
        <table class="paper-table">
          <thead><tr>${headHtml}</tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      ${cap}
    `;
  }

  function renderDiagram(diagram) {
    if (!diagram) return "";
    // Support either raw SVG string or { svg, caption }
    if (typeof diagram === "string") {
      return `<div class="diagram-box">${diagram}</div>`;
    }
    const cap = diagram.caption ? `<div class="diagram-caption">${escapeHtml(diagram.caption)}</div>` : "";
    return `<div class="diagram-box">${diagram.svg || ""}${cap}</div>`;
  }

  function renderAnswerPanel(key, answerText, labelText, answerHtml, answerDiagramSvg) {
    const isOpen = state.allAnswersOpen || !!state.openAnswers[key];
    const hasRich = !!answerHtml;
    const body = hasRich ? answerHtml : escapeHtml(answerText);
    const diag = answerDiagramSvg ? renderDiagram(answerDiagramSvg) : "";
    return `
      <button class="ans-toggle-btn" type="button" data-answer-key="${escapeHtml(key)}" aria-expanded="${isOpen}">
        ${isOpen ? "Hide Answer" : "Show Answer"}
      </button>
      <div class="answer-panel ${hasRich ? "rich-html " : ""}${isOpen ? "open" : ""}" id="ans-${escapeHtml(key)}">
        <span class="answer-label">${escapeHtml(labelText || "Marking Scheme / Model Answer")}</span>
        ${body}
        ${diag}
      </div>
    `;
  }

  function renderMcqItem(item, itemKey) {
    const chosen = Object.prototype.hasOwnProperty.call(state.mcqChoices, itemKey)
      ? state.mcqChoices[itemKey]
      : null;
    const isLongOptions = item.options.some((o) => String(o).length > 48);
    const optsHtml = item.options
      .map((opt, oi) => {
        const cls = ["mcq-option"];
        if (chosen !== null) {
          if (oi === item.correct) cls.push("correct");
          else if (oi === chosen) cls.push("wrong");
        }
        const optContent =
          item.optionsHtml && item.optionsHtml[oi] !== undefined
            ? item.optionsHtml[oi]
            : escapeHtml(opt);
        return `
          <button
            type="button"
            class="${cls.join(" ")}"
            data-mcq-key="${escapeHtml(itemKey)}"
            data-opt-idx="${oi}"
            data-correct-idx="${item.correct}"
            aria-pressed="${chosen === oi}"
          >
            <span class="opt-letter">(${OPTION_LETTERS[oi] || oi + 1})</span>
            <span class="opt-body">${optContent}</span>
          </button>
        `;
      })
      .join("");

    const yearBadge = item.source
      ? `<span class="${yearChipClass(item.yearGroup)}">${escapeHtml(item.source)}</span>`
      : "";
    const compBadge = item.competency
      ? `<span class="tag-chip comp">${escapeHtml(item.competency)}</span>`
      : "";
    const marksTag = item.marks ? `<span class="marks-bracket">[${item.marks}]</span>` : "";
    const textContent = item.textHtml ? item.textHtml : escapeHtml(item.text);

    return `
      <div class="mcq-item" data-year="${escapeHtml(item.yearGroup || "")}">
        <div class="mcq-item-head">
          <div class="mcq-item-text"><span class="subpart-label">${escapeHtml(item.sub || "")}</span> ${textContent}</div>
          <div class="mcq-item-meta">${yearBadge}${compBadge}${marksTag}</div>
        </div>
        ${item.table ? renderTable(item.table) : ""}
        ${item.diagramSvg ? renderDiagram(item.diagramSvg) : ""}
        <div class="mcq-list ${isLongOptions ? "single-col" : ""}">${optsHtml}</div>
        ${item.answer || item.answerHtml ? renderAnswerPanel(itemKey, item.answer, "Correct Option & Explanation", item.answerHtml, item.answerDiagramSvg) : ""}
      </div>
    `;
  }

  function renderSubpart(sp, spKey) {
    const marksVal = typeof sp.marks === "number" ? sp.marks : parseInt(sp.marks, 10);
    const hasNumMarks = !isNaN(marksVal) && marksVal > 0;
    const saved = Object.prototype.hasOwnProperty.call(state.selfMarks, spKey)
      ? state.selfMarks[spKey]
      : "";
    let gradeSelect = "";
    if (hasNumMarks) {
      const opts = ['<option value="">—</option>'];
      for (let m = 0; m <= marksVal; m += 1) {
        const sel = saved !== "" && Number(saved) === m ? " selected" : "";
        opts.push(`<option value="${m}"${sel}>${m}/${marksVal}</option>`);
      }
      gradeSelect = `<label class="self-grade-wrap" title="Self-grade your answer for this subpart"><span class="self-grade-lbl">Score:</span><select class="self-grade-select" data-grade-key="${escapeHtml(spKey)}">${opts.join("")}</select></label>`;
    }
    const marksTag = sp.marks !== undefined ? `<span class="marks-bracket">[${sp.marks}]</span>` : "";
    const textContent = sp.textHtml ? sp.textHtml : escapeHtml(sp.text);
    return `
      <div class="subpart">
        <div class="subpart-head">
          <div class="subpart-text ${sp.textHtml ? "rich-html" : ""}"><span class="subpart-label">${escapeHtml(sp.label || "")}</span> ${textContent}</div>
          <div class="subpart-meta">${gradeSelect}${marksTag}</div>
        </div>
        ${sp.table ? renderTable(sp.table) : ""}
        ${sp.diagramSvg ? renderDiagram(sp.diagramSvg) : ""}
        ${sp.answer || sp.answerHtml ? renderAnswerPanel(spKey, sp.answer, "Model Answer / Marking Points", sp.answerHtml, sp.answerDiagramSvg) : ""}
      </div>
    `;
  }

  function updateMcqScoreChip() {
    const paper = getCurrentPaper();
    const set = getCurrentSet();
    if (!paper || !set) {
      el.mcqScoreChip.classList.add("hidden");
      if (el.totalScoreChip) el.totalScoreChip.classList.add("hidden");
      return;
    }

    let total = 0;
    let answered = 0;
    let correct = 0;
    let gradedPoints = 0;
    let gradedCount = 0;

    set.sections.forEach((sec, sIdx) => {
      sec.questions.forEach((q, qIdx) => {
        const list = q.items || q.mcqItems || [];
        list.forEach((item, iIdx) => {
          if (!matchesFilter(item.yearGroup || q.yearGroup)) return;
          const key = `${paper.id}_${set.setId}_${sIdx}_${qIdx}_m${iIdx}`;
          total += 1;
          if (Object.prototype.hasOwnProperty.call(state.mcqChoices, key)) {
            answered += 1;
            if (state.mcqChoices[key] === item.correct) correct += 1;
          }
        });
        const sps = q.subparts || [];
        sps.forEach((sp, spIdx) => {
          const spKey = `${paper.id}_${set.setId}_${sIdx}_${qIdx}_s${spIdx}`;
          if (Object.prototype.hasOwnProperty.call(state.selfMarks, spKey)) {
            const val = Number(state.selfMarks[spKey]);
            if (!isNaN(val)) {
              gradedPoints += val;
              gradedCount += 1;
            }
          }
        });
      });
    });

    if (total === 0) {
      el.mcqScoreChip.classList.add("hidden");
    } else {
      el.mcqScoreChip.classList.remove("hidden");
      el.mcqScoreChip.textContent =
        answered > 0
          ? `MCQs: ${correct} / ${total} (${answered} tried)`
          : `MCQs: 0 / ${total}`;
    }

    if (el.totalScoreChip) {
      const maxMarks = paper.totalMarks || 80;
      const combined = correct + gradedPoints;
      if (answered > 0 || gradedCount > 0) {
        const pct = Math.round((combined / maxMarks) * 100);
        el.totalScoreChip.classList.remove("hidden");
        el.totalScoreChip.textContent = `Total: ${combined} / ${maxMarks} (${pct}%)`;
      } else {
        el.totalScoreChip.classList.add("hidden");
      }
    }
  }

  // Render Active Paper
  function renderPaper() {
    const paper = getCurrentPaper();
    const set = getCurrentSet();

    // Active subject button state
    el.subjectBtns.forEach((btn) => {
      const isActive = btn.dataset.subject === state.subject;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      if (isActive && typeof btn.scrollIntoView === "function" && window.innerWidth <= 640) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });

    // English explanatory note
    const showEnglishNote = state.subject === "english-lang" || state.subject === "english-lit";
    el.englishNote.classList.toggle("hidden", !showEnglishNote);

    // Direct JSON link for LLM use
    if (el.jsonPaperLink) {
      el.jsonPaperLink.href = `json/${state.subject}.json`;
    }

    // Hindi typography mode
    el.paperContainer.classList.toggle("hindi-mode", state.subject === "hindi");

    // Set switcher
    if (paper && paper.sets && paper.sets.length > 1) {
      el.setSwitcher.classList.remove("hidden");
      el.setSwitcher.innerHTML = paper.sets
        .map(
          (s, idx) =>
            `<button type="button" class="set-btn ${idx === state.setIndex ? "active" : ""}" data-set-idx="${idx}">${escapeHtml(s.label)}</button>`
        )
        .join("");
    } else {
      el.setSwitcher.classList.add("hidden");
      el.setSwitcher.innerHTML = "";
    }

    el.toggleAllBtn.textContent = state.allAnswersOpen ? "Hide All Answers" : "Show All Answers";

    if (!paper || !set) {
      el.paperContainer.innerHTML = `<div class="filter-empty"><p>Paper data could not be loaded.</p></div>`;
      return;
    }

    const durationLabel = `${paper.durationMinutes / 60} Hours (+ 15 min reading time)`;
    const specClass = paper.hasOfficial2027Specimen
      ? "specimen-status-line official"
      : "specimen-status-line";

    const instructionsHtml = (paper.instructions || [])
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    const patternHtml = (paper.patternSummary || [])
      .map(
        (p) => `
          <div class="pattern-cell">
            <div class="pattern-cell-label">${escapeHtml(p.label)}</div>
            <div class="pattern-cell-val">${escapeHtml(p.value)}</div>
            <div class="pattern-cell-desc">${escapeHtml(p.desc)}</div>
          </div>
        `
      )
      .join("");

    let renderedQuestionsTotal = 0;

    const sectionsHtml = set.sections
      .map((sec, sIdx) => {
        const qBlocks = sec.questions
          .map((q, qIdx) => {
            let innerHtml = "";
            let visible = false;

            if (q.type === "mcq-group") {
              const items = (q.items || []).filter((item) =>
                matchesFilter(item.yearGroup || q.yearGroup)
              );
              if (items.length > 0) {
                visible = true;
                innerHtml = (q.items || [])
                  .map((item, iIdx) => {
                    if (!matchesFilter(item.yearGroup || q.yearGroup)) return "";
                    const key = `${paper.id}_${set.setId}_${sIdx}_${qIdx}_m${iIdx}`;
                    return renderMcqItem(item, key);
                  })
                  .join("");
              }
            } else if (q.type === "mixed-subparts") {
              const mcqMatches = (q.mcqItems || []).some((m) =>
                matchesFilter(m.yearGroup || q.yearGroup)
              );
              const qMatches = matchesFilter(q.yearGroup);
              if (qMatches || mcqMatches) {
                visible = true;
                // Merge mcqItems and subparts in Roman numeral sequence so Q4 & Q5 read naturally
                const entries = [];
                (q.mcqItems || []).forEach((m, iIdx) => {
                  if (qMatches || matchesFilter(m.yearGroup || q.yearGroup)) {
                    const key = `${paper.id}_${set.setId}_${sIdx}_${qIdx}_m${iIdx}`;
                    entries.push({
                      rank: romanSortKey(m.sub),
                      seq: iIdx,
                      html: renderMcqItem(m, key)
                    });
                  }
                });
                if (qMatches) {
                  (q.subparts || []).forEach((sp, spIdx) => {
                    const key = `${paper.id}_${set.setId}_${sIdx}_${qIdx}_s${spIdx}`;
                    entries.push({
                      rank: romanSortKey(sp.label),
                      seq: 100 + spIdx,
                      html: renderSubpart(sp, key)
                    });
                  });
                }
                entries.sort((a, b) => a.rank - b.rank || a.seq - b.seq);
                innerHtml = entries.map((e) => e.html).join("");
              }
            } else {
              // subparts
              if (matchesFilter(q.yearGroup)) {
                visible = true;
                innerHtml = (q.subparts || [])
                  .map((sp, spIdx) => {
                    const key = `${paper.id}_${set.setId}_${sIdx}_${qIdx}_s${spIdx}`;
                    return renderSubpart(sp, key);
                  })
                  .join("");
              }
            }

            if (!visible) return "";
            renderedQuestionsTotal += 1;

            const extractHtml = q.extract
              ? `<div class="extract-box">${escapeHtml(q.extract)}${q.extractSource ? `<span class="extract-source">— ${escapeHtml(q.extractSource)}</span>` : ""}</div>`
              : "";

            return `
              <div class="question-block">
                <div class="q-header">
                  <div class="q-title-wrap">
                    <span class="q-num">${escapeHtml(q.num)}</span>
                    <span class="q-stem">${escapeHtml(q.stem)}</span>
                  </div>
                  <div class="q-right-meta">
                    ${q.source ? `<span class="${yearChipClass(q.yearGroup)}">${escapeHtml(q.source)}</span>` : ""}
                    ${q.competency ? `<span class="tag-chip comp">${escapeHtml(q.competency)}</span>` : ""}
                    <span class="marks-bracket">[${q.marks}]</span>
                  </div>
                </div>
                ${extractHtml}
                ${q.table ? renderTable(q.table) : ""}
                ${q.diagramSvg ? renderDiagram(q.diagramSvg) : ""}
                <div class="q-body">${innerHtml}</div>
              </div>
            `;
          })
          .join("");

        if (!qBlocks.trim()) return "";

        return `
          <section class="paper-section">
            <div class="section-heading">
              <h3>${escapeHtml(sec.title)}</h3>
              ${sec.subtitle ? `<p>${escapeHtml(sec.subtitle)}</p>` : ""}
            </div>
            ${qBlocks}
          </section>
        `;
      })
      .join("");

    const emptyNotice =
      renderedQuestionsTotal === 0
        ? `
          <div class="filter-empty">
            <p><strong>No questions match this source filter</strong> for ${escapeHtml(paper.name)}. ${
              state.sourceFilter === "2027" && !paper.hasOfficial2027Specimen
                ? "CISCE did not publish a new 2027 specimen paper for this subject — the 2026 pattern applies."
                : "Try viewing all sources to see the complete compiled paper."
            }</p>
            <button type="button" class="tool-btn secondary" id="clear-filter-btn">Show All Sources</button>
          </div>
        `
        : "";

    const auditHtml =
      paper.auditTable && paper.auditTable.headers && paper.auditTable.rows
        ? `
          <section class="paper-section audit-section">
            <div class="section-heading">
              <h3>${escapeHtml(paper.auditTable.title || "Syllabus Audit")}</h3>
              ${paper.auditTable.caption ? `<p>${escapeHtml(paper.auditTable.caption)}</p>` : ""}
            </div>
            ${renderTable({
              headers: paper.auditTable.headers,
              rows: paper.auditTable.rows
            })}
          </section>
        `
        : "";

    const activeGen = state.generatedPapers[state.subject];
    const genBannerHtml =
      activeGen && activeGen.report
        ? (() => {
            const r = activeGen.report;
            const yearsTxt = r.yearsUsed && r.yearsUsed.length ? r.yearsUsed.join(", ") : "2023–2027";
            const trimTxt =
              r.trimmedItems.length > 0
                ? `Cut ${r.trimmedItems.length} out-of-syllabus item${r.trimmedItems.length === 1 ? "" : "s"} & replaced ${r.replacedCount} to keep exactly ${r.targetMarks} marks`
                : `0 out-of-syllabus items found in pool · Exact ${r.targetMarks} / ${r.targetMarks} marks preserved`;
            const poolNote = r.totalMcqPool > 0 ? ` · ${r.totalMcqPool}-MCQ pool` : "";
            return `
              <div class="gen-banner" role="status">
                <div class="gen-banner-info">
                  <div class="gen-banner-title">
                    Refreshed Paper #${r.generationNumber}
                    <span class="gen-badge">Seed ${escapeHtml(r.seedHex)}</span>
                    <span class="gen-badge">${r.attemptedMarks} / ${r.targetMarks} Marks</span>
                    <span class="gen-badge">${escapeHtml(r.windowLabel)}</span>
                  </div>
                  <div class="gen-banner-meta">
                    Blended from years: <strong>${escapeHtml(yearsTxt)}</strong>${escapeHtml(poolNote)} · ${escapeHtml(trimTxt)}
                  </div>
                  ${
                    r.minorChangesCut && r.minorChangesCut.length
                      ? `<div class="gen-banner-cuts"><strong>2027 Guardrails:</strong> ${escapeHtml(r.minorChangesCut.slice(0, 3).join(" · "))}</div>`
                      : ""
                  }
                </div>
                <button type="button" class="tool-btn secondary" id="restore-original-btn">Restore Original</button>
              </div>
            `;
          })()
        : "";

    el.paperContainer.innerHTML = `
      <header class="paper-masthead">
        <p class="masthead-kicker">ICSE Class 10 · 2027 Board Examination Practice · ${escapeHtml(set.label)}</p>
        <h2 class="masthead-title">${escapeHtml(paper.name)}</h2>
        <p class="masthead-code">${escapeHtml(paper.code)} · ${escapeHtml(paper.examDate)}</p>
        <div class="masthead-meta-row">
          <span>Maximum Marks: ${paper.maxMarks}</span>
          <span>Time Allowed: ${escapeHtml(durationLabel)}</span>
        </div>
        <div class="${specClass}">${escapeHtml(paper.specimenNote)}</div>
      </header>

      ${genBannerHtml}

      <div class="instructions-box">
        <h3>General Instructions</h3>
        <ul>${instructionsHtml}</ul>
      </div>

      <div class="pattern-strip" aria-label="Paper blueprint breakdown">${patternHtml}</div>

      ${set.subtitle ? `<p class="table-caption" style="margin-top:-12px;margin-bottom:14px;">${escapeHtml(set.subtitle)}</p>` : ""}

      ${sectionsHtml}
      ${emptyNotice}
      ${auditHtml}
    `;

    const restoreBtn = document.getElementById("restore-original-btn");
    if (restoreBtn) {
      restoreBtn.addEventListener("click", () => {
        delete state.generatedPapers[state.subject];
        state.allAnswersOpen = false;
        renderPaper();
      });
    }

    const clearBtn = document.getElementById("clear-filter-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.sourceFilter = "all";
        el.sourceFilter.value = "all";
        renderPaper();
      });
    }

    updateMcqScoreChip();
  }

  // Render Archive View (2027 Specimen & Past 10 Years)
  function renderArchive() {
    const meta = window.ICSE_META;
    if (!meta) return;

    const rowsHtml = meta.subjects
      .map((s) => {
        const badge = s.has2027Specimen
          ? `<span class="status-pill yes">Released (2027)</span>`
          : `<span class="status-pill no">No 2027 Specimen</span>`;
        const linksHtml = s.officialLinks
          .map(
            (l) =>
              `<a class="ext-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
          )
          .join("<br />");

        return `
          <tr>
            <td>
              <strong>${escapeHtml(s.name)}</strong><br />
              <span style="font-size:12px;color:var(--ink-muted);">${escapeHtml(s.code)} · ${escapeHtml(s.group)}</span>
            </td>
            <td style="white-space:nowrap;">${escapeHtml(s.examDate)}<br /><span style="font-size:12px;color:var(--ink-muted);">${escapeHtml(s.duration)}</span></td>
            <td>${badge}<br /><span style="font-size:12px;color:var(--ink-muted);">${escapeHtml(s.specimenStatus)}</span></td>
            <td style="font-size:12.5px;">${escapeHtml(s.pattern)}</td>
            <td style="font-size:12.5px;line-height:1.8;">${linksHtml}</td>
          </tr>
        `;
      })
      .join("");

    const portalsHtml = meta.archivePortals
      .map(
        (p) => `
          <div class="link-item">
            <h4>${escapeHtml(p.name)}</h4>
            <p>${escapeHtml(p.desc)}</p>
            <div class="link-row">
              ${p.links
                .map(
                  (l) =>
                    `<a class="ext-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} →</a>`
                )
                .join("")}
            </div>
          </div>
        `
      )
      .join("");

    el.archiveContainer.innerHTML = `
      <div class="card">
        <h3>Official 2027 Specimen Status &amp; Timetable</h3>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Subject &amp; Code</th>
                <th>2027 Exam Date</th>
                <th>2027 Specimen Status</th>
                <th>Paper Pattern</th>
                <th>Verified Links</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>About the Past 10 Years (2016–2026)</h3>
        <p style="margin:0 0 14px;font-size:14px;color:var(--ink);">${escapeHtml(meta.past10YearsNote)}</p>
        <div class="links-grid">${portalsHtml}</div>
      </div>
    `;
  }

  // Render Pattern & Rules View
  function renderRules() {
    const meta = window.ICSE_META;
    if (!meta || !meta.circular) return;
    const c = meta.circular;

    el.rulesContainer.innerHTML = `
      <div class="rules-grid">
        <div class="card">
          <h3>CISCE 2027 Circular ${escapeHtml(c.id)}</h3>
          <ul class="rule-list">
            <li><strong>Issued:</strong> ${escapeHtml(c.date)} · Timetable published ${escapeHtml(c.timetableDate)}.</li>
            <li><strong>Exam Window:</strong> ${escapeHtml(c.examWindow)}.</li>
            <li><strong>Start Time:</strong> ${escapeHtml(c.startTime)}.</li>
            <li><strong>Higher-Order Weightage:</strong> ${escapeHtml(c.competencyRule)}</li>
            <li><strong>Unchanged Subjects:</strong> Economics (641), Hindi (051), and Physical Education (721) follow the 2026 blueprint with no fresh 2027 specimen PDF.</li>
          </ul>
        </div>

        <div class="card">
          <h3>15-Minute Reading Time Strategy</h3>
          <ul class="rule-list">
            <li>Writing is strictly prohibited from <strong>10:00 AM to 10:15 AM</strong>. Use a calm scan rather than rushing straight to Q1.</li>
            <li>Lock in your optional choices immediately (e.g., 2 Civics + 3 History; 5 of 9 Geography chapters; 4 of 6 Economics; 2 PE games).</li>
            <li>For English Literature &amp; Hindi, choose the exact prose/poem extracts where you remember textual quotes and character motivations best.</li>
            <li>For English Language Q1, shortlist one composition topic early so your mind builds a beginning, climax, and ending before writing starts.</li>
          </ul>
        </div>

        <div class="card">
          <h3>ICSE Best-of-5 &amp; English Scoring Rule</h3>
          <ul class="rule-list">
            <li><strong>English is compulsory</strong> in your final percentage — it averages <em>English Language (Paper 1)</em> and <em>Literature in English (Paper 2)</em>.</li>
            <li>Your aggregate percentage is calculated from <strong>English + Best 4 other subjects</strong> (5 subjects total).</li>
            <li><strong>History &amp; Civics (501) + Geography (502)</strong> are averaged together as a single H.C.G. subject out of 100.</li>
            <li>Minimum pass mark is <strong>33%</strong> in each subject (Theory + Internal Assessment combined).</li>
          </ul>
        </div>

        <div class="card">
          <h3>Time Budgets &amp; Word Limits</h3>
          <ul class="rule-list">
            <li><strong>English Language (2 hrs):</strong> Q1 Essay ≤30m (300–350w) · Q2 Letter ≤20m · Q3 Notice + Email 15m · Q4 Passage + 50w Grid Summary 30m · Q5 Grammar 20m · 5m review.</li>
            <li><strong>Geography (2 hrs):</strong> Keep Part I (Topo + Map + MCQs) under 40 min so each Part II question gets ~15 min. Remember <strong>2027 Q2 = 6 mark + 4 identify</strong> directly on the map sheet.</li>
            <li><strong>Hindi (3 hrs):</strong> Essay (~250w) 35m · Letter (~120w) 20m · Unseen Passage 25m · Grammar 10m · Literature (4 × 10m from 2 books ONLY) 80m · 10m proofread.</li>
            <li><strong>History / Economics / PE (2 hrs):</strong> Finish compulsory MCQs + short Qs inside 40–45 min to leave full breathing room for structured answers and diagrams.</li>
          </ul>
        </div>
      </div>
    `;
  }

  function syncUrlParams() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("view", state.view);
      if (state.view === "papers") {
        url.searchParams.set("subject", state.subject);
        if (state.setIndex > 0) url.searchParams.set("set", String(state.setIndex));
        else url.searchParams.delete("set");
        if (state.sourceFilter !== "all") url.searchParams.set("year", state.sourceFilter);
        else url.searchParams.delete("year");
      }
      history.replaceState(null, "", url.toString());
    } catch {
      /* ignore URL errors on file:// */
    }
  }

  function updateThemeButton() {
    if (!el.themeToggle) return;
    const isDark = document.documentElement.classList.contains("dark");
    el.themeToggle.textContent = isDark ? "☀️" : "🌙";
    el.themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  }

  function initSearchLazy() {
    if (state.searchInitialized || !el.searchContainer || !window.ICSESearch) return;
    el.searchContainer.innerHTML = `<div class="card search-empty"><p>Loading board &amp; specimen question bank…</p></div>`;
    ensurePoolLoaded().then(() => {
      if (state.searchInitialized) return;
      state.searchInitialized = true;
      window.ICSESearch.renderSearchView(el.searchContainer, {
        onJumpToPaper(subjectId, setIdx) {
          state.view = "papers";
          state.subject = subjectId;
          state.setIndex = setIdx || 0;
          delete state.generatedPapers[subjectId];
          state.allAnswersOpen = false;
          resetTimer(false);
          el.navTabs.forEach((t) => t.classList.toggle("active", t.dataset.view === "papers"));
          Object.keys(el.views).forEach((k) => {
            el.views[k].classList.toggle("active", k === "papers");
          });
          renderPaper();
          syncUrlParams();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  // Event Wiring
  function bindEvents() {
    if (el.themeToggle) {
      el.themeToggle.addEventListener("click", () => {
        const nextDark = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.toggle("dark", nextDark);
        document.documentElement.style.colorScheme = nextDark ? "dark" : "light";
        try {
          localStorage.setItem("theme", nextDark ? "dark" : "light");
        } catch {
          /* ignore */
        }
        updateThemeButton();
      });
    }

    el.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.view;
        state.view = target;
        el.navTabs.forEach((t) => t.classList.toggle("active", t === tab));
        Object.keys(el.views).forEach((k) => {
          el.views[k].classList.toggle("active", k === target);
        });
        if (target === "search") initSearchLazy();
        syncUrlParams();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    el.subjectBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const subj = btn.dataset.subject;
        if (subj === state.subject) return;
        state.subject = subj;
        state.setIndex = 0;
        state.allAnswersOpen = false;
        resetTimer(false);
        renderPaper();
        syncUrlParams();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    el.setSwitcher.addEventListener("click", (e) => {
      const btn = e.target.closest(".set-btn");
      if (!btn) return;
      const idx = parseInt(btn.dataset.setIdx, 10);
      if (isNaN(idx)) return;
      delete state.generatedPapers[state.subject];
      state.setIndex = idx;
      renderPaper();
      syncUrlParams();
    });

    if (el.refreshBtn) {
      el.refreshBtn.addEventListener("click", () => {
        const paper = getCurrentPaper();
        if (!paper || !window.ICSEPaperGenerator) return;

        el.refreshBtn.classList.remove("spinning");
        void el.refreshBtn.offsetWidth;
        el.refreshBtn.classList.add("spinning");

        ensurePoolLoaded().then(() => {
          const nextCount = (state.generationCounts[state.subject] || 0) + 1;
          state.generationCounts[state.subject] = nextCount;
          state.sourceFilter = "all";
          el.sourceFilter.value = "all";
          state.allAnswersOpen = false;

          const result = window.ICSEPaperGenerator.generatePaper(paper, state.subject, nextCount);
          state.generatedPapers[state.subject] = result;

          setTimeout(() => el.refreshBtn && el.refreshBtn.classList.remove("spinning"), 420);
          renderPaper();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    el.sourceFilter.addEventListener("change", () => {
      state.sourceFilter = el.sourceFilter.value;
      renderPaper();
      syncUrlParams();
    });

    el.timerToggle.addEventListener("click", toggleTimer);
    el.timerReading.addEventListener("click", () => resetTimer(!state.timer.readingMode));
    el.timerReset.addEventListener("click", () => resetTimer(false));

    el.toggleAllBtn.addEventListener("click", () => {
      state.allAnswersOpen = !state.allAnswersOpen;
      el.toggleAllBtn.textContent = state.allAnswersOpen ? "Hide All Answers" : "Show All Answers";
      el.paperContainer.querySelectorAll(".answer-panel").forEach((panel) => {
        const key = panel.id.replace(/^ans-/, "");
        const shouldOpen = state.allAnswersOpen || !!state.openAnswers[key];
        panel.classList.toggle("open", shouldOpen);
      });
      el.paperContainer.querySelectorAll(".ans-toggle-btn").forEach((btn) => {
        const key = btn.dataset.answerKey;
        const shouldOpen = state.allAnswersOpen || !!state.openAnswers[key];
        btn.textContent = shouldOpen ? "Hide Answer" : "Show Answer";
        btn.setAttribute("aria-expanded", String(shouldOpen));
      });
    });

    el.printBtn.addEventListener("click", () => {
      document.body.dataset.printMode = "paper";
      window.print();
    });

    if (el.printKeyBtn) {
      el.printKeyBtn.addEventListener("click", () => {
        document.body.dataset.printMode = "key";
        const prevOpen = state.allAnswersOpen;
        el.paperContainer.querySelectorAll(".answer-panel").forEach((p) => p.classList.add("open"));
        const cleanup = () => {
          delete document.body.dataset.printMode;
          if (!prevOpen) {
            el.paperContainer.querySelectorAll(".answer-panel").forEach((p) => {
              const key = p.id.replace(/^ans-/, "");
              if (!state.openAnswers[key]) p.classList.remove("open");
            });
          }
          window.removeEventListener("afterprint", cleanup);
        };
        window.addEventListener("afterprint", cleanup);
        window.print();
      });
    }

    // Self-grading score selector change inside paper container
    el.paperContainer.addEventListener("change", (e) => {
      const sel = e.target.closest(".self-grade-select");
      if (!sel) return;
      const key = sel.dataset.gradeKey;
      if (!key) return;
      if (sel.value === "") delete state.selfMarks[key];
      else state.selfMarks[key] = Number(sel.value);
      saveSelfMarks(state.selfMarks);
      updateMcqScoreChip();
    });

    // Delegated clicks inside paper container (MCQs + individual answer toggles)
    el.paperContainer.addEventListener("click", (e) => {
      const ansBtn = e.target.closest(".ans-toggle-btn");
      if (ansBtn) {
        const key = ansBtn.dataset.answerKey;
        const panel = document.getElementById(`ans-${key}`);
        if (!panel) return;
        const willOpen = !panel.classList.contains("open");
        state.openAnswers[key] = willOpen;
        panel.classList.toggle("open", willOpen);
        ansBtn.textContent = willOpen ? "Hide Answer" : "Show Answer";
        ansBtn.setAttribute("aria-expanded", String(willOpen));
        return;
      }

      const optBtn = e.target.closest(".mcq-option");
      if (optBtn) {
        const mcqKey = optBtn.dataset.mcqKey;
        const chosenIdx = parseInt(optBtn.dataset.optIdx, 10);
        const correctIdx = parseInt(optBtn.dataset.correctIdx, 10);

        // Lock after first attempt so score stays authentic
        if (Object.prototype.hasOwnProperty.call(state.mcqChoices, mcqKey)) return;

        state.mcqChoices[mcqKey] = chosenIdx;
        state.openAnswers[mcqKey] = true;

        // Highlight all sibling options
        const listEl = optBtn.closest(".mcq-list");
        if (listEl) {
          listEl.querySelectorAll(".mcq-option").forEach((b) => {
            const idx = parseInt(b.dataset.optIdx, 10);
            if (idx === correctIdx) b.classList.add("correct");
            else if (idx === chosenIdx) b.classList.add("wrong");
            b.setAttribute("aria-pressed", String(idx === chosenIdx));
          });
        }

        // Open its answer panel
        const panel = document.getElementById(`ans-${mcqKey}`);
        if (panel) panel.classList.add("open");
        const toggleBtn = el.paperContainer.querySelector(
          `.ans-toggle-btn[data-answer-key="${CSS.escape(mcqKey)}"]`
        );
        if (toggleBtn) {
          toggleBtn.textContent = "Hide Answer";
          toggleBtn.setAttribute("aria-expanded", "true");
        }

        updateMcqScoreChip();
      }
    });
  }

  function hydrateFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const subj = params.get("subject");
      if (subj && window.ICSE_PAPERS && window.ICSE_PAPERS[subj]) {
        state.subject = subj;
      }
      const setIdx = parseInt(params.get("set") || "", 10);
      if (!isNaN(setIdx) && setIdx >= 0) state.setIndex = setIdx;
      const year = params.get("year");
      if (year && ["all", "2027", "2026", "2025", "2024"].includes(year)) {
        state.sourceFilter = year;
        if (el.sourceFilter) el.sourceFilter.value = year;
      }
      const view = params.get("view");
      if (view && ["papers", "search", "archive", "rules"].includes(view)) {
        state.view = view;
      }
    } catch {
      /* ignore */
    }
  }

  // Initialize
  function init() {
    hydrateFromUrl();
    updateThemeButton();
    resetTimer(false);
    el.navTabs.forEach((t) => t.classList.toggle("active", t.dataset.view === state.view));
    Object.keys(el.views).forEach((k) => {
      el.views[k].classList.toggle("active", k === state.view);
    });
    renderPaper();
    renderArchive();
    renderRules();
    if (state.view === "search") {
      initSearchLazy();
    }
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
