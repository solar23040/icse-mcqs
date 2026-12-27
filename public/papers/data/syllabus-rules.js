// Official ICSE 2027 Syllabus Compatibility Rules for Paper Reshuffling & Auto-Replacement
// Defines the oldest year sharing the same portion as the 2027 specimen paper,
// discontinued topics that must be cut/replaced, and target marks per subject.
window.ICSE_SYLLABUS_RULES = {
  history: {
    id: "history",
    name: "History & Civics",
    targetMarks: 80,
    minCompatibleYear: 2016,
    maxCompatibleYear: 2027,
    windowLabel: "2016–2027 (same core portion)",
    note: "Union Parliament, Executive, Judiciary, 1857–1947 National Movement, Contemporary World (WWI, Rise of Dictatorships, WWII, UN & NAM) stay consistent across 2016–2027. Note: 2021 was cancelled; 2022 used Semester 1/2 format.",
    minorChangesCut: [
      "Pre-2020 minor sub-topic shifts cut automatically when detected",
      "Strict 16-MCQ Part I format applied even to pre-2023 papers"
    ],
    // Regex patterns for any removed/outdated wording in older papers
    excludedPatterns: [
      /\blong\s+essay\s+only\b/i
    ],
    requiredAttemptedMarks: {
      "part-i": 30,
      "civics": 20,
      "history": 30
    }
  },
  "english-lang": {
    id: "english-lang",
    name: "English Language",
    targetMarks: 80,
    minCompatibleYear: 2018,
    maxCompatibleYear: 2027,
    windowLabel: "2018–2027 (5-question pattern)",
    note: "Notice + Email (Q3, 5+5m) and MCQ-style grammar/comprehension were standardized from 2018/2023 onward. Older pre-2018 papers lacked Email writing.",
    minorChangesCut: [
      "Pre-2018 papers without Notice + Email are excluded or trimmed",
      "Word limits standardized to 300–350w (Q1) and 50w grid summary (Q4)"
    ],
    excludedPatterns: [
      /\btelegram\b/i,
      /\bprecis\s+in\s+60\s+words\b/i
    ],
    requiredAttemptedMarks: {
      total: 80
    }
  },
  "english-lit": {
    id: "english-lit",
    name: "Literature in English",
    targetMarks: 80,
    minCompatibleYear: 2025,
    maxCompatibleYear: 2027,
    windowLabel: "2025–2027 (Julius Caesar + Treasure Chest)",
    note: "Strict boundary! Pre-2025 ICSE exams tested The Merchant of Venice and the older Treasure Trove anthology. Only Julius Caesar (Acts III–V) & Treasure Chest (5 stories, 5 poems) match the 2027 portion.",
    minorChangesCut: [
      "Pre-2025 Merchant of Venice questions strictly excluded",
      "Replaced Treasure Trove stories/poems (e.g. Daffodils, Old Man at the Bridge, Chief Seattle) strictly excluded"
    ],
    excludedPatterns: [
      /\bmerchant of venice\b/i,
      /\bshylock\b/i,
      /\bportia\b/i,
      /\bbassanio\b/i,
      /\bantonio\b/i,
      /\bdaffodils\b/i,
      /\bcaged bird\b/i,
      /\bold man at the bridge\b/i,
      /\bchief seattle\b/i,
      /\blittle match girl\b/i,
      /\bblue bead\b/i
    ],
    requiredAttemptedMarks: {
      total: 80
    }
  },
  geography: {
    id: "geography",
    name: "Geography",
    targetMarks: 80,
    minCompatibleYear: 2019,
    maxCompatibleYear: 2027,
    windowLabel: "2019–2027 (G43S10 era)",
    note: "Core chapters (Climate, Soil, Vegetation, Water, Minerals, Agriculture, Industries, Transport, Waste) match 2016–2027. Pre-2019 used older 45D/7 & 45D/10 survey sheets; 2027 Q2 splits India map into 6 mark + 4 identify.",
    minorChangesCut: [
      "Pre-2019 map sheets (45D/7, 45D/10) excluded in favour of G43S10",
      "Pre-2023 subjective Part I trimmed to match 2027 10-MCQ Part I"
    ],
    excludedPatterns: [
      /\b45D\/7\b/i,
      /\b45D\/10\b/i,
      /\b45D\/11\b/i
    ],
    requiredAttemptedMarks: {
      total: 80
    }
  },
  economics: {
    id: "economics",
    name: "Economics",
    targetMarks: 80,
    minCompatibleYear: 2018,
    maxCompatibleYear: 2027,
    windowLabel: "2018–2027 (Code 641 GST era)",
    note: "Core units (Factors of Production, Demand/Supply, Markets, Money/Banking, Public Finance, Inflation, Consumer Awareness) remain unchanged. Older indirect tax questions referencing VAT/Service Tax instead of GST are cut/replaced.",
    minorChangesCut: [
      "Pre-GST VAT / Service Tax / Excise Duty references cut & swapped",
      "Economic Applications (Code 871) questions strictly excluded"
    ],
    excludedPatterns: [
      /\bvalue added tax\b/i,
      /\bservice tax\b/i,
      /\bsales tax\b/i,
      /\beconomic applications\b/i
    ],
    requiredAttemptedMarks: {
      total: 80
    }
  },
  hindi: {
    id: "hindi",
    name: "Hindi",
    targetMarks: 80,
    minCompatibleYear: 2018,
    maxCompatibleYear: 2027,
    windowLabel: "2018–2027 (Code 051)",
    note: "Sahitya Sagar (Stories & Poems), Naya Raasta (Sarg 14–26 Class X portion), and Ekanki Sanchay match across 2018–2027. Note: 8-mark Grammar MCQ format applied consistently.",
    minorChangesCut: [
      "Naya Raasta Sarg 1–13 (Class IX portion) excluded from Class X papers",
      "Grammar normalized to 8 × 1m MCQs"
    ],
    excludedPatterns: [
      /सर्ग\s*(?:1|2|3|4|5|6|7|8|9|10|11|12|13)(?:\b|\s|[-–])/
    ],
    requiredAttemptedMarks: {
      total: 80
    }
  },
  pe: {
    id: "pe",
    name: "Physical Education",
    targetMarks: 100,
    minCompatibleYear: 2019,
    maxCompatibleYear: 2027,
    windowLabel: "2019–2027 (Code 721)",
    note: "Section A (Human Growth, Physical Education, Body Types, Fitness, Sports Training, Safety/Injuries, Health/Nutrition, Careers) and all 6 major games (Cricket, Football, Hockey, Basketball, Volleyball, Badminton) match 2019–2027.",
    minorChangesCut: [
      "Legacy pre-2019 rules (e.g., Hockey 70-min halves) excluded in favour of 60-min quarters",
      "Normalized to 20-MCQ Section A + 2 × 25m games"
    ],
    excludedPatterns: [
      /\b70\s*minutes?\s*\(two\s+halves\)/i
    ],
    requiredAttemptedMarks: {
      total: 100
    }
  },
  maths: {
    id: "maths",
    name: "Mathematics",
    targetMarks: 80,
    minCompatibleYear: 2017,
    maxCompatibleYear: 2027,
    windowLabel: "2017–2027 (filtered to 2027 syllabus)",
    note: "All 7 units are 100% identical between 2026 and 2027. Discontinued topics from 2017–2025 archives are automatically cut and replaced with equal-mark in-syllabus questions to keep the paper at exactly 80 marks.",
    minorChangesCut: [
      "Sales Tax & VAT (replaced by GST)",
      "Savings Bank Account (only RD remains)",
      "Compound Interest (moved to Class 9)",
      "Complementary Angles (trig)",
      "2D Plane Shaded Area (only 3D solids)",
      "Frustum of a Cone, Brokerage/Fractional Shares, External Section Formula"
    ],
    excludedPatterns: [
      /\bsales tax\b/i,
      /\bvat\b/i,
      /\bsavings bank\b/i,
      /\bcompound interest\b/i,
      /\bcomplementary angle/i,
      /\bfrustum\b/i,
      /\bbrokerage\b/i,
      /\bexternal section\b/i,
      /\bshaded\s+region\b/i
    ],
    requiredAttemptedMarks: {
      total: 80
    }
  }
};
