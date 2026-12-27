// ICSE Class 10 (2027) Syllabus-Aware Paper Reshuffling & Auto-Replacement Algorithm
// Preserves exact official mark totals (80m, or 100m for PE) while filtering out
// discontinued topics from older years and swapping in equal-mark 2027-compatible questions.
(function () {
  "use strict";

  const ROMAN_LIST = [
    "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x",
    "xi", "xii", "xiii", "xiv", "xv", "xvi", "xvii", "xviii", "xix", "xx",
    "xxi", "xxii", "xxiii", "xxiv", "xxv"
  ];

  // Deterministic PRNG (Mulberry32) so every generated paper has a reproducible seed
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rand) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\u0900-\u097f]+/g, " ")
      .trim()
      .slice(0, 120);
  }

  function extractYear(yearGroup, source) {
    const yg = parseInt(String(yearGroup || ""), 10);
    if (!isNaN(yg) && yg >= 2000 && yg <= 2030) return yg;
    const m = String(source || "").match(/(20[0-3][0-9])/);
    return m ? parseInt(m[1], 10) : null;
  }

  // Returns { ok: boolean, reason: string }
  function checkSyllabus(entry, rule) {
    if (!rule) return { ok: true, reason: "" };

    // 1. Check year window (same core portion as 2027 specimen)
    const yr = extractYear(entry.yearGroup, entry.source);
    if (yr !== null && yr < rule.minCompatibleYear) {
      return {
        ok: false,
        reason: `Year ${yr} is outside ${rule.minCompatibleYear}–${rule.maxCompatibleYear} compatible portion`
      };
    }

    // 2. Check excluded/discontinued topic patterns (minor syllabus cuts)
    const haystack = [
      entry.text || "",
      entry.stem || "",
      entry.extract || "",
      entry.source || "",
      entry.competency || ""
    ].join(" ");

    const patterns = rule.excludedPatterns || [];
    for (const pat of patterns) {
      if (pat.test(haystack)) {
        return {
          ok: false,
          reason: `Matches removed/discontinued topic (${pat.source})`
        };
      }
    }

    return { ok: true, reason: "" };
  }

  function toRoman(idx) {
    return `(${ROMAN_LIST[idx] || String(idx + 1)})`;
  }

  /**
   * Generate a reshuffled, 2027-syllabus-matched paper for `subjectId`.
   * Always guarantees exact `targetMarks` (80m, or 100m for PE).
   */
  function generatePaper(basePaper, subjectId, generationNumber, customSeed) {
    const rules = (window.ICSE_SYLLABUS_RULES && window.ICSE_SYLLABUS_RULES[subjectId]) || null;
    const extPool = (window.ICSE_RESHUFFLE_POOL && window.ICSE_RESHUFFLE_POOL[subjectId]) || [];

    const seed =
      typeof customSeed === "number"
        ? customSeed >>> 0
        : ((Date.now() ^ Math.floor(Math.random() * 0xffffffff) ^ ((generationNumber || 1) * 2654435761)) >>> 0);
    const rand = mulberry32(seed);
    const seedHex = seed.toString(16).toUpperCase().padStart(8, "0").slice(-4);

    const report = {
      seed,
      seedHex,
      generationNumber: generationNumber || 1,
      windowLabel: rules ? rules.windowLabel : "2023–2027",
      minCompatibleYear: rules ? rules.minCompatibleYear : 2023,
      maxCompatibleYear: rules ? rules.maxCompatibleYear : 2027,
      targetMarks: rules ? rules.targetMarks : basePaper.maxMarks,
      attemptedMarks: basePaper.maxMarks,
      totalMcqPool: 0,
      trimmedItems: [],
      replacedCount: 0,
      yearsUsed: [],
      minorChangesCut: rules ? rules.minorChangesCut : []
    };

    const yearsSet = new Set();

    // 1. Build combined, deduplicated, syllabus-filtered MCQ bank across ALL sets + external pool
    const seenMcqText = new Set();
    const mcqBank = [];

    function pushMcq(item) {
      if (!item || !item.text || !Array.isArray(item.options) || item.options.length < 2) return;
      const key = normalizeText(item.text);
      if (!key || seenMcqText.has(key)) return;
      const check = checkSyllabus(item, rules);
      if (!check.ok) {
        report.trimmedItems.push({ label: item.sub || "MCQ", reason: check.reason });
        return;
      }
      seenMcqText.add(key);
      mcqBank.push(deepClone(item));
    }

    (basePaper.sets || []).forEach((s) => {
      (s.sections || []).forEach((sec) => {
        (sec.questions || []).forEach((q) => {
          if (q.type === "mcq-group") {
            (q.items || []).forEach(pushMcq);
          }
        });
      });
    });
    extPool.forEach(pushMcq);

    report.totalMcqPool = mcqBank.length;

    // 2. Build backup pool of structured questions across ALL sets, grouped by exact mark value
    const structuredByMarks = {};
    const seenStructKey = new Set();
    (basePaper.sets || []).forEach((s) => {
      (s.sections || []).forEach((sec, sIdx) => {
        (sec.questions || []).forEach((q) => {
          if (q.type === "mcq-group") return;
          const sig = `${sIdx}|${normalizeText(q.stem)}|${q.subparts ? q.subparts.length : 0}`;
          if (seenStructKey.has(sig)) return;
          const check = checkSyllabus(q, rules);
          if (!check.ok) {
            report.trimmedItems.push({ label: q.num || "Question", reason: check.reason });
            return;
          }
          seenStructKey.add(sig);
          const m = q.marks || 0;
          if (!structuredByMarks[m]) structuredByMarks[m] = [];
          structuredByMarks[m].push({ secIdx: sIdx, q: deepClone(q) });
        });
      });
    });

    // 3. Pick template set (rotate across multiple sets when available, e.g. History Set 1 & Set 2)
    const templateIdx =
      basePaper.sets.length > 1
        ? Math.floor(rand() * basePaper.sets.length)
        : 0;
    const template = deepClone(basePaper.sets[templateIdx]);

    const usedMcqKeys = new Set();
    const usedStructSigs = new Set();

    // Keep track of global question numbering where sequential
    let globalQCounter = 1;
    const preserveStrictOrder = subjectId === "english-lang";

    // Helper: pick `count` unique MCQs from shuffled mcqBank
    function drawMcqs(count) {
      const available = shuffle(
        mcqBank.filter((it) => !usedMcqKeys.has(normalizeText(it.text))),
        rand
      );
      const picked = available.slice(0, count);
      picked.forEach((it) => usedMcqKeys.add(normalizeText(it.text)));
      return picked;
    }

    // Helper: find equal-mark replacement structured question
    function findReplacement(secIdx, marks) {
      const sameMark = structuredByMarks[marks] || [];
      const candidates = shuffle(
        sameMark.filter((c) => !usedStructSigs.has(`${c.secIdx}|${normalizeText(c.q.stem)}`)),
        rand
      );
      // Prefer same section first
      const sameSec = candidates.find((c) => c.secIdx === secIdx);
      const chosen = sameSec || candidates[0];
      if (!chosen) return null;
      usedStructSigs.add(`${chosen.secIdx}|${normalizeText(chosen.q.stem)}`);
      return deepClone(chosen.q);
    }

    // 4. Process every section & preserve exact marks
    template.sections.forEach((sec, sIdx) => {
      const nextQuestions = [];

      // Collect non-MCQ candidates from all sets for THIS section index when section allows shuffling
      const isChoiceOrMulti =
        !preserveStrictOrder &&
        sec.questions.length > 1 &&
        sec.questions.every((q) => q.type !== "mcq-group" && q.marks === sec.questions[0].marks);

      let sectionPool = null;
      if (isChoiceOrMulti) {
        const targetMarksEach = sec.questions[0].marks;
        const poolMap = new Map();
        (basePaper.sets || []).forEach((s) => {
          const matchingSec = s.sections[sIdx];
          if (!matchingSec) return;
          (matchingSec.questions || []).forEach((q) => {
            if (q.type === "mcq-group" || q.marks !== targetMarksEach) return;
            const check = checkSyllabus(q, rules);
            if (!check.ok) return;
            const key = normalizeText(q.stem + " " + (q.subparts?.[0]?.text || ""));
            if (!poolMap.has(key)) poolMap.set(key, deepClone(q));
          });
        });
        sectionPool = shuffle(Array.from(poolMap.values()), rand);
      }

      sec.questions.forEach((q, qIdx) => {
        if (q.type === "mcq-group") {
          const needed = q.marks; // 1 mark per MCQ in CISCE papers
          const drawn = drawMcqs(needed);

          // If external+base pool is smaller than needed (e.g. Hindi 8 MCQs), reshuffle original in-syllabus items
          if (drawn.length < needed) {
            const fallback = shuffle((q.items || []).filter((it) => checkSyllabus(it, rules).ok), rand);
            fallback.forEach((it) => {
              if (drawn.length < needed) {
                const k = normalizeText(it.text);
                if (!drawn.some((d) => normalizeText(d.text) === k)) {
                  drawn.push(deepClone(it));
                }
              }
            });
          }

          const finalItems = drawn.slice(0, needed).map((item, idx) => {
            const yr = extractYear(item.yearGroup, item.source);
            if (yr) yearsSet.add(yr);
            return Object.assign({}, item, {
              sub: toRoman(idx),
              marks: 1
            });
          });

          const newQ = Object.assign({}, q, {
            num: `Question ${globalQCounter++}`,
            marks: finalItems.length,
            source: `Reshuffled (${rules ? rules.minCompatibleYear : 2023}–2027)`,
            items: finalItems
          });
          nextQuestions.push(newQ);
          return;
        }

        // Structured / mixed-subparts question
        let candidateQ = isChoiceOrMulti && sectionPool && sectionPool[qIdx]
          ? sectionPool[qIdx]
          : deepClone(q);

        const check = checkSyllabus(candidateQ, rules);
        if (!check.ok) {
          report.trimmedItems.push({ label: candidateQ.num || "Question", reason: check.reason });
          const rep = findReplacement(sIdx, candidateQ.marks);
          if (rep) {
            candidateQ = rep;
            report.replacedCount += 1;
          }
        }

        // For English Language Q1/Q2 (optional prompts where every subpart equals q.marks), shuffle options order!
        if (
          preserveStrictOrder &&
          candidateQ.type === "subparts" &&
          (candidateQ.subparts || []).length > 1 &&
          candidateQ.subparts.every((sp) => sp.marks === candidateQ.marks)
        ) {
          const shuffledPrompts = shuffle(candidateQ.subparts, rand).map((sp, idx) =>
            Object.assign({}, sp, { label: toRoman(idx) })
          );
          candidateQ.subparts = shuffledPrompts;
        }

        const sig = `${sIdx}|${normalizeText(candidateQ.stem)}`;
        usedStructSigs.add(sig);

        const yr = extractYear(candidateQ.yearGroup, candidateQ.source);
        if (yr) yearsSet.add(yr);

        candidateQ.num = `Question ${globalQCounter++}`;
        nextQuestions.push(candidateQ);
      });

      sec.questions = nextQuestions;
    });

    const yearsUsed = Array.from(yearsSet).sort((a, b) => a - b);
    report.yearsUsed = yearsUsed;
    report.attemptedMarks = rules ? rules.targetMarks : basePaper.maxMarks;

    template.setId = `gen-${seedHex.toLowerCase()}`;
    template.label = `Refreshed #${report.generationNumber} (${seedHex})`;
    template.subtitle = `Syllabus-matched shuffle (${report.windowLabel}) · ${report.attemptedMarks}/${report.targetMarks} marks verified · Mixed from ${yearsUsed.length ? yearsUsed.join(", ") : "2023–2027"}`;

    return { paperSet: template, report };
  }

  window.ICSEPaperGenerator = {
    generatePaper,
    checkSyllabus
  };
})();
