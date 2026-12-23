// Compiled ICSE Class 10 Mathematics Paper (Group II — Code 511 / T27 511 Specimen Pattern)
(function () {
  "use strict";

  window.ICSE_PAPERS = window.ICSE_PAPERS || {};

  // Clean zero-dependency HTML math helpers (work offline & print cleanly)
  const f = (n, d) =>
    `<span class="m-frac"><span class="m-num">${n}</span><span class="m-den">${d}</span></span>`;
  const rt = (x) =>
    `<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radicand">${x}</span></span>`;
  const mat = (a, b, c, d) =>
    `<span class="m-mat" role="math" aria-label="matrix [[${a},${b}],[${c},${d}]]"><span class="m-mat-grid"><span>${a}</span><span>${b}</span><span>${c}</span><span>${d}</span></span></span>`;
  const v = (s) => `<var class="m-var">${s}</var>`;
  const eq = (s) => `<div class="m-eq">${s}</div>`;
  const step = (label, body) =>
    `<div class="m-step"><strong>${label}:</strong> ${body}</div>`;

  window.ICSE_PAPERS["maths"] = {
    id: "maths",
    name: "Mathematics",
    code: "Group II Compulsory (Code 511 · T27 511 Pattern)",
    maxMarks: 80,
    durationMinutes: 180,
    examDate: "Monday, 22 February 2027 · 10:15 AM IST",
    hasOfficial2027Specimen: true,
    specimenNote:
      "Official CISCE T27 511 2027 Specimen pattern compiled from 2017–2027 syllabus-matched ICSE Board & Specimen papers. All 7 units are 100% identical between 2026 and 2027 — discontinued topics (Sales Tax/VAT, Savings Bank, CI, Complementary Angles, 2D Shaded Areas, Frustum) are strictly excluded.",
    instructions: [
      "Answers to this Paper must be written on the paper provided separately.",
      "You will not be allowed to write during the first 15 minutes. This time is to be spent in reading the question paper.",
      "The time given at the head of this Paper (Three hours) is the time allowed for writing the answers.",
      "Attempt all questions from Section A (40 Marks — Compulsory) and any four questions from Section B (40 Marks).",
      "All working, including rough work, must be clearly shown, and must be done on the same sheet as the rest of the answer. Omission of essential working will result in loss of marks.",
      "The intended marks for questions or parts of questions are given in brackets [ ]. Mathematical tables are provided."
    ],
    patternSummary: [
      { label: "Section A · Q1", value: "15 Marks", desc: "15 MCQs (incl. 2 A–R)" },
      { label: "Section A · Q2–Q3", value: "25 Marks", desc: "Q2: 4+4+4 · Q3: 4+4+5" },
      { label: "Section B (Choice)", value: "40 Marks", desc: "Any 4 of 7 Qs (10m each)" },
      { label: "Total Attempted", value: "80 Marks", desc: "3 hrs · All 7 units covered" }
    ],
    auditTable: {
      title: "Appendix: Syllabus Audit — Strictly Discarded Out-of-Syllabus Topics (2017–2025 Archive)",
      caption: "Verified against the identical 2026 and 2027 CISCE Class 10 Mathematics syllabi.",
      headers: ["Removed / Excluded Topic", "Reason Excluded from 2026–2027 Syllabus", "Discarded Example"],
      rows: [
        ["Sales Tax & VAT", "Replaced by Goods and Services Tax (GST) with CGST/SGST.", "ICSE 2017 Q3(a), Q8(c)"],
        ["Savings Bank Account", "Only Recurring Deposit Accounts remain in Class 10 Banking.", "ICSE 2017 Q7(a)"],
        ["Compound Interest", "Moved to Class 9; absent from Class 10 Commercial Maths.", "ICSE 2017 Q2(c)"],
        ["Complementary Angles", "Only Pythagorean identities & 2-D Heights/Distances remain.", "ICSE 2017 Q2(a)"],
        ["2D Plane Shaded Area", "Class 10 Mensuration covers 3D solids (cylinder, cone, sphere).", "ICSE 2017 Q4(b)"],
        ["Frustum of a Cone", "Explicitly excluded by CISCE syllabus note.", "Syllabus guardrail"],
        ["Brokerage / Fractional Shares", "Explicitly excluded under Shares & Dividends.", "Syllabus guardrail"],
        ["Polynomial Degree > 3", "Factor/Remainder Theorem restricted to deg f(x) ≤ 3.", "Syllabus guardrail"],
        ["External Section Formula", "Only internal section, midpoint, and centroid included.", "Syllabus guardrail"],
        ["> 2 Right Triangles", "Heights & Distances limited to at most 2 right triangles.", "Syllabus guardrail"]
      ]
    },
    sets: [
      {
        setId: "set-1",
        label: "Compiled Paper (2017–2027 Archive)",
        subtitle: "Exact CISCE T27 511 Blueprint — complete step-by-step verified solutions & geometry diagrams",
        sections: [
          {
            title: "SECTION A (40 Marks)",
            subtitle: "Attempt all questions from this Section.",
            questions: [
              {
                num: "Question 1",
                stem: "Choose the correct answers to the questions from the given options. (Do not copy the questions, write the correct answers only.)",
                marks: 15,
                source: "2022–2027 Archive",
                yearGroup: "2027",
                competency: "Mixed (incl. 2 A–R)",
                type: "mcq-group",
                items: [
                  {
                    sub: "(i)",
                    text: "A customer pays a total GST of Rs. 600 on an article in an intra-state sale, and the tax rate is 12%. The price of the article is:",
                    options: ["Rs. 2,000", "Rs. 3,000", "Rs. 5,000", "Rs. 7,200"],
                    correct: 2,
                    marks: 1,
                    source: "2027 Specimen",
                    yearGroup: "2027",
                    competency: "GST · Commercial Maths",
                    answer: "(c) Rs. 5,000 — Total GST = 12% of taxable price P ⇒ 0.12P = 600 ⇒ P = 600 ÷ 0.12 = Rs. 5,000.",
                    answerHtml: `<strong>(c) Rs. 5,000</strong><br />${step("GST Formula", `12% of ${v("P")} = Rs. 600 ⇒ ${f("12", "100")} × ${v("P")} = 600 ⇒ ${v("P")} = ${f("600 × 100", "12")} = <strong>Rs. 5,000</strong>.`)}`
                  },
                  {
                    sub: "(ii)",
                    text: "Assertion (A): In a recurring deposit account, a man deposits Rs. 1000 per month for 1 year. On maturity he receives Rs. 13500. The amount of interest he earns is Rs. 1500.\nReason (R): Interest earned = Maturity value − Total amount deposited.",
                    options: [
                      "(A) is true and (R) is false.",
                      "(A) is false and (R) is true.",
                      "Both (A) and (R) are true, and (R) is the correct explanation for (A).",
                      "Both (A) and (R) are true, but (R) is not the correct explanation for (A)."
                    ],
                    correct: 2,
                    marks: 1,
                    source: "2027 Specimen",
                    yearGroup: "2027",
                    competency: "Assertion–Reason · RD",
                    answer: "(c) Both (A) and (R) are true, and (R) is the correct explanation for (A). Total deposited = 1000 × 12 = Rs. 12,000; Interest = 13,500 − 12,000 = Rs. 1,500.",
                    answerHtml: `<strong>(c) Both (A) and (R) are true, and (R) is the correct explanation for (A).</strong><br />Total deposited = 1000 × 12 = Rs. 12,000. Using (R): Interest = 13,500 − 12,000 = <strong>Rs. 1,500</strong>, which proves (A).`
                  },
                  {
                    sub: "(iii)",
                    text: "A man invested in a company paying 12% dividend on its share. If the percentage return on his investment is 10%, then the shares are:",
                    options: ["at par", "below par", "above par", "cannot be determined"],
                    correct: 2,
                    marks: 1,
                    source: "2025 Board",
                    yearGroup: "2025",
                    competency: "Shares & Dividends",
                    answer: "(c) above par — Since Return % (10%) < Dividend % (12%), the market value (MV) must be greater than the nominal/face value (FV), i.e. above par (at a premium).",
                    answerHtml: `<strong>(c) above par</strong><br />Return % × MV = Dividend % × FV ⇒ 10 × MV = 12 × FV ⇒ MV = 1.2 × FV &gt; FV (sold at a premium / <strong>above par</strong>).`
                  },
                  {
                    sub: "(iv)",
                    text: "The solution set for 0 < −x/3 < 2, x ∈ ℤ is:",
                    textHtml: `The solution set for 0 &lt; −${f(v("x"), "3")} &lt; 2, ${v("x")} ∈ ℤ is:`,
                    options: [
                      "{−5, −4, −3, −2, −1}",
                      "{−6, −5, −4, −3, −2, −1}",
                      "{−5, −4, −3, −2, −1, 0}",
                      "{−6, −5, −4, −3, −2, −1, 0}"
                    ],
                    correct: 0,
                    marks: 1,
                    source: "2025 Board",
                    yearGroup: "2025",
                    competency: "Linear Inequations",
                    answer: "(a) {−5, −4, −3, −2, −1} — Multiplying throughout by −3 reverses the inequality signs: 0 > x > −6, i.e., −6 < x < 0 for integers x.",
                    answerHtml: `<strong>(a) {−5, −4, −3, −2, −1}</strong><br />Multiply throughout by −3 (reverse both inequality signs): <strong>0 &gt; ${v("x")} &gt; −6</strong> ⇒ ${v("x")} ∈ {−5, −4, −3, −2, −1}.`
                  },
                  {
                    sub: "(v)",
                    text: "If the roots of the quadratic equation x² − 8x + p² = 0 are equal, then the positive value of p is:",
                    textHtml: `If the roots of the quadratic equation ${v("x")}<sup>2</sup> − 8${v("x")} + ${v("p")}<sup>2</sup> = 0 are equal, then the positive value of ${v("p")} is:`,
                    options: ["16", "8", "4", "2"],
                    correct: 2,
                    marks: 1,
                    source: "2027 Specimen",
                    yearGroup: "2027",
                    competency: "Quadratic Equations",
                    answer: "(c) 4 — For equal roots, discriminant b² − 4ac = 0 ⇒ (−8)² − 4(1)(p²) = 0 ⇒ 4p² = 64 ⇒ p² = 16 ⇒ p = +4.",
                    answerHtml: `<strong>(c) 4</strong><br />Equal roots ⇒ Δ = ${v("b")}<sup>2</sup> − 4${v("ac")} = 0 ⇒ (−8)<sup>2</sup> − 4(1)(${v("p")}<sup>2</sup>) = 0 ⇒ 4${v("p")}<sup>2</sup> = 64 ⇒ ${v("p")}<sup>2</sup> = 16 ⇒ positive ${v("p")} = <strong>4</strong>.`
                  },
                  {
                    sub: "(vi)",
                    text: "In the given diagram, the radius of the circle with centre O is 3 cm. PA and PB are the tangents to the circle which are at right angle to each other. The length of OP is:",
                    diagramSvg: {
                      caption: "Circle centre O, radius OA = 3 cm, perpendicular tangents PA and PB (∠APB = 90°).",
                      svg: `<svg viewBox="0 0 290 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circle with perpendicular tangents PA and PB">
                        <rect width="290" height="165" fill="#fdfcfa"/>
                        <!-- Circle O(110,82) r=46 -->
                        <circle cx="110" cy="82" r="46" fill="#edf2f8" fill-opacity="0.35" stroke="#1b365d" stroke-width="2"/>
                        <!-- Tangents PA and PB (A=(142.5,49.5), B=(142.5,114.5), P=(175,82)) -->
                        <line x1="142.5" y1="49.5" x2="175" y2="82" stroke="#1b365d" stroke-width="1.9"/>
                        <line x1="142.5" y1="114.5" x2="175" y2="82" stroke="#1b365d" stroke-width="1.9"/>
                        <!-- Radii OA, OB -->
                        <line x1="110" y1="82" x2="142.5" y2="49.5" stroke="#1e6b45" stroke-width="1.8"/>
                        <line x1="110" y1="82" x2="142.5" y2="114.5" stroke="#59606b" stroke-width="1.3" stroke-dasharray="4 3"/>
                        <!-- OP -->
                        <line x1="110" y1="82" x2="175" y2="82" stroke="#a32c2c" stroke-width="1.5" stroke-dasharray="4 3"/>
                        <!-- Right angle mark at A and P -->
                        <path d="M 136.5 55.5 L 142.5 61.5 L 148.5 55.5" fill="none" stroke="#1e6b45" stroke-width="1.3"/>
                        <path d="M 169 76 L 163 82 L 169 88" fill="none" stroke="#1b365d" stroke-width="1.3"/>
                        <!-- Points -->
                        <circle cx="110" cy="82" r="2.8" fill="#1b365d"/>
                        <circle cx="142.5" cy="49.5" r="2.8" fill="#1b365d"/>
                        <circle cx="142.5" cy="114.5" r="2.8" fill="#1b365d"/>
                        <circle cx="175" cy="82" r="2.8" fill="#a32c2c"/>
                        <!-- Labels -->
                        <text x="102" y="86" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#1b365d" text-anchor="end">O</text>
                        <text x="148" y="42" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#1b365d">A</text>
                        <text x="148" y="130" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#1b365d">B</text>
                        <text x="184" y="86" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#a32c2c">P</text>
                        <text x="115" y="61" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#1e6b45" text-anchor="end">3 cm</text>
                        <text x="218" y="72" font-family="Inter, sans-serif" font-size="11" fill="#59606b">∠APB = 90°</text>
                        <text x="218" y="88" font-family="Inter, sans-serif" font-size="11" fill="#59606b">OA ⊥ PA</text>
                      </svg>`
                    },
                    options: ["3/√2 cm", "3 cm", "3√2 cm", "6√2 cm"],
                    optionsHtml: [
                      `${f("3", rt("2"))} cm`,
                      "3 cm",
                      `3${rt("2")} cm`,
                      `6${rt("2")} cm`
                    ],
                    correct: 2,
                    marks: 1,
                    source: "2026 Specimen",
                    yearGroup: "2026",
                    competency: "Circles (Tangents)",
                    answer: "(c) 3√2 cm — ∠OAP = ∠OBP = 90° and ∠APB = 90°, so OAPB is a square of side 3 cm. Diagonal OP = √(3² + 3²) = 3√2 cm.",
                    answerHtml: `<strong>(c) 3${rt("2")} cm</strong><br />Since ∠OAP = ∠OBP = 90° and ∠APB = 90°, with OA = OB = 3 cm, quadrilateral <em>OAPB</em> is a <strong>square</strong> of side 3 cm. Diagonal <em>OP</em> = ${rt("3² + 3²")} = <strong>3${rt("2")} cm</strong>.`
                  },
                  {
                    sub: "(vii)",
                    text: "What must be subtracted from the polynomial x³ + x² − 2x + 1, so that the result is exactly divisible by (x − 3)?",
                    textHtml: `What must be subtracted from the polynomial ${v("x")}<sup>3</sup> + ${v("x")}<sup>2</sup> − 2${v("x")} + 1, so that the result is exactly divisible by (${v("x")} − 3)?`,
                    options: ["−31", "−30", "30", "31"],
                    correct: 3,
                    marks: 1,
                    source: "2024 Board",
                    yearGroup: "2024",
                    competency: "Remainder Theorem",
                    answer: "(d) 31 — By Remainder Theorem, remainder when divided by (x − 3) is f(3) = 27 + 9 − 6 + 1 = 31. Subtracting 31 leaves remainder 0.",
                    answerHtml: `<strong>(d) 31</strong><br />By Remainder Theorem, remainder = ${v("f")}(3) = 3<sup>3</sup> + 3<sup>2</sup> − 2(3) + 1 = 27 + 9 − 6 + 1 = <strong>31</strong>. Subtract 31 for exact divisibility.`
                  },
                  {
                    sub: "(viii)",
                    text: "If matrix A is of order 3 × 2 and matrix B is of order 2 × 2, then the matrix AB is of order:",
                    options: ["3 × 2", "3 × 1", "2 × 3", "1 × 3"],
                    correct: 0,
                    marks: 1,
                    source: "2022 Sem 1 Sp.",
                    yearGroup: "2022",
                    competency: "Matrices",
                    answer: "(a) 3 × 2 — Multiplying (3 × 2) by (2 × 2) cancels the inner 2s, giving order 3 × 2.",
                    answerHtml: `<strong>(a) 3 × 2</strong><br />(3 × <u>2</u>) · (<u>2</u> × 2) → product order is <strong>3 × 2</strong>.`
                  },
                  {
                    sub: "(ix)",
                    text: "The 7th term of the given Arithmetic Progression (A.P.): 1/a, (1/a + 1), (1/a + 2), … is:",
                    textHtml: `The 7th term of the given Arithmetic Progression (A.P.): ${f("1", v("a"))}, (${f("1", v("a"))} + 1), (${f("1", v("a"))} + 2), … is:`,
                    options: ["(1/a + 6)", "(1/a + 7)", "(1/a + 8)", "(1/a + 7⁷)"],
                    optionsHtml: [
                      `(${f("1", v("a"))} + 6)`,
                      `(${f("1", v("a"))} + 7)`,
                      `(${f("1", v("a"))} + 8)`,
                      `(${f("1", v("a"))} + 7<sup>7</sup>)`
                    ],
                    correct: 0,
                    marks: 1,
                    source: "2024 Board",
                    yearGroup: "2024",
                    competency: "Arithmetic Progression",
                    answer: "(a) (1/a + 6) — First term = 1/a, common difference d = 1. T₇ = a₁ + 6d = 1/a + 6.",
                    answerHtml: `<strong>(a) (${f("1", v("a"))} + 6)</strong><br />First term = ${f("1", v("a"))}, common difference ${v("d")} = 1 ⇒ ${v("T")}<sub>7</sub> = ${f("1", v("a"))} + (7 − 1)(1) = <strong>${f("1", v("a"))} + 6</strong>.`
                  },
                  {
                    sub: "(x)",
                    text: "If the nth term of a Geometric Progression (G.P.) is given by 5 × 2ⁿ, then the common ratio is:",
                    textHtml: `If the ${v("n")}th term of a Geometric Progression (G.P.) is given by 5 × 2<sup>${v("n")}</sup>, then the common ratio is:`,
                    options: ["2", "5", "10", "20"],
                    correct: 0,
                    marks: 1,
                    source: "2027 Specimen",
                    yearGroup: "2027",
                    competency: "Geometric Progression",
                    answer: "(a) 2 — T₁ = 10, T₂ = 20 ⇒ common ratio r = T₂ / T₁ = 20 / 10 = 2.",
                    answerHtml: `<strong>(a) 2</strong><br />${v("T")}<sub>1</sub> = 5 × 2<sup>1</sup> = 10, ${v("T")}<sub>2</sub> = 5 × 2<sup>2</sup> = 20 ⇒ ${v("r")} = ${f("20", "10")} = <strong>2</strong>.`
                  },
                  {
                    sub: "(xi)",
                    text: "The equation of the line passing through origin and parallel to the line 3x + 4y + 7 = 0 is:",
                    textHtml: `The equation of the line passing through origin and parallel to the line 3${v("x")} + 4${v("y")} + 7 = 0 is:`,
                    options: ["3x + 4y + 5 = 0", "4x − 3y − 5 = 0", "4x − 3y = 0", "3x + 4y = 0"],
                    correct: 3,
                    marks: 1,
                    source: "2025 Board",
                    yearGroup: "2025",
                    competency: "Coordinate Geometry",
                    answer: "(d) 3x + 4y = 0 — Parallel lines keep the same x and y coefficients: 3x + 4y + c = 0. Substituting (0, 0) gives c = 0.",
                    answerHtml: `<strong>(d) 3${v("x")} + 4${v("y")} = 0</strong><br />Any line parallel to 3${v("x")} + 4${v("y")} + 7 = 0 is 3${v("x")} + 4${v("y")} + ${v("c")} = 0. Passing through (0, 0) ⇒ ${v("c")} = 0.`
                  },
                  {
                    sub: "(xii)",
                    text: "On a map of scale 1 : 50,000, a rectangular plot has sides 4 cm by 3 cm. The actual area of the plot on ground is:",
                    options: ["3 km²", "9 km²", "12 km²", "16 km²"],
                    correct: 0,
                    marks: 1,
                    source: "2027 Specimen",
                    yearGroup: "2027",
                    competency: "Similarity (Maps)",
                    answer: "(a) 3 km² — 1 cm = 50,000 cm = 0.5 km. Actual sides = 4 × 0.5 = 2 km and 3 × 0.5 = 1.5 km. Area = 2 × 1.5 = 3 km².",
                    answerHtml: `<strong>(a) 3 km<sup>2</sup></strong><br />Scale 1 cm = 50,000 cm = 0.5 km ⇒ sides are 4(0.5) = 2 km and 3(0.5) = 1.5 km ⇒ Area = 2 × 1.5 = <strong>3 km<sup>2</sup></strong>.`
                  },
                  {
                    sub: "(xiii)",
                    text: "Assertion (A): If sec θ + tan θ = a and sec θ − tan θ = b, then ab = 1.\nReason (R): sec²θ − tan²θ = 1.",
                    options: [
                      "(A) is true and (R) is false.",
                      "(A) is false and (R) is true.",
                      "Both (A) and (R) are true, and (R) is the correct explanation for (A).",
                      "Both (A) and (R) are true, but (R) is not the correct explanation for (A)."
                    ],
                    correct: 2,
                    marks: 1,
                    source: "2027 Specimen",
                    yearGroup: "2027",
                    competency: "Assertion–Reason · Trig",
                    answer: "(c) Both (A) and (R) are true, and (R) is the correct explanation for (A). ab = (sec θ + tan θ)(sec θ − tan θ) = sec²θ − tan²θ = 1.",
                    answerHtml: `<strong>(c) Both (A) and (R) are true, and (R) is the correct explanation for (A).</strong><br />${v("ab")} = (sec θ + tan θ)(sec θ − tan θ) = sec<sup>2</sup>θ − tan<sup>2</sup>θ = <strong>1</strong> directly by (R).`
                  },
                  {
                    sub: "(xiv)",
                    text: "Consider the following distribution: 30, 34, 35, 36, 37, 38, 39, 40. If the value 35 is removed from the given data, then the median changes by:",
                    options: ["0.5", "1.0", "1.5", "2.0"],
                    correct: 0,
                    marks: 1,
                    source: "2027 Specimen",
                    yearGroup: "2027",
                    competency: "Statistics (Median)",
                    answer: "(a) 0.5 — Original median (n = 8) = (36 + 37)/2 = 36.5. After removing 35 (n = 7), median = 4th value = 37. Change = 37 − 36.5 = 0.5.",
                    answerHtml: `<strong>(a) 0.5</strong><br />Original (<em>n</em> = 8): ${f("36 + 37", "2")} = 36.5. Removing 35 (<em>n</em> = 7): 4th term = 37. Change = 37 − 36.5 = <strong>0.5</strong>.`
                  },
                  {
                    sub: "(xv)",
                    text: "The probability of getting a number divisible by 3 in throwing a dice is:",
                    options: ["1/6", "1/3", "1/2", "2/3"],
                    optionsHtml: [f("1", "6"), f("1", "3"), f("1", "2"), f("2", "3")],
                    correct: 1,
                    marks: 1,
                    source: "2022 Sem 2 Board",
                    yearGroup: "2022",
                    competency: "Probability",
                    answer: "(b) 1/3 — Favourable outcomes = {3, 6} (2 outcomes out of 6) ⇒ P = 2/6 = 1/3.",
                    answerHtml: `<strong>(b) ${f("1", "3")}</strong><br />Favourable outcomes = {3, 6} ⇒ <em>P</em> = ${f("2", "6")} = <strong>${f("1", "3")}</strong>.`
                  }
                ]
              },
              {
                num: "Question 2",
                stem: "Compulsory structured questions on Mensuration, Quadratic Equations & Coordinate Geometry.",
                marks: 12,
                source: "2017 & 2027 Sp.",
                yearGroup: "2027",
                competency: "Application & Analysis",
                type: "subparts",
                subparts: [
                  {
                    label: "(i)",
                    marks: 4,
                    text: "Three students A, B and C of Class 10 are each given an equal amount of Play-Dough to form different shaped solids for a mathematics project. A forms a cone of radius 7 cm and height 28 cm. B forms a sphere of radius r and C forms a cylinder of radius 14 cm. Find the:\n(a) radius r of the sphere so formed.\n(b) height of the cylinder so formed.\n(c) volume of the dough given to each of them.\nGive your answers to (b) and (c) correct to the nearest whole number. (Use π = 22/7)   [2027 Specimen Q2(i)]",
                    answerHtml: `
                      ${step("(c) Volume of cone (= dough for each)", `${f("1", "3")}π${v("r")}<sup>2</sup>${v("h")} = ${f("1", "3")} × ${f("22", "7")} × 7 × 7 × 28 = ${f("4312", "3")} ≈ <strong>1437 cm<sup>3</sup></strong>`)}
                      ${step("(a) Radius of sphere", `${f("4", "3")}π${v("r")}<sup>3</sup> = ${f("1", "3")}π × 49 × 28 ⇒ ${v("r")}<sup>3</sup> = 49 × 7 = 343 ⇒ <strong>${v("r")} = 7 cm</strong>`)}
                      ${step("(b) Height of cylinder", `π(14)<sup>2</sup>${v("h")} = ${f("4312", "3")} ⇒ ${v("h")} = ${f("4312", "3 × 616")} = ${f("7", "3")} ≈ <strong>2 cm</strong>`)}
                      <div class="m-note">Official Draft Key: (a) r = 7 cm · (b) h ≈ 2 cm (from 7/3) · (c) Volume ≈ 1437 cm³.</div>
                    `,
                    answer: "(a) r = 7 cm; (b) h ≈ 2 cm (from 7/3); (c) Volume ≈ 1437 cm³."
                  },
                  {
                    label: "(ii)",
                    marks: 4,
                    text: "Solve the equation 4x² − 5x − 3 = 0 and give your answer correct to two decimal places.   [2017 Board Q1(b)]",
                    textHtml: `Solve the equation 4${v("x")}<sup>2</sup> − 5${v("x")} − 3 = 0 and give your answer correct to two decimal places. <span class="tag-chip" style="margin-left:6px;">2017 Board Q1(b)</span>`,
                    answerHtml: `
                      ${step("Coefficients", `${v("a")} = 4, ${v("b")} = −5, ${v("c")} = −3`)}
                      ${step("Quadratic Formula", `${v("x")} = ${f(`−(−5) ± ${rt(`(−5)<sup>2</sup> − 4(4)(−3)`)}`, "2(4)")} = ${f(`5 ± ${rt("25 + 48")}`, "8")} = ${f(`5 ± ${rt("73")}`, "8")}`)}
                      ${step("Evaluate √73 ≈ 8.5440", `${v("x")}<sub>1</sub> = ${f("5 + 8.5440", "8")} = 1.6930 ≈ <strong>1.69</strong> &nbsp;|&nbsp; ${v("x")}<sub>2</sub> = ${f("5 − 8.5440", "8")} = −0.4430 ≈ <strong>−0.44</strong>`)}
                    `,
                    answer: "x = 1.69 or x = −0.44 (from (5 ± √73)/8, where √73 ≈ 8.5440)."
                  },
                  {
                    label: "(iii)",
                    marks: 4,
                    text: "A line is formed joining the two points P(−4, 1) and Q(11, −2). Straight line PQ intersects the x-axis at R. Find the:\n(a) ratio PR : RQ.\n(b) coordinates of the point R.\n(c) equation of the line perpendicular to PQ at R.   [2027 Specimen Q2(iii)]",
                    answerHtml: `
                      ${step("(a) Ratio PR : RQ", `Let ratio be ${v("m")} : ${v("n")}. At <em>x</em>-axis, ${v("y")} = 0 ⇒ ${f(`−2${v("m")} + 1(${v("n")})`, `${v("m")} + ${v("n")}`)} = 0 ⇒ ${v("n")} = 2${v("m")} ⇒ <strong>PR : RQ = 1 : 2</strong>.`)}
                      ${step("(b) Coordinates of R", `${v("x")} = ${f("1(11) + 2(−4)", "1 + 2")} = ${f("11 − 8", "3")} = 1 ⇒ <strong>R(1, 0)</strong>.`)}
                      ${step("(c) Perpendicular line at R", `Slope of <em>PQ</em> = ${f("−2 − 1", "11 − (−4)")} = ${f("−3", "15")} = −${f("1", "5")} ⇒ perpendicular slope = <strong>5</strong>. Equation: ${v("y")} − 0 = 5(${v("x")} − 1) ⇒ <strong>5${v("x")} − ${v("y")} = 5</strong>.`)}
                      <div class="m-note">Official Draft Key: (a) 1 : 2 · (b) R(1, 0) · (c) 5x − y = 5.</div>
                    `,
                    answer: "(a) PR : RQ = 1 : 2; (b) R(1, 0); (c) 5x − y = 5."
                  }
                ]
              },
              {
                num: "Question 3",
                stem: "Compulsory structured questions on GST, Arithmetic Progression & Coordinate Reflection.",
                marks: 13,
                source: "2017, 2026 & 2027 Sp.",
                yearGroup: "2027",
                competency: "Application & Graphing",
                type: "subparts",
                subparts: [
                  {
                    label: "(i)",
                    marks: 4,
                    text: "A shopkeeper marked an article at Rs. 2000. The rate of GST on the article is 18%. The customer has only Rs. 1888 with him and he requests the shopkeeper to reduce the price so that he can buy the article at Rs. 1888 including GST. What percent discount must the shopkeeper give to do so?   [2027 Specimen Q3(i)]",
                    answerHtml: `
                      ${step("Find reduced taxable price", `Let reduced price = ${v("x")}. Then ${v("x")} + 18% of ${v("x")} = 1888 ⇒ 1.18${v("x")} = 1888 ⇒ ${v("x")} = <strong>Rs. 1,600</strong>.`)}
                      ${step("Discount amount & %", `Discount = 2000 − 1600 = Rs. 400. Discount % = ${f("400", "2000")} × 100% = <strong>20%</strong>.`)}
                      <div class="m-note">Official Draft Key: 20% discount (reduced price = Rs. 1,600, discount = Rs. 400).</div>
                    `,
                    answer: "20% discount (reduced price = Rs. 1,600; discount = Rs. 400)."
                  },
                  {
                    label: "(ii)",
                    marks: 4,
                    text: "−11, −7, −3, ………, 49, 53 are the terms of a progression. Answer the following:\n(a) What is the type of progression?\n(b) How many terms are there in all?\n(c) Calculate the value of the middle most term.   [2026 Specimen Q3(i)]",
                    answerHtml: `
                      ${step("(a) Type", `Common difference = −7 − (−11) = 4, −3 − (−7) = 4 (constant) ⇒ <strong>Arithmetic Progression (A.P.)</strong>.`)}
                      ${step("(b) Number of terms", `${v("T")}<sub>${v("n")}</sub> = ${v("a")} + (${v("n")} − 1)${v("d")} ⇒ 53 = −11 + (${v("n")} − 1)(4) ⇒ 64 = 4(${v("n")} − 1) ⇒ ${v("n")} − 1 = 16 ⇒ <strong>${v("n")} = 17</strong>.`)}
                      ${step("(c) Middle-most term", `Middle position = ${f("17 + 1", "2")} = 9th term. ${v("T")}<sub>9</sub> = −11 + 8(4) = −11 + 32 = <strong>21</strong>.`)}
                      <div class="m-note">Official Draft Key: (a) A.P. · (b) n = 17 · (c) T₉ = 21.</div>
                    `,
                    answer: "(a) Arithmetic Progression (A.P.); (b) n = 17; (c) Middle term T₉ = 21."
                  },
                  {
                    label: "(iii)",
                    marks: 5,
                    text: "Use a graph paper for this question (Take 2 cm = 1 unit on both x and y axis).\n(a) Plot the following points: A(0, 4), B(2, 3), C(1, 1) and D(2, 0).\n(b) Reflect points B, C, D on the y-axis and write down their coordinates. Name the images as B′, C′, D′ respectively.\n(c) Join the points A, B, C, D, D′, C′, B′ and A in order, so as to form a closed figure. Write down the equation of the line of symmetry of the figure formed.   [2017 Board Q7(b)]",
                    answerHtml: `
                      ${step("(b) Reflection in y-axis", `Rule: (${v("x")}, ${v("y")}) → (−${v("x")}, ${v("y")}). Images: <strong>B′(−2, 3)</strong>, <strong>C′(−1, 1)</strong>, <strong>D′(−2, 0)</strong>.`)}
                      ${step("(c) Line of symmetry", `The closed arrowhead figure <em>ABCDD′C′B′A</em> is symmetric about the <strong>y-axis</strong>, whose equation is <strong>${v("x")} = 0</strong>.`)}
                    `,
                    answerDiagramSvg: {
                      caption: "Plotted closed polygon ABCDD′C′B′A showing reflection across the y-axis (line of symmetry: x = 0).",
                      svg: `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coordinate reflection polygon across y-axis">
                        <rect width="360" height="250" fill="#fdfcfa"/>
                        <!-- Origin at (180, 200), scale: 36px per unit -->
                        <g stroke="#e6dfd3" stroke-width="0.9">
                          <line x1="72" y1="20" x2="72" y2="236"/><line x1="108" y1="20" x2="108" y2="236"/>
                          <line x1="144" y1="20" x2="144" y2="236"/><line x1="216" y1="20" x2="216" y2="236"/>
                          <line x1="252" y1="20" x2="252" y2="236"/><line x1="288" y1="20" x2="288" y2="236"/>
                          <line x1="54" y1="56" x2="306" y2="56"/><line x1="54" y1="92" x2="306" y2="92"/>
                          <line x1="54" y1="128" x2="306" y2="128"/><line x1="54" y1="164" x2="306" y2="164"/>
                        </g>
                        <!-- Axes -->
                        <line x1="54" y1="200" x2="310" y2="200" stroke="#59606b" stroke-width="1.5"/>
                        <line x1="180" y1="200" x2="180" y2="22" stroke="#a32c2c" stroke-width="1.9" stroke-dasharray="5 3"/>
                        <!-- Polygon: A(180,56) B(252,92) C(216,164) D(252,200) D'(108,200) C'(144,164) B'(108,92) -->
                        <polygon points="180,56 252,92 216,164 252,200 108,200 144,164 108,92" fill="#edf2f8" fill-opacity="0.72" stroke="#1b365d" stroke-width="2.1"/>
                        <!-- Dots -->
                        <g fill="#1b365d">
                          <circle cx="180" cy="56" r="3.6"/><circle cx="252" cy="92" r="3.6"/>
                          <circle cx="216" cy="164" r="3.6"/><circle cx="252" cy="200" r="3.6"/>
                        </g>
                        <g fill="#1e6b45">
                          <circle cx="108" cy="92" r="3.6"/><circle cx="144" cy="164" r="3.6"/>
                          <circle cx="108" cy="200" r="3.6"/>
                        </g>
                        <!-- Labels -->
                        <rect x="159" y="34" width="42" height="14" rx="3" fill="#fdfcfa"/><text x="180" y="45" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#1b365d" text-anchor="middle">A(0,4)</text>
                        <text x="260" y="95" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1b365d">B(2,3)</text>
                        <text x="225" y="167" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1b365d">C(1,1)</text>
                        <text x="256" y="216" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1b365d" text-anchor="middle">D(2,0)</text>
                        <text x="100" y="95" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1e6b45" text-anchor="end">B′(−2,3)</text>
                        <text x="136" y="167" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1e6b45" text-anchor="end">C′(−1,1)</text>
                        <text x="104" y="216" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1e6b45" text-anchor="middle">D′(−2,0)</text>
                        <text x="180" y="16" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#a32c2c" text-anchor="middle">y-axis (x = 0)</text>
                        <text x="315" y="204" font-family="Source Serif 4, serif" font-style="italic" font-size="12" fill="#59606b">x</text>
                        <!-- Axis tick numbers -->
                        <text x="180" y="215" font-family="Inter, sans-serif" font-size="9.5" fill="#59606b" text-anchor="middle">0</text>
                        <text x="216" y="215" font-family="Inter, sans-serif" font-size="9.5" fill="#59606b" text-anchor="middle">1</text>
                        <text x="144" y="215" font-family="Inter, sans-serif" font-size="9.5" fill="#59606b" text-anchor="middle">−1</text>
                        <text x="72" y="215" font-family="Inter, sans-serif" font-size="9.5" fill="#59606b" text-anchor="middle">−3</text>
                        <text x="288" y="215" font-family="Inter, sans-serif" font-size="9.5" fill="#59606b" text-anchor="middle">3</text>
                      </svg>`
                    },
                    answer: "B′(−2, 3), C′(−1, 1), D′(−2, 0). Equation of line of symmetry: x = 0 (y-axis)."
                  }
                ]
              }
            ]
          },
          {
            title: "SECTION B (40 Marks)",
            subtitle: "Attempt any four questions from Questions 4 to 10 (4 × 10 = 40 Marks).",
            questions: [
              {
                num: "Question 4",
                stem: "Recurring Deposit, Matrices & Trigonometric Identity",
                marks: 10,
                source: "2018, 2020 & 2027 Sp.",
                yearGroup: "2027",
                competency: "Application & Proof",
                type: "subparts",
                subparts: [
                  {
                    label: "(i)",
                    marks: 3,
                    text: "Sonia had a recurring deposit account in a bank and deposited Rs. 600 per month for 2½ years. If the rate of interest was 10% p.a., find the maturity value of this account.   [2018 Board Q1(b)]",
                    answerHtml: `
                      ${step("Given", `${v("P")} = Rs. 600, ${v("n")} = 2½ × 12 = 30 months, ${v("r")} = 10% p.a.`)}
                      ${step("Interest", `${v("I")} = ${v("P")} × ${f(`${v("n")}(${v("n")} + 1)`, "2 × 12")} × ${f(v("r"), "100")} = 600 × ${f("30 × 31", "24")} × ${f("10", "100")} = <strong>Rs. 2,325</strong>`)}
                      ${step("Maturity Value", `MV = ${v("P")}×${v("n")} + ${v("I")} = (600 × 30) + 2,325 = 18,000 + 2,325 = <strong>Rs. 20,325</strong>`)}
                    `,
                    answer: "Interest = Rs. 2,325; Maturity Value = Rs. 20,325."
                  },
                  {
                    label: "(ii)",
                    marks: 3,
                    text: "If A = [[3, 0], [5, 1]] and B = [[−4, 2], [1, 0]], find A² − 2AB + B².   [2020 Board Q6(a)]",
                    textHtml: `If ${v("A")} = ${mat("3", "0", "5", "1")} and ${v("B")} = ${mat("−4", "2", "1", "0")}, find ${v("A")}<sup>2</sup> − 2${v("AB")} + ${v("B")}<sup>2</sup>. <span class="tag-chip" style="margin-left:6px;">2020 Board Q6(a)</span>`,
                    answerHtml: `
                      ${step("A²", `${mat("3", "0", "5", "1")} ${mat("3", "0", "5", "1")} = ${mat("9", "0", "20", "1")}`)}
                      ${step("2AB", `<em>AB</em> = ${mat("3", "0", "5", "1")} ${mat("−4", "2", "1", "0")} = ${mat("−12", "6", "−19", "10")} ⇒ 2<em>AB</em> = ${mat("−24", "12", "−38", "20")}`)}
                      ${step("B²", `${mat("−4", "2", "1", "0")} ${mat("−4", "2", "1", "0")} = ${mat("18", "−8", "−4", "2")}`)}
                      ${step("A² − 2AB + B²", `${mat("9", "0", "20", "1")} − ${mat("−24", "12", "−38", "20")} + ${mat("18", "−8", "−4", "2")} = <strong>${mat("51", "−20", "54", "−17")}</strong>`)}
                      <div class="m-note">Note: Since matrix multiplication is not commutative (AB ≠ BA), do NOT replace this with (A − B)².</div>
                    `,
                    answer: "A² = [[9,0],[20,1]], AB = [[−12,6],[−19,10]], B² = [[18,−8],[−4,2]]. Result = [[51, −20], [54, −17]]."
                  },
                  {
                    label: "(iii)",
                    marks: 4,
                    text: "Prove the following trigonometric identity: cos²θ/(1 − tan θ) + sin²θ/(1 − cot θ) = 1 + cos θ sin θ.   [2027 Specimen Q4(iii)]",
                    textHtml: `Prove the following trigonometric identity:<div class="m-eq">${f("cos<sup>2</sup>θ", "1 − tan θ")} + ${f("sin<sup>2</sup>θ", "1 − cot θ")} = 1 + cos θ sin θ</div>`,
                    answerHtml: `
                      ${step("LHS → sin, cos", `= ${f("cos<sup>3</sup>θ", "cos θ − sin θ")} + ${f("sin<sup>3</sup>θ", "sin θ − cos θ")} = ${f("cos<sup>3</sup>θ − sin<sup>3</sup>θ", "cos θ − sin θ")}`)}
                      ${step("Factor a³ − b³", `= ${f("(cos θ − sin θ)(cos<sup>2</sup>θ + cos θ sin θ + sin<sup>2</sup>θ)", "cos θ − sin θ")}`)}
                      ${step("Cancel & simplify", `= (cos<sup>2</sup>θ + sin<sup>2</sup>θ) + cos θ sin θ = <strong>1 + cos θ sin θ = RHS</strong> (Hence proved.)`)}
                    `,
                    answer: "Convert tan/cot to sin/cos, factor (cos³θ − sin³θ)/(cos θ − sin θ) = cos²θ + sin²θ + cos θ sin θ = 1 + cos θ sin θ."
                  }
                ]
              },
              {
                num: "Question 5",
                stem: "Shares & Dividends, Linear Inequation & Similar Triangles",
                marks: 10,
                source: "2025 & 2027 Sp.",
                yearGroup: "2027",
                competency: "Application & Proof",
                type: "subparts",
                subparts: [
                  {
                    label: "(i)",
                    marks: 3,
                    text: "Ms. Kaur invested Rs. 8000 in buying Rs. 100 shares of a company paying 6% dividend at Rs. 80. After a year, she sold these shares at Rs. 75 each and invested the proceeds including the dividend received during the first year in buying Rs. 20 shares paying 15% dividend at Rs. 27 each. Find the:\n(a) dividend received by her during the first year.\n(b) number of shares she purchased using the total proceeds including the dividend.   [2027 Specimen Q5(i)]",
                    answerHtml: `
                      ${step("(a) First-year dividend", `No. of shares = ${f("8000", "80")} = 100. Dividend = 100 × 6% of Rs. 100 = 100 × 6 = <strong>Rs. 600</strong>.`)}
                      ${step("(b) Second purchase", `Sale proceeds = 100 × 75 = Rs. 7,500. Total funds = 7,500 + 600 = Rs. 8,100.<br />New shares = ${f("8100", "27")} = <strong>300 shares</strong>.`)}
                      <div class="m-note">Official Draft Key: (a) Rs. 600 · (b) 300 shares purchased.</div>
                    `,
                    answer: "(a) Dividend = Rs. 600; (b) 300 shares purchased."
                  },
                  {
                    label: "(ii)",
                    marks: 3,
                    text: "Solve the following inequation, write the solution set and represent it on the real number line: 2x − 5/3 < 3x/5 + 10 ≤ 4x/5 + 11; x ∈ ℝ.   [2025 Board Q4(i)]",
                    textHtml: `Solve the following inequation, write the solution set and represent it on the real number line:<div class="m-eq">2${v("x")} − ${f("5", "3")} &lt; ${f(`3${v("x")}`, "5")} + 10 ≤ ${f(`4${v("x")}`, "5")} + 11; &nbsp; ${v("x")} ∈ ℝ</div>`,
                    answerHtml: `
                      ${step("Left part", `2${v("x")} − ${f(`3${v("x")}`, "5")} &lt; 10 + ${f("5", "3")} ⇒ ${f(`7${v("x")}`, "5")} &lt; ${f("35", "3")} ⇒ ${v("x")} &lt; <strong>${f("25", "3")} (8${f("1", "3")})</strong>`)}
                      ${step("Right part", `${f(`3${v("x")}`, "5")} − ${f(`4${v("x")}`, "5")} ≤ 11 − 10 ⇒ −${f(v("x"), "5")} ≤ 1 ⇒ <strong>${v("x")} ≥ −5</strong>`)}
                      ${step("Solution Set", `<strong>{${v("x")} : −5 ≤ ${v("x")} &lt; ${f("25", "3")}, ${v("x")} ∈ ℝ}</strong>`)}
                    `,
                    answerDiagramSvg: {
                      caption: "Real number line: solid dot at −5 (included), hollow circle at 8⅓ = 25/3 (excluded).",
                      svg: `<svg viewBox="0 0 460 76" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line from -5 inclusive to 25/3 exclusive">
                        <rect width="460" height="76" fill="#fdfcfa"/>
                        <!-- Line from -7 to +10: x = 40 + (val+7)*22.35 -->
                        <line x1="25" y1="38" x2="435" y2="38" stroke="#59606b" stroke-width="1.4"/>
                        <!-- Highlight [-5, 8.333): -5 -> 84.7, 8.333 -> 382.7 -->
                        <line x1="84.7" y1="38" x2="382.7" y2="38" stroke="#1b365d" stroke-width="4.2"/>
                        <circle cx="84.7" cy="38" r="5.5" fill="#1b365d"/>
                        <circle cx="382.7" cy="38" r="5.5" fill="#ffffff" stroke="#1b365d" stroke-width="2.4"/>
                        <!-- Ticks -->
                        <g font-family="Inter, sans-serif" font-size="10.5" fill="#1d232b" text-anchor="middle">
                          <line x1="62.4" y1="33" x2="62.4" y2="43" stroke="#59606b"/><text x="62.4" y="59">−6</text>
                          <line x1="84.7" y1="32" x2="84.7" y2="44" stroke="#1b365d"/><text x="84.7" y="59" font-weight="700" fill="#1b365d">−5</text>
                          <line x1="196.5" y1="33" x2="196.5" y2="43" stroke="#59606b"/><text x="196.5" y="59">0</text>
                          <line x1="308.2" y1="33" x2="308.2" y2="43" stroke="#59606b"/><text x="308.2" y="59">5</text>
                          <line x1="375.3" y1="33" x2="375.3" y2="43" stroke="#59606b"/><text x="375.3" y="59">8</text>
                          <line x1="400" y1="33" x2="400" y2="43" stroke="#59606b"/><text x="400" y="59">9</text>
                        </g>
                        <text x="382.7" y="22" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1b365d" text-anchor="middle">25/3 (8⅓)</text>
                        <text x="84.7" y="22" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#1b365d" text-anchor="middle">Included</text>
                      </svg>`
                    },
                    answer: "Solution set: {x : −5 ≤ x < 25/3, x ∈ ℝ} (solid dot at −5, hollow circle at 8⅓)."
                  },
                  {
                    label: "(iii)",
                    marks: 4,
                    text: "In △ABC, ∠ABC = 90°, AB = 20 cm, AC = 25 cm, DE is perpendicular to AC such that ∠DEA = 90° and DE = 3 cm as shown in the given figure.\n(a) Prove that △ABC ∼ △AED.\n(b) Find the lengths of BC, AD and AE.\n(c) If BCED represents a plot of land on a map whose actual area on ground is 576 m², then find the scale factor of the map.   [2025 Board Q2(iii)]",
                    diagramSvg: {
                      caption: "Right triangle △ABC with ∠B = 90°, AB = 20 cm, AC = 25 cm, and DE ⊥ AC (DE = 3 cm).",
                      svg: `<svg viewBox="0 0 300 192" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right triangle ABC with perpendicular DE">
                        <rect width="300" height="192" fill="#fdfcfa"/>
                        <!-- Exact 4:3:5 ratio: A(90,22), B(90,162) [140px=20cm], C(195,162) [105px=15cm] -->
                        <!-- AD = 5/20*140 = 35px => D(90,57); AE = 4/25*175 => E(90+16.8, 22+22.4) = (106.8, 44.4) -->
                        <polygon points="90,22 90,162 195,162" fill="#edf2f8" fill-opacity="0.45" stroke="#1b365d" stroke-width="2"/>
                        <line x1="90" y1="57" x2="106.8" y2="44.4" stroke="#a32c2c" stroke-width="2"/>
                        <!-- Right angle at B -->
                        <polyline points="90,151 101,151 101,162" fill="none" stroke="#1b365d" stroke-width="1.3"/>
                        <!-- Right angle at E -->
                        <polyline points="102,48 106,53 111,49" fill="none" stroke="#a32c2c" stroke-width="1.2"/>
                        <!-- Dots -->
                        <circle cx="90" cy="22" r="2.5" fill="#1b365d"/><circle cx="90" cy="162" r="2.5" fill="#1b365d"/>
                        <circle cx="195" cy="162" r="2.5" fill="#1b365d"/><circle cx="90" cy="57" r="2.5" fill="#a32c2c"/>
                        <circle cx="106.8" cy="44.4" r="2.5" fill="#a32c2c"/>
                        <!-- Labels -->
                        <text x="86" y="16" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#1b365d" text-anchor="middle">A</text>
                        <text x="79" y="170" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#1b365d" text-anchor="end">B</text>
                        <text x="204" y="170" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#1b365d">C</text>
                        <text x="79" y="61" font-family="Source Serif 4, serif" font-style="italic" font-size="12.5" font-weight="700" fill="#a32c2c" text-anchor="end">D</text>
                        <text x="115" y="42" font-family="Source Serif 4, serif" font-style="italic" font-size="12.5" font-weight="700" fill="#a32c2c">E</text>
                        <!-- Dimensions -->
                        <text x="79" y="114" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#1b365d" text-anchor="end">20 cm</text>
                        <text x="155" y="88" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#1b365d">25 cm</text>
                        <line x1="98" y1="50" x2="136" y2="30" stroke="#a32c2c" stroke-width="0.9" stroke-dasharray="2 2"/>
                        <text x="140" y="34" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#a32c2c">DE = 3 cm</text>
                      </svg>`
                    },
                    answerHtml: `
                      ${step("(a) Proof", `In △<em>ABC</em> and △<em>AED</em>: ∠<em>A</em> = ∠<em>A</em> (common), ∠<em>ABC</em> = ∠<em>AED</em> = 90°. Therefore <strong>△ABC ∼ △AED</strong> (AA similarity).`)}
                      ${step("(b) Lengths", `By Pythagoras: <em>BC</em> = ${rt("25² − 20²")} = ${rt("225")} = <strong>15 cm</strong>.<br />By similarity: ${f("DE", "BC")} = ${f("AD", "AC")} = ${f("AE", "AB")} ⇒ ${f("3", "15")} = ${f("1", "5")} ⇒ <strong>AD = 5 cm</strong>, <strong>AE = 4 cm</strong>.`)}
                      ${step("(c) Scale factor", `Area(△<em>ABC</em>) = ½(20)(15) = 150 cm²; Area(△<em>ADE</em>) = ½(4)(3) = 6 cm² ⇒ Area(<em>BCED</em>) = 150 − 6 = 144 cm².<br />Actual area = 576 m² = 576 × 10,000 cm². ${v("k")}<sup>2</sup> = ${f("144", "576 × 10000")} = ${f("1", "40000")} ⇒ <strong>${v("k")} = ${f("1", "200")} (1 : 200)</strong>.`)}
                    `,
                    answer: "(a) AA similarity (common ∠A and 90° angles). (b) BC = 15 cm, AD = 5 cm, AE = 4 cm. (c) Area(BCED) = 144 cm², scale factor k = 1/200 (1 : 200)."
                  }
                ]
              },
              {
                num: "Question 6",
                stem: "Factor Theorem, Intersecting Chords & Loci Construction",
                marks: 10,
                source: "2017, 2020 & 2025",
                yearGroup: "2025",
                competency: "Proof & Construction",
                type: "subparts",
                subparts: [
                  {
                    label: "(i)",
                    marks: 3,
                    text: "It is given that (x − 2) is a factor of polynomial 2x³ − 7x² + kx − 2. Find:\n(a) the value of ‘k’.\n(b) hence, factorise the resulting polynomial completely.   [2025 Board Q5(ii)]",
                    textHtml: `It is given that (${v("x")} − 2) is a factor of polynomial 2${v("x")}<sup>3</sup> − 7${v("x")}<sup>2</sup> + ${v("kx")} − 2. Find:<br />(a) the value of ‘${v("k")}’.<br />(b) hence, factorise the resulting polynomial completely. <span class="tag-chip" style="margin-left:6px;">2025 Board Q5(ii)</span>`,
                    answerHtml: `
                      ${step("(a) Value of k", `${v("f")}(2) = 0 ⇒ 2(8) − 7(4) + 2${v("k")} − 2 = 0 ⇒ 16 − 28 + 2${v("k")} − 2 = 0 ⇒ 2${v("k")} = 14 ⇒ <strong>${v("k")} = 7</strong>.`)}
                      ${step("(b) Complete factorisation", `Divide 2${v("x")}<sup>3</sup> − 7${v("x")}<sup>2</sup> + 7${v("x")} − 2 by (${v("x")} − 2) ⇒ 2${v("x")}<sup>2</sup> − 3${v("x")} + 1 = (2${v("x")} − 1)(${v("x")} − 1).<br />Result: <strong>(${v("x")} − 2)(${v("x")} − 1)(2${v("x")} − 1)</strong>.`)}
                    `,
                    answer: "(a) k = 7. (b) (x − 2)(x − 1)(2x − 1)."
                  },
                  {
                    label: "(ii)",
                    marks: 3,
                    text: "In the given figure, AB = 9 cm, PA = 7.5 cm and PC = 5 cm. Chords AD and BC intersect at P.\n(a) Prove that △PAB ∼ △PCD.\n(b) Find the length of CD.\n(c) Find area of △PAB : area of △PCD.   [2020 Board Q6(b)]",
                    diagramSvg: {
                      caption: "Circle with chords AD and BC intersecting at P (AB = 9 cm, PA = 7.5 cm, PC = 5 cm).",
                      svg: `<svg viewBox="0 0 280 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circle with intersecting chords AD and BC">
                        <rect width="280" height="176" fill="#fdfcfa"/>
                        <circle cx="128" cy="86" r="64" fill="#ffffff" stroke="#1b365d" stroke-width="1.9"/>
                        <!-- Exact intersecting chords at P(146,86) -->
                        <polygon points="146,86 74,52 74,120" fill="#edf2f8" fill-opacity="0.7" stroke="#1b365d" stroke-width="1.7"/>
                        <polygon points="146,86 187,66.6 187,105.4" fill="#f7efe0" fill-opacity="0.75" stroke="#8c621b" stroke-width="1.7"/>
                        <!-- Dots -->
                        <circle cx="74" cy="52" r="2.6" fill="#1b365d"/><circle cx="74" cy="120" r="2.6" fill="#1b365d"/>
                        <circle cx="187" cy="66.6" r="2.6" fill="#8c621b"/><circle cx="187" cy="105.4" r="2.6" fill="#8c621b"/>
                        <circle cx="146" cy="86" r="2.8" fill="#a32c2c"/>
                        <!-- Labels -->
                        <text x="64" y="47" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#1b365d" text-anchor="end">A</text>
                        <text x="64" y="131" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#1b365d" text-anchor="end">B</text>
                        <text x="196" y="65" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#8c621b">C</text>
                        <text x="196" y="114" font-family="Source Serif 4, serif" font-style="italic" font-size="13" font-weight="700" fill="#8c621b">D</text>
                        <text x="146" y="102" font-family="Source Serif 4, serif" font-style="italic" font-size="12.5" font-weight="700" fill="#a32c2c" text-anchor="middle">P</text>
                        <!-- Dimensions -->
                        <text x="65" y="89" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1b365d" text-anchor="end">9 cm</text>
                        <text x="115" y="56" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#1b365d" text-anchor="middle">7.5 cm</text>
                        <text x="164" y="68" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#8c621b" text-anchor="middle">5 cm</text>
                      </svg>`
                    },
                    answerHtml: `
                      ${step("(a) Proof", `∠<em>A</em> = ∠<em>C</em> (angles in the same segment subtended by arc <em>BD</em>) and ∠<em>APB</em> = ∠<em>CPD</em> (vertically opposite). Thus <strong>△PAB ∼ △PCD</strong> (AA).`)}
                      ${step("(b) Length CD", `${f("AB", "CD")} = ${f("PA", "PC")} ⇒ ${f("9", "CD")} = ${f("7.5", "5")} = ${f("3", "2")} ⇒ <strong>CD = 6 cm</strong>.`)}
                      ${step("(c) Ratio of areas", `Area(△<em>PAB</em>) : Area(△<em>PCD</em>) = (PA : PC)<sup>2</sup> = (3 : 2)<sup>2</sup> = <strong>9 : 4</strong>.`)}
                    `,
                    answer: "(a) AA similarity (same-segment angles + vertically opposite angles). (b) CD = 6 cm. (c) Area ratio = 9 : 4."
                  },
                  {
                    label: "(iii)",
                    marks: 4,
                    text: "Using a ruler and a compass construct a triangle ABC in which AB = 7 cm, ∠CAB = 60° and AC = 5 cm. Construct the locus of:\n(a) points equidistant from AB and AC.\n(b) points equidistant from BA and BC.\nHence construct a circle touching the three sides of the triangle internally.   [2017 Board Q6(a)]",
                    answerHtml: `
                      ${step("Step 1 — Triangle ABC", `Draw base <em>AB</em> = 7 cm. At <em>A</em>, construct ∠<em>CAB</em> = 60° with compasses. Cut arc <em>AC</em> = 5 cm and join <em>BC</em>.`)}
                      ${step("Step 2 — Locus (a)", `Construct the internal <strong>angle bisector of ∠CAB</strong> (points equidistant from sides <em>AB</em> and <em>AC</em>).`)}
                      ${step("Step 3 — Locus (b)", `Construct the internal <strong>angle bisector of ∠ABC</strong> (points equidistant from sides <em>BA</em> and <em>BC</em>). Mark their intersection as the <strong>incentre I</strong>.`)}
                      ${step("Step 4 — Incircle", `Drop a perpendicular from <em>I</em> to <em>AB</em> meeting it at <em>M</em>. With centre <em>I</em> and radius <em>IM</em>, draw the required <strong>inscribed circle</strong> touching all three sides internally.`)}
                    `,
                    answer: "Construct △ABC (AB=7 cm, ∠CAB=60°, AC=5 cm). Bisect ∠CAB and ∠ABC to find incentre I. Drop perpendicular IM ⊥ AB and draw circle centre I, radius IM."
                  }
                ]
              },
              {
                num: "Question 7",
                stem: "Probability, Tangent–Secant Theorem & GST Discount Bill",
                marks: 10,
                source: "2025 Board",
                yearGroup: "2025",
                competency: "Data & Application",
                type: "subparts",
                subparts: [
                  {
                    label: "(i)",
                    marks: 3,
                    text: "Ms. Sushmita went to a fair and participated in a game. The game consisted of a box having number cards with numbers from 01 to 30. Find the probability of winning each prize listed in the table below: (a) Wall Clock, (b) Water Bottle, (c) Purse.   [2025 Board Q9(ii)]",
                    table: {
                      headers: ["Prize", "Number on the card drawn at random is a"],
                      rows: [
                        ["Wall Clock", "perfect square"],
                        ["Water Bottle", "even number which is also a multiple of 3"],
                        ["Purse", "prime number"]
                      ]
                    },
                    answerHtml: `
                      ${step("Total outcomes", `30 cards (01 to 30).`)}
                      ${step("(a) Wall Clock (perfect squares)", `{1, 4, 9, 16, 25} → 5 outcomes ⇒ <em>P</em> = ${f("5", "30")} = <strong>${f("1", "6")}</strong>.`)}
                      ${step("(b) Water Bottle (multiples of 6)", `{6, 12, 18, 24, 30} → 5 outcomes ⇒ <em>P</em> = ${f("5", "30")} = <strong>${f("1", "6")}</strong>.`)}
                      ${step("(c) Purse (primes)", `{2, 3, 5, 7, 11, 13, 17, 19, 23, 29} → 10 outcomes ⇒ <em>P</em> = ${f("10", "30")} = <strong>${f("1", "3")}</strong>.`)}
                    `,
                    answer: "(a) 5/30 = 1/6. (b) 5/30 = 1/6. (c) 10/30 = 1/3."
                  },
                  {
                    label: "(ii)",
                    marks: 3,
                    text: "In the given diagram, ‘O’ is the centre of the circle. Chord SR produced meets the tangent XTP at P.\n(a) Prove that △PTR ∼ △PST.\n(b) Prove that PT² = PR × PS.\n(c) If PR = 4 cm and PS = 16 cm, find the length of the tangent PT.   [2025 Board Q10(ii)]",
                    diagramSvg: {
                      caption: "Circle centre O with secant chord SR produced to meet tangent XTP at P.",
                      svg: `<svg viewBox="0 0 280 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circle tangent XTP and secant SRP meeting at P">
                        <rect width="280" height="165" fill="#fdfcfa"/>
                        <!-- O(100,74), r=48; S(57.2,52.2), R(142.8,52.2), P(225.4,52.2), T(125.4,114.7), X(85.4,139.7) -->
                        <circle cx="100" cy="74" r="48" fill="#edf2f8" fill-opacity="0.3" stroke="#1b365d" stroke-width="1.9"/>
                        <!-- Secant SRP -->
                        <line x1="57.2" y1="52.2" x2="225.4" y2="52.2" stroke="#1b365d" stroke-width="1.8"/>
                        <!-- Tangent XTP -->
                        <line x1="85.4" y1="139.7" x2="225.4" y2="52.2" stroke="#a32c2c" stroke-width="1.9"/>
                        <!-- Chords ST and RT -->
                        <line x1="57.2" y1="52.2" x2="125.4" y2="114.7" stroke="#59606b" stroke-width="1.3"/>
                        <line x1="142.8" y1="52.2" x2="125.4" y2="114.7" stroke="#59606b" stroke-width="1.3"/>
                        <!-- Dots -->
                        <circle cx="100" cy="74" r="2.4" fill="#1b365d"/>
                        <circle cx="57.2" cy="52.2" r="2.6" fill="#1b365d"/>
                        <circle cx="142.8" cy="52.2" r="2.6" fill="#1b365d"/>
                        <circle cx="225.4" cy="52.2" r="2.8" fill="#a32c2c"/>
                        <circle cx="125.4" cy="114.7" r="2.8" fill="#a32c2c"/>
                        <!-- Labels -->
                        <text x="100" y="67" font-family="Source Serif 4, serif" font-style="italic" font-size="11.5" font-weight="700" fill="#1b365d" text-anchor="middle">O</text>
                        <text x="51" y="47" font-family="Source Serif 4, serif" font-style="italic" font-size="12.5" font-weight="700" fill="#1b365d" text-anchor="end">S</text>
                        <text x="143" y="43" font-family="Source Serif 4, serif" font-style="italic" font-size="12.5" font-weight="700" fill="#1b365d" text-anchor="middle">R</text>
                        <text x="234" y="55" font-family="Source Serif 4, serif" font-style="italic" font-size="12.5" font-weight="700" fill="#a32c2c">P</text>
                        <text x="131" y="127" font-family="Source Serif 4, serif" font-style="italic" font-size="12.5" font-weight="700" fill="#a32c2c">T</text>
                        <text x="77" y="148" font-family="Source Serif 4, serif" font-style="italic" font-size="12" font-weight="700" fill="#a32c2c" text-anchor="end">X</text>
                      </svg>`
                    },
                    answerHtml: `
                      ${step("(a) Proof", `In △<em>PTR</em> and △<em>PST</em>: ∠<em>P</em> = ∠<em>P</em> (common), ∠<em>PTR</em> = ∠<em>PST</em> (angle in the alternate segment). Hence <strong>△PTR ∼ △PST</strong> (AA).`)}
                      ${step("(b) Tangent–Secant", `From similarity, ${f("PT", "PS")} = ${f("PR", "PT")} ⇒ <strong>PT<sup>2</sup> = PR × PS</strong>.`)}
                      ${step("(c) Length PT", `<em>PT</em><sup>2</sup> = 4 × 16 = 64 ⇒ <strong>PT = 8 cm</strong>.`)}
                    `,
                    answer: "(a) AA similarity (common ∠P + alternate segment theorem). (b) PT/PS = PR/PT ⇒ PT² = PR × PS. (c) PT = √64 = 8 cm."
                  },
                  {
                    label: "(iii)",
                    marks: 4,
                    text: "Refer to the given bill. A customer paid Rs. 2000 (rounded off to the nearest Rs. 10) to clear the bill. Note: 5% discount is applicable on an article if 10 or more such articles are purchased. Check whether the total amount paid by the customer is correct or not. Justify your answer with necessary working.   [2025 Board Q7(iii)]",
                    table: {
                      headers: ["Article", "M.P. (Rs.)", "Quantity", "G.S.T."],
                      rows: [
                        ["A", "190", "06", "12%"],
                        ["B", "50", "12", "18%"]
                      ]
                    },
                    answerHtml: `
                      ${step("Article A (qty 6 &lt; 10 → no discount)", `Taxable = 190 × 6 = Rs. 1,140. GST (12%) = Rs. 136.80. Total = <strong>Rs. 1,276.80</strong>.`)}
                      ${step("Article B (qty 12 ≥ 10 → 5% discount)", `M.P. = 50 × 12 = Rs. 600. Discount (5%) = Rs. 30 ⇒ Taxable = Rs. 570. GST (18%) = Rs. 102.60. Total = <strong>Rs. 672.60</strong>.`)}
                      ${step("Grand Total & Conclusion", `1,276.80 + 672.60 = <strong>Rs. 1,949.40</strong> ≈ <strong>Rs. 1,950</strong> (nearest Rs. 10).<br /><strong>NOT correct</strong> — the customer overpaid by Rs. 50 (Rs. 2,000 − Rs. 1,950).`)}
                    `,
                    answer: "Bill total = Rs. 1,276.80 + Rs. 672.60 = Rs. 1,949.40 ≈ Rs. 1,950 (nearest Rs. 10). Amount paid (Rs. 2,000) is NOT correct (Rs. 50 extra)."
                  }
                ]
              },
              {
                num: "Question 8",
                stem: "Arithmetic Progression, Proportion & Wooden Capsule Mensuration",
                marks: 10,
                source: "2019, 2020 & 2025",
                yearGroup: "2025",
                competency: "Analysis & Application",
                type: "subparts",
                subparts: [
                  {
                    label: "(i)",
                    marks: 3,
                    text: "If the 6th term of an A.P. is equal to four times its first term and the sum of first six terms is 75, find the first term and the common difference.   [2020 Board Q10(a)]",
                    answerHtml: `
                      ${step("Given", `${v("T")}<sub>6</sub> = 4${v("a")} ⇒ ${v("a")} + 5${v("d")} = 4${v("a")} ⇒ 5${v("d")} = 3${v("a")}.`)}
                      ${step("Sum S₆ = 75", `${f("6", "2")}(2${v("a")} + 5${v("d")}) = 75 ⇒ 3(2${v("a")} + 3${v("a")}) = 75 ⇒ 15${v("a")} = 75 ⇒ <strong>${v("a")} = 5</strong>.`)}
                      ${step("Common difference", `5${v("d")} = 3(5) = 15 ⇒ <strong>${v("d")} = 3</strong>.`)}
                    `,
                    answer: "First term a = 5; Common difference d = 3."
                  },
                  {
                    label: "(ii)",
                    marks: 3,
                    text: "The following numbers, K + 3, K + 2, 3K − 7 and 2K − 3 are in proportion. Find K.   [2019 Board Q4(a)]",
                    answerHtml: `
                      ${step("Proportion rule", `(${v("K")} + 3)(2${v("K")} − 3) = (${v("K")} + 2)(3${v("K")} − 7)`)}
                      ${step("Expand & simplify", `2${v("K")}<sup>2</sup> + 3${v("K")} − 9 = 3${v("K")}<sup>2</sup> − ${v("K")} − 14 ⇒ ${v("K")}<sup>2</sup> − 4${v("K")} − 5 = 0`)}
                      ${step("Factorise", `(${v("K")} − 5)(${v("K")} + 1) = 0 ⇒ <strong>${v("K")} = 5 or ${v("K")} = −1</strong>.`)}
                    `,
                    answer: "K = 5 or K = −1."
                  },
                  {
                    label: "(iii)",
                    marks: 4,
                    text: "A solid wooden capsule is shown in Figure 1. The capsule is formed of a cylindrical block and two hemispheres. Find the sum of total surface area of the three parts as shown in Figure 2. Given, the radius of the capsule is 3.5 cm and the length of the cylindrical block is 14 cm. (Use π = 22/7)   [2025 Board Q5(iii)]",
                    diagramSvg: {
                      caption: "Figure 1 (Assembled capsule) & Figure 2 (3 separate solid parts: 2 hemispheres + cylinder, r = 3.5 cm, h = 14 cm).",
                      svg: `<svg viewBox="0 0 420 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wooden capsule assembled and separated into cylinder and two hemispheres">
                        <rect width="420" height="132" fill="#fdfcfa"/>
                        <!-- Fig 1: Assembled -->
                        <g transform="translate(22,22)">
                          <path d="M 30 22 A 22 22 0 0 0 30 66 L 106 66 A 22 22 0 0 0 106 22 Z" fill="#edf2f8" stroke="#1b365d" stroke-width="1.9"/>
                          <ellipse cx="30" cy="44" rx="7" ry="22" fill="none" stroke="#59606b" stroke-width="1.1" stroke-dasharray="3 3"/>
                          <ellipse cx="106" cy="44" rx="7" ry="22" fill="none" stroke="#59606b" stroke-width="1.1" stroke-dasharray="3 3"/>
                          <text x="68" y="92" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#59606b" text-anchor="middle">Figure 1 (Assembled)</text>
                        </g>
                        <!-- Divider -->
                        <line x1="176" y1="20" x2="176" y2="112" stroke="#e1dacd" stroke-width="1.2"/>
                        <!-- Fig 2: 3 Solid Parts -->
                        <g transform="translate(198,22)">
                          <!-- Left hemisphere -->
                          <path d="M 34 22 A 22 22 0 0 0 34 66 Z" fill="#f7efe0" stroke="#8c621b" stroke-width="1.8"/>
                          <ellipse cx="34" cy="44" rx="6" ry="22" fill="#f7efe0" stroke="#8c621b" stroke-width="1.4"/>
                          <!-- Cylinder -->
                          <rect x="64" y="22" width="74" height="44" fill="#edf2f8" stroke="#1b365d" stroke-width="1.8"/>
                          <ellipse cx="64" cy="44" rx="6" ry="22" fill="#edf2f8" stroke="#1b365d" stroke-width="1.4"/>
                          <ellipse cx="138" cy="44" rx="6" ry="22" fill="#dce6f2" stroke="#1b365d" stroke-width="1.4"/>
                          <!-- Right hemisphere -->
                          <path d="M 168 22 A 22 22 0 0 1 168 66 Z" fill="#f7efe0" stroke="#8c621b" stroke-width="1.8"/>
                          <ellipse cx="168" cy="44" rx="6" ry="22" fill="#f7efe0" stroke="#8c621b" stroke-width="1.4"/>
                          <!-- Dimension 14 cm & r=3.5 cm -->
                          <line x1="64" y1="10" x2="138" y2="10" stroke="#1b365d" stroke-width="1.2"/>
                          <line x1="64" y1="6" x2="64" y2="14" stroke="#1b365d" stroke-width="1.2"/>
                          <line x1="138" y1="6" x2="138" y2="14" stroke="#1b365d" stroke-width="1.2"/>
                          <text x="101" y="5" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1b365d" text-anchor="middle">14 cm</text>
                          <text x="34" y="79" font-family="Inter, sans-serif" font-size="9.5" fill="#8c621b" text-anchor="middle">r=3.5</text>
                          <text x="168" y="79" font-family="Inter, sans-serif" font-size="9.5" fill="#8c621b" text-anchor="middle">r=3.5</text>
                          <text x="101" y="92" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#59606b" text-anchor="middle">Figure 2 (3 Solid Parts)</text>
                        </g>
                      </svg>`
                    },
                    answerHtml: `
                      ${step("TSA of cylinder (with 2 ends)", `2π${v("r")}(${v("h")} + ${v("r")}) = 2 × ${f("22", "7")} × ${f("7", "2")} × (14 + 3.5) = 22 × 17.5 = <strong>385 cm<sup>2</sup></strong>.`)}
                      ${step("TSA of 2 hemispheres (curved + flat)", `2 × (3π${v("r")}<sup>2</sup>) = 6 × ${f("22", "7")} × ${f("7", "2")} × ${f("7", "2")} = <strong>231 cm<sup>2</sup></strong>.`)}
                      ${step("Sum of TSAs of 3 parts", `385 + 231 = <strong>616 cm<sup>2</sup></strong>.`)}
                    `,
                    answer: "Cylinder TSA = 385 cm² + 2 Hemispheres TSA = 231 cm² ⇒ Total = 616 cm²."
                  }
                ]
              },
              {
                num: "Question 9",
                stem: "Ogive (Cumulative Frequency) & Heights and Distances",
                marks: 10,
                source: "2026 & 2027 Sp.",
                yearGroup: "2027",
                competency: "Graphing & Trigonometry",
                type: "subparts",
                subparts: [
                  {
                    label: "(i)",
                    marks: 5,
                    text: "The marks of 200 students in a test were recorded as follows. Using a graph sheet, draw an ogive for the given data and use it to find the:\n(a) median.\n(b) number of students who obtained more than 65% marks.\n(c) number of students who did not pass, if the pass percentage was 35.   [2026 Specimen Q7(ii)]",
                    table: {
                      headers: ["Marks (%)", "0–10", "10–20", "20–30", "30–40", "40–50", "50–60", "60–70", "70–80", "80–90", "90–100"],
                      rows: [
                        ["No. of students", "5", "7", "11", "20", "40", "52", "36", "15", "9", "5"],
                        ["Cum. Freq. (cf)", "5", "12", "23", "43", "83", "135", "171", "186", "195", "200"]
                      ]
                    },
                    answerHtml: `
                      ${step("Plot points (upper limit, cf)", `(10,5), (20,12), (30,23), (40,43), (50,83), (60,135), (70,171), (80,186), (90,195), (100,200).`)}
                      ${step("(a) Median (N/2 = 100)", `From cf = 100 drop perpendicular to x-axis ⇒ ≈ <strong>53% (53.3%)</strong>.`)}
                      ${step("(b) Scored &gt; 65%", `At 65%, cf ≈ 153 ⇒ students above 65% = 200 − 153 = <strong>≈ 47 students</strong>.`)}
                      ${step("(c) Did not pass (&lt; 35%)", `At 35%, cf ≈ <strong>33 students</strong>.`)}
                    `,
                    answerDiagramSvg: {
                      caption: "Ogive (less-than cumulative frequency curve) reading Median ≈ 53.3%, cf(65) ≈ 153, and cf(35) ≈ 33.",
                      svg: `<svg viewBox="0 0 460 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cumulative frequency ogive curve">
                        <rect width="460" height="225" fill="#fdfcfa"/>
                        <!-- Origin (52, 184), x: 100% -> 412 (3.6px/%), y: 200 -> 24 (0.8px/student) -->
                        <g stroke="#e8e2d7" stroke-width="0.8">
                          <line x1="52" y1="144" x2="412" y2="144"/><line x1="52" y1="104" x2="412" y2="104"/>
                          <line x1="52" y1="64" x2="412" y2="64"/><line x1="52" y1="24" x2="412" y2="24"/>
                          <line x1="124" y1="24" x2="124" y2="184"/><line x1="196" y1="24" x2="196" y2="184"/>
                          <line x1="268" y1="24" x2="268" y2="184"/><line x1="340" y1="24" x2="340" y2="184"/>
                          <line x1="412" y1="24" x2="412" y2="184"/>
                        </g>
                        <line x1="52" y1="20" x2="52" y2="184" stroke="#59606b" stroke-width="1.4"/>
                        <line x1="52" y1="184" x2="416" y2="184" stroke="#59606b" stroke-width="1.4"/>
                        <!-- Callout guides -->
                        <polyline points="52,104 243.8,104 243.8,184" fill="none" stroke="#a32c2c" stroke-width="1.2" stroke-dasharray="4 3"/>
                        <polyline points="178,184 178,157.6 52,157.6" fill="none" stroke="#8c621b" stroke-width="1.1" stroke-dasharray="3 3"/>
                        <polyline points="286,184 286,61.6 52,61.6" fill="none" stroke="#1e6b45" stroke-width="1.1" stroke-dasharray="3 3"/>
                        <!-- Ogive curve -->
                        <polyline fill="none" stroke="#1b365d" stroke-width="2.4"
                          points="52,184 88,180 124,174.4 160,165.6 196,149.6 232,117.6 268,76 304,47.2 340,35.2 376,28 412,24"/>
                        <g fill="#1b365d">
                          <circle cx="88" cy="180" r="2.6"/><circle cx="124" cy="174.4" r="2.6"/>
                          <circle cx="160" cy="165.6" r="2.6"/><circle cx="196" cy="149.6" r="2.6"/>
                          <circle cx="232" cy="117.6" r="2.6"/><circle cx="268" cy="76" r="2.6"/>
                          <circle cx="304" cy="47.2" r="2.6"/><circle cx="340" cy="35.2" r="2.6"/>
                          <circle cx="376" cy="28" r="2.6"/><circle cx="412" cy="24" r="2.6"/>
                        </g>
                        <!-- Axis Labels -->
                        <g font-family="Inter, sans-serif" font-size="9.5" fill="#59606b" text-anchor="middle">
                          <text x="52" y="198">0</text><text x="124" y="198">20</text><text x="196" y="198">40</text>
                          <text x="268" y="198">60</text><text x="340" y="198">80</text><text x="412" y="198">100</text>
                          <text x="232" y="216" font-weight="600" fill="#1d232b">Marks (%)</text>
                        </g>
                        <g font-family="Inter, sans-serif" font-size="9.5" fill="#59606b" text-anchor="end">
                          <text x="46" y="187">0</text><text x="46" y="147">50</text><text x="46" y="107">100</text>
                          <text x="46" y="67">150</text><text x="46" y="27">200</text>
                        </g>
                        <text x="16" y="104" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#1d232b" text-anchor="middle" transform="rotate(-90,16,104)">Cumulative Frequency</text>
                        <!-- Annotations -->
                        <text x="247" y="177" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#a32c2c">53.3</text>
                        <text x="172" y="177" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#8c621b" text-anchor="end">35%</text>
                        <text x="290" y="177" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#1e6b45">65%</text>
                      </svg>`
                    },
                    answer: "(a) Median ≈ 53% (53.3%). (b) >65% marks ≈ 200 − 153 = 47 students. (c) <35% (did not pass) ≈ 33 students (accept ±1–2 units read from graph)."
                  },
                  {
                    label: "(ii)",
                    marks: 5,
                    text: "Draw the necessary diagram for this question.\nA man on the top of a lighthouse observes the angle of depression of two ships on the opposite sides of the lighthouse as 32° and 58° respectively. If the height of the lighthouse is 120 m, find the distance between the two ships. Give your answer correct to the nearest meter.   [2027 Specimen Q9(ii)]",
                    answerHtml: `
                      ${step("Right triangle ABD (32°)", `tan 32° = ${f("120", "BD")} ⇒ <em>BD</em> = ${f("120", "tan 32°")} = ${f("120", "0.6249")} ≈ <strong>192.04 m</strong>.`)}
                      ${step("Right triangle ACD (58°)", `tan 58° = ${f("120", "CD")} ⇒ <em>CD</em> = ${f("120", "tan 58°")} = ${f("120", "1.6003")} ≈ <strong>74.98 m</strong>.`)}
                      ${step("Total distance BC", `<em>BC</em> = <em>BD</em> + <em>CD</em> = 192.04 + 74.98 = 267.02 m ≈ <strong>267 m</strong>.`)}
                      <div class="m-note">Official Draft Key: BD ≈ 192 m, CD ≈ 74.99 m, Distance BC ≈ 267 m.</div>
                    `,
                    answerDiagramSvg: {
                      caption: "Lighthouse AD = 120 m with angles of depression 32° (to ship B) and 58° (to ship C).",
                      svg: `<svg viewBox="0 0 420 192" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lighthouse angles of depression to two ships">
                        <rect width="420" height="192" fill="#fdfcfa"/>
                        <!-- Horizontal sightline -->
                        <line x1="60" y1="36" x2="365" y2="36" stroke="#7b828e" stroke-width="1.2" stroke-dasharray="4 3"/>
                        <!-- Ground / Sea -->
                        <line x1="35" y1="142" x2="385" y2="142" stroke="#1b365d" stroke-width="1.8"/>
                        <!-- Lighthouse AD: D(268,142), A(268,36) => 106px -->
                        <line x1="268" y1="36" x2="268" y2="142" stroke="#1b365d" stroke-width="3"/>
                        <!-- Ships B(68,142) and C(346,142) -->
                        <line x1="268" y1="36" x2="68" y2="142" stroke="#a32c2c" stroke-width="1.7"/>
                        <line x1="268" y1="36" x2="346" y2="142" stroke="#1e6b45" stroke-width="1.7"/>
                        <!-- Right angle -->
                        <polyline points="259,142 259,133 268,133" fill="none" stroke="#1b365d" stroke-width="1.2"/>
                        <!-- Dots -->
                        <circle cx="268" cy="36" r="3" fill="#1b365d"/><circle cx="268" cy="142" r="3" fill="#1b365d"/>
                        <circle cx="68" cy="142" r="3.5" fill="#a32c2c"/><circle cx="346" cy="142" r="3.5" fill="#1e6b45"/>
                        <!-- Labels -->
                        <text x="268" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#1b365d" text-anchor="middle">A (Man)</text>
                        <text x="268" y="159" font-family="Source Serif 4, serif" font-style="italic" font-size="12" font-weight="700" fill="#1b365d" text-anchor="middle">D</text>
                        <text x="68" y="159" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#a32c2c" text-anchor="middle">B (Ship 1)</text>
                        <text x="346" y="159" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#1e6b45" text-anchor="middle">C (Ship 2)</text>
                        <text x="275" y="96" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1b365d">120 m</text>
                        <text x="205" y="51" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#a32c2c">32°</text>
                        <text x="292" y="51" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1e6b45">58°</text>
                        <text x="115" y="135" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#a32c2c">32°</text>
                        <text x="325" y="135" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#1e6b45" text-anchor="end">58°</text>
                        <line x1="68" y1="169" x2="264" y2="169" stroke="#c9bfae" stroke-width="1"/>
                        <line x1="272" y1="169" x2="346" y2="169" stroke="#c9bfae" stroke-width="1"/>
                        <text x="168" y="182" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#59606b" text-anchor="middle">BD ≈ 192.04 m</text>
                        <text x="309" y="182" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#59606b" text-anchor="middle">CD ≈ 74.98 m</text>
                      </svg>`
                    },
                    answer: "BD = 120 / tan 32° ≈ 192.04 m, CD = 120 / tan 58° ≈ 74.98 m. Total distance BC ≈ 267 m."
                  }
                ]
              },
              {
                num: "Question 10",
                stem: "Geometric Progression, Perpendicular Lines & Step-Deviation Mean",
                marks: 10,
                source: "2020, 2026 & 2027 Sp.",
                yearGroup: "2027",
                competency: "Algebra & Statistics",
                type: "subparts",
                subparts: [
                  {
                    label: "(i)",
                    marks: 3,
                    text: "A finite Geometric Progression (G.P.) series contains 10 terms. The sum of the first three terms is 7 and that of the last three terms is 896. Find the first term and the common ratio.   [2027 Specimen Q10(i)]",
                    answerHtml: `
                      ${step("Equations", `First 3 terms: ${v("a")}(1 + ${v("r")} + ${v("r")}<sup>2</sup>) = 7.<br />Last 3 terms (<em>T</em><sub>8</sub>, <em>T</em><sub>9</sub>, <em>T</em><sub>10</sub>): ${v("a")}${v("r")}<sup>7</sup>(1 + ${v("r")} + ${v("r")}<sup>2</sup>) = 896.`)}
                      ${step("Divide (2) by (1)", `${v("r")}<sup>7</sup> = ${f("896", "7")} = 128 = 2<sup>7</sup> ⇒ <strong>${v("r")} = 2</strong>.`)}
                      ${step("Find a", `${v("a")}(1 + 2 + 4) = 7 ⇒ 7${v("a")} = 7 ⇒ <strong>${v("a")} = 1</strong>.`)}
                      <div class="m-note">Official Draft Key: First term a = 1, common ratio r = 2.</div>
                    `,
                    answer: "First term a = 1; common ratio r = 2."
                  },
                  {
                    label: "(ii)",
                    marks: 3,
                    text: "Find the value of ‘p’ if the lines 5x − 3y + 2 = 0 and 6x − py + 7 = 0 are perpendicular to each other. Hence find the equation of a line passing through (−2, −1) and parallel to 6x − py + 7 = 0.   [2020 Board Q7(a)]",
                    answerHtml: `
                      ${step("Slopes", `Line 1: ${v("m")}<sub>1</sub> = ${f("5", "3")}. Line 2: ${v("m")}<sub>2</sub> = ${f("6", v("p"))}.`)}
                      ${step("Perpendicular condition (m₁m₂ = −1)", `${f("5", "3")} × ${f("6", v("p"))} = −1 ⇒ ${f("10", v("p"))} = −1 ⇒ <strong>${v("p")} = −10</strong>.`)}
                      ${step("Parallel line through (−2, −1)", `Line 2 becomes 6${v("x")} + 10${v("y")} + 7 = 0 (slope = −${f("3", "5")}).<br />${v("y")} + 1 = −${f("3", "5")}(${v("x")} + 2) ⇒ 5${v("y")} + 5 = −3${v("x")} − 6 ⇒ <strong>3${v("x")} + 5${v("y")} + 11 = 0</strong>.`)}
                    `,
                    answer: "p = −10; equation of parallel line: 3x + 5y + 11 = 0."
                  },
                  {
                    label: "(iii)",
                    marks: 4,
                    text: "Using step-deviation method, find the mean for the following frequency distribution:   [2026 Specimen Q5(iii)]",
                    table: {
                      headers: ["Class", "0–15", "15–30", "30–45", "45–60", "60–75", "75–90"],
                      rows: [
                        ["Frequency", "3", "4", "7", "6", "8", "2"]
                      ]
                    },
                    answerHtml: `
                      <div class="paper-table-scroll"><table class="paper-table">
                        <thead><tr><th>Class</th><th>Midpoint (x)</th><th>f</th><th>t = (x − 52.5) / 15</th><th>f · t</th></tr></thead>
                        <tbody>
                          <tr><td>0–15</td><td>7.5</td><td>3</td><td>−3</td><td>−9</td></tr>
                          <tr><td>15–30</td><td>22.5</td><td>4</td><td>−2</td><td>−8</td></tr>
                          <tr><td>30–45</td><td>37.5</td><td>7</td><td>−1</td><td>−7</td></tr>
                          <tr><td>45–60</td><td>52.5 (A)</td><td>6</td><td>0</td><td>0</td></tr>
                          <tr><td>60–75</td><td>67.5</td><td>8</td><td>+1</td><td>+8</td></tr>
                          <tr><td>75–90</td><td>82.5</td><td>2</td><td>+2</td><td>+4</td></tr>
                          <tr><th>Total</th><th>—</th><th>Σf = 30</th><th>—</th><th>Σft = −12</th></tr>
                        </tbody>
                      </table></div>
                      ${step("Step-Deviation Formula", `Mean = ${v("A")} + ${f("Σft", "Σf")} × ${v("c")} = 52.5 + ${f("−12", "30")} × 15 = 52.5 − 6 = <strong>46.5</strong>.`)}
                    `,
                    answer: "Assumed mean A = 52.5, c = 15, Σf = 30, Σft = −12 ⇒ Mean = 52.5 + (−12/30)×15 = 46.5."
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  };
})();
