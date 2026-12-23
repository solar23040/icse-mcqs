// Compiled ICSE Class 10 Geography Paper (H.C.G. Paper 2 — Code 502)
window.ICSE_PAPERS = window.ICSE_PAPERS || {};

window.ICSE_PAPERS["geography"] = {
  id: "geography",
  name: "Geography",
  code: "H.C.G. – Paper 2 (Code 502)",
  maxMarks: 80,
  durationMinutes: 120,
  examDate: "Monday, 1 March 2027 · 10:15 AM IST",
  hasOfficial2027Specimen: true,
  specimenNote: "Official CISCE 2027 Specimen Question Paper & Draft Marking Scheme released (Circular PV/N/2026-2027). Note: Question 2 on the 2027 specimen splits the India outline map into 6 features to MARK + 4 features to IDENTIFY, and instructs that all map work be done on the map sheet itself (twine is no longer listed).",
  instructions: [
    "Answers to this Paper must be written on the answer sheet provided separately, except map work which must be done on the map sheet itself.",
    "You will not be allowed to write during the first 15 minutes. This time is to be spent in reading the question paper.",
    "Part I (30 Marks) is compulsory. All questions from Part I are to be attempted.",
    "A total of five questions are to be attempted from Part II (50 Marks — Questions 4 to 12).",
    "The intended marks for questions or parts of questions are given in brackets [ ]."
  ],
  patternSummary: [
    { label: "Part I · Q1 Toposheet", value: "10 Marks", desc: "SOI Map G43S10 · 5×2m" },
    { label: "Part I · Q2 India Map", value: "10 Marks", desc: "6 Mark + 4 Identify (2027)" },
    { label: "Part I · Q3 MCQs", value: "10 Marks", desc: "10 compulsory MCQs" },
    { label: "Part II (Choice)", value: "50 Marks", desc: "Any 5 of 9 Qs (2+2+3+3m)" }
  ],
  sets: [
    {
      setId: "set-1",
      label: "Set 1 (2027 Specimen + 2025 Board)",
      subtitle: "Part I from the official 2027 Specimen Paper (with 2025 G43S10 key notes); Part II (Q4–Q12) from the 2025 ICSE Board Paper",
      sections: [
        {
          title: "PART I (30 Marks)",
          subtitle: "Attempt all questions from this Part.",
          questions: [
            {
              num: "Question 1",
              stem: "Study the extract of the Survey of India Map Sheet No. G43S10 (Eastings 62–72, Northings 28–38) and answer the following questions:",
              marks: 10,
              source: "2027 Specimen",
              yearGroup: "2027",
              competency: "Application & Analysis",
              diagramSvg: {
                caption: "Schematic Revision Guide: How to read a 6-figure grid reference (Eastings always before Northings) — illustrated using 2025 Board spot height .437 = 673295 on G43S10.",
                svg: `<svg viewBox="0 0 620 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="6-figure grid reference schematic diagram">
                  <rect x="0" y="0" width="620" height="220" fill="#fdfcfa"/>
                  <!-- Grid Square -->
                  <g transform="translate(80,26)">
                    <rect x="0" y="0" width="150" height="150" fill="#ffffff" stroke="#1b365d" stroke-width="2"/>
                    <!-- 10th subdivisions faint -->
                    <g stroke="#e1dacd" stroke-width="0.8">
                      <line x1="15" y1="0" x2="15" y2="150"/><line x1="30" y1="0" x2="30" y2="150"/>
                      <line x1="45" y1="0" x2="45" y2="150"/><line x1="60" y1="0" x2="60" y2="150"/>
                      <line x1="75" y1="0" x2="75" y2="150"/><line x1="90" y1="0" x2="90" y2="150"/>
                      <line x1="105" y1="0" x2="105" y2="150"/><line x1="120" y1="0" x2="120" y2="150"/>
                      <line x1="135" y1="0" x2="135" y2="150"/>
                      <line x1="0" y1="15" x2="150" y2="15"/><line x1="0" y1="30" x2="150" y2="30"/>
                      <line x1="0" y1="45" x2="150" y2="45"/><line x1="0" y1="60" x2="150" y2="60"/>
                      <line x1="0" y1="75" x2="150" y2="75"/><line x1="0" y1="90" x2="150" y2="90"/>
                      <line x1="0" y1="105" x2="150" y2="105"/><line x1="0" y1="120" x2="150" y2="120"/>
                      <line x1="0" y1="135" x2="150" y2="135"/>
                    </g>
                    <!-- Highlight 3 tenths east, 5 tenths north -->
                    <line x1="45" y1="150" x2="45" y2="75" stroke="#a32c2c" stroke-width="1.5" stroke-dasharray="4 3"/>
                    <line x1="0" y1="75" x2="45" y2="75" stroke="#1e6b45" stroke-width="1.5" stroke-dasharray="4 3"/>
                    <circle cx="45" cy="75" r="4.5" fill="#1b365d"/>
                    <text x="53" y="72" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#1b365d">.437</text>
                    <!-- Labels -->
                    <text x="0" y="168" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#a32c2c" text-anchor="middle">67</text>
                    <text x="150" y="168" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#a32c2c" text-anchor="middle">68</text>
                    <text x="45" y="168" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#a32c2c" text-anchor="middle">(.3)</text>
                    <text x="75" y="186" font-family="Inter, sans-serif" font-size="11" fill="#59606b" text-anchor="middle">EASTINGS → (left to right)</text>
                    <text x="-14" y="154" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#1e6b45" text-anchor="end">29</text>
                    <text x="-14" y="5" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#1e6b45" text-anchor="end">30</text>
                    <text x="-14" y="79" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#1e6b45" text-anchor="end">(.5)</text>
                    <text x="-46" y="75" font-family="Inter, sans-serif" font-size="11" fill="#59606b" text-anchor="middle" transform="rotate(-90,-46,75)">NORTHINGS ↑</text>
                  </g>
                  <!-- Worked Example Box -->
                  <g transform="translate(272,30)">
                    <rect x="0" y="0" width="322" height="150" rx="8" fill="#ffffff" stroke="#c9bfae" stroke-width="1"/>
                    <text x="18" y="27" font-family="Source Serif 4, serif" font-size="13.5" font-weight="700" fill="#1b365d">Rule: Eastings First, Then Northings</text>
                    <text x="18" y="54" font-family="Inter, sans-serif" font-size="12" fill="#1d232b">1. Easting line west of point: <tspan font-weight="700" fill="#a32c2c">67</tspan></text>
                    <text x="18" y="75" font-family="Inter, sans-serif" font-size="12" fill="#1d232b">2. Tenths rightward (2 mm = 1): <tspan font-weight="700" fill="#a32c2c">3</tspan></text>
                    <text x="18" y="96" font-family="Inter, sans-serif" font-size="12" fill="#1d232b">3. Northing line south of point: <tspan font-weight="700" fill="#1e6b45">29</tspan></text>
                    <text x="18" y="117" font-family="Inter, sans-serif" font-size="12" fill="#1d232b">4. Tenths upward (2 mm = 1): <tspan font-weight="700" fill="#1e6b45">5</tspan></text>
                    <rect x="18" y="126" width="286" height="1" fill="#e1dacd"/>
                    <text x="18" y="142" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#1b365d">Result: <tspan fill="#a32c2c">673</tspan><tspan fill="#1e6b45">295</tspan>  (1 sq = 1 km × 1 km)</text>
                  </g>
                </svg>`
              },
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "(a) What does the figure 300 indicate in grid square 6730? [1]\n(b) What does 'RF' in RF 1:50,000 denote? [1]",
                  answer: "(a) Contour height of 300 metres above mean sea level (if printed along a brown contour line; note: verify exact print colour on your G43S10 extract — brown index contour value = height in metres).\n(b) Representative Fraction — a ratio showing that 1 unit of distance on the map represents 50,000 of the same units on the actual ground (i.e., 2 cm = 1 km)."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "(a) A farmer from Sigarli Khera (6528) wants to travel north to Moti Talao. What means of transport will he most likely use? [1]\n(b) Calculate the actual distance along the National Highway between Distance Stones 222 and 226. [1]",
                  answer: "(a) Cart track / unmetalled road (pack track / footpath depending on the red broken symbol linking Sigarli Khera to Moti Talao on G43S10 — typically a bullock cart or tractor along a cart track).\n(b) 226 − 222 = 4 km (distance stones on a National Highway are spaced 1 km apart)."
                },
                {
                  label: "(iii)",
                  marks: 2,
                  text: "(a) Give two evidences from the map extract to prove that Pamera is a more important settlement than Malgaon. [1]\n(b) Calculate the area enclosed between Eastings 63 to 67 and Northings 29 to 32 in square kilometres. [1]",
                  answer: "(a) Pamera is larger in nucleated size, has better road connectivity (metalled road / NH), and features public amenities such as a Post Office (PO) and holds an annual fair (March) — whereas Malgaon is smaller with fewer facilities. (Verify exact symbols printed at Pamera on G43S10.)\n(b) Width = 67 − 63 = 4 grid squares = 4 km. Height = 32 − 29 = 3 grid squares = 3 km. Area = 4 × 3 = 12 km²."
                },
                {
                  label: "(iv)",
                  marks: 2,
                  text: "(a) Identify the conventional symbol found at grid reference 666364. [1]\n(b) State the drainage pattern visible in grid square 6334. [1]",
                  answer: "(a) Cross-check your printed G43S10 map extract at Easting 66.6, Northing 36.4 (commonly asked conventional symbols in this area include causeway, lined perennial well, temple, sheet rock, or broken ground).\n(b) Check stream junctions in 6334 on G43S10: typically dendritic (tree-branching) or trellis / radial depending on whether tributaries join at acute angles, right angles, or radiate outward from a conical hill."
                },
                {
                  label: "(v)",
                  marks: 2,
                  text: "(a) How are causeways beneficial to the residents of this region? [1]\n(b) State the significance of Fire Lines shown on the map. [1]\n\n[2025 Board G43S10 Quick Revision Key included in Show Answer]",
                  answer: "(a) Causeways are raised paved roads across dry/seasonal stream beds that allow vehicles and villagers to cross safely even during mild monsoon flows when rivers flood briefly.\n(b) Fire Lines are cleared forest strips (free of dry trees/undergrowth) cut inside reserved forests to act as barriers that prevent forest fires from spreading rapidly.\n\n— 2025 Board G43S10 Key Reference —\n• 6-figure grid ref of spot height .437 = 673295\n• Pamera annual fair month = March\n• Pamera bank of Sukli Nadi = Right bank\n• Settlement pattern in 6732 = Dispersed\n• Tokra reservoir = Artificial (embankment stores water for dry months)\n• Distance Gulabganj–Pithapura ≈ 3 km (Direction: North-East)\n• Contour interval = Vertical difference in elevation between two consecutive contours (standard 20 m on 1:50,000 SOI sheets)."
                }
              ]
            },
            {
              num: "Question 2",
              stem: "On the outline map of India provided in your exam (2027 Specimen NEW split: 6 features to MARK & NAME + 4 marked features to IDENTIFY):",
              marks: 10,
              source: "2027 Specimen",
              yearGroup: "2027",
              competency: "Recall & Spatial Skills",
              table: {
                caption: "2027 Specimen Map Work Checklist (use a sharp pencil, neat arrow pointers, and label directly on the map sheet — do not rely on a separate legend box alone).",
                headers: ["Task", "Feature Prompt (2027 Specimen)", "Exact Location / Identification"],
                rows: [
                  ["Mark (a)", "Hill range where Eastern & Western Ghats meet", "Nilgiri Hills (junction of Tamil Nadu, Kerala & Karnataka)"],
                  ["Mark (b)", "Wular Lake", "Jammu & Kashmir (north-west of Srinagar, along Jhelum)"],
                  ["Mark (c)", "Print 'SP' over a sparsely populated area north of Tropic of Cancer", "Ladakh / Thar Desert (W. Rajasthan) / Arunachal Pradesh"],
                  ["Mark (d)", "Shade and name an area of Black Soil", "Deccan Trap — Maharashtra, W. Madhya Pradesh, or Gujarat"],
                  ["Mark (e)", "Gulf of Kutch", "Water inlet between Kutch and Kathiawar peninsulas, Gujarat"],
                  ["Mark (f)", "Arrows for wind bringing rain to Mumbai in July", "Arabian Sea branch of South-West Monsoon (pointing NE onto Konkan)"],
                  ["Identify A", "River famously called 'Ganga of the South'", "River Godavari"],
                  ["Identify B", "Marked river 'B' on the official map sheet", "Check printed sheet (frequently Sutlej, Mahanadi, or Krishna)"],
                  ["Identify C", "Marked coalfield 'C' on the official map sheet", "Check printed sheet (frequently Jharia or Raniganj in Damodar belt)"],
                  ["Identify D", "Marked riverine port city 'D'", "Kolkata (located on the Hooghly River)"]
                ]
              },
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 6,
                  text: "Mark and label the six features (a) to (f) listed in the table above on a blank outline map of India. [1 × 6 = 6]",
                  answer: "(a) Nilgiri Hills (south tip where Western & Eastern Ghats converge).\n(b) Wular Lake (freshwater lake in J&K).\n(c) 'SP' over Ladakh, Thar Desert (W. Rajasthan), or Arunachal Pradesh (all north of 23½°N).\n(d) Deccan Trap Black Soil shading (Maharashtra / Gujarat / W. MP).\n(e) Gulf of Kutch (upper gulf of Gujarat, north of Saurashtra).\n(f) SW Monsoon Arabian Sea branch arrows sweeping north-eastward into Mumbai/Konkan Coast."
                },
                {
                  label: "(ii)",
                  marks: 4,
                  text: "Identify the four pre-marked features A, B, C, and D on the outline map of India. [1 × 4 = 4]",
                  answer: "A → River Godavari ('Dakshin Ganga' / Ganga of the South).\nB → Verify exact printed line on your CISCE 2027 map sheet (common Board rivers: Sutlej, Ganga, Yamuna, Narmada, Tapi, Mahanadi, Krishna, Kaveri).\nC → Verify exact printed coalfield dot (Jharia in Jharkhand or Raniganj in West Bengal).\nD → Kolkata (major riverine port on the Hooghly).\n\n2025 Board Map Practice List (10 extra features to revise): Nathu-La Pass · Malabar Coast · Digboi oilfield · Chilika Lake · North-East Monsoon · River Sutlej · 82½°E IST Meridian · Satpura Range · Chota Nagpur Plateau · Visakhapatnam port."
                }
              ]
            },
            {
              num: "Question 3",
              stem: "Choose the correct answers to the questions from the given options. (Do not copy the question, write the correct answers only.)",
              marks: 10,
              source: "2027 Specimen",
              yearGroup: "2027",
              competency: "Mixed",
              type: "mcq-group",
              items: [
                {
                  sub: "(i)",
                  text: "Which of the following cities receives LESS rainfall between June and September?",
                  options: ["Kochi", "Goa", "Mumbai", "Chennai"],
                  correct: 3,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Understanding",
                  answer: "(d) Chennai — It lies on the Coromandel Coast in the rain-shadow region of the Western Ghats during the South-West Monsoon and receives most of its rain in Oct–Dec from the North-East Monsoon."
                },
                {
                  sub: "(ii)",
                  text: "Black soil : Maharashtra :: Red soil : _______________",
                  options: ["Uttar Pradesh", "Bihar", "Odisha", "Punjab"],
                  correct: 2,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Recall",
                  answer: "(c) Odisha — Red soil is widely found across the crystalline rock regions of Odisha, Tamil Nadu, Karnataka, and Chhattisgarh; UP, Bihar, and Punjab are predominantly alluvial."
                },
                {
                  sub: "(iii)",
                  text: "Which of the following is NOT a characteristic feature of Tropical Evergreen Forests?",
                  options: ["Dense undergrowth", "Pure stands of trees", "Layered structure", "Hardwood timber"],
                  correct: 1,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Understanding",
                  answer: "(b) Pure stands of trees — Tropical Evergreen forests have mixed species in the same area (making commercial lumbering difficult); pure stands are typical of coniferous/mountain forests or plantations."
                },
                {
                  sub: "(iv)",
                  text: "Assertion (A): Intensive farming is mostly carried out with manual labour.\nReason (R): The landholdings in intensive farming are very small.",
                  options: [
                    "Both (A) and (R) are true, and (R) is the correct explanation of (A).",
                    "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A).",
                    "(A) is true, but (R) is false.",
                    "(A) is false, but (R) is true."
                  ],
                  correct: 0,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Analysis",
                  answer: "(a) Both (A) and (R) are true, and (R) is the correct explanation of (A) — Small, fragmented plots make heavy machinery uneconomical, so farmers rely mainly on family/manual labour."
                },
                {
                  sub: "(v)",
                  text: "Which of the following methods is directly used for recharging underground water?",
                  options: ["Shelter belt", "Plugging gullies", "Percolation pit", "Tube-well"],
                  correct: 2,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Application",
                  answer: "(c) Percolation pit — A rainwater harvesting pit filled with gravel/sand lets surface runoff seep down to recharge aquifers; shelter belts and gully plugging prevent soil erosion, and tube-wells extract water."
                },
                {
                  sub: "(vi)",
                  text: "Study the table below and identify the INCORRECTLY matched pair:",
                  table: {
                    headers: ["Code", "Description", "Mineral / Type"],
                    rows: [
                      ["P", "Brown coal", "Lignite"],
                      ["Q", "Coking coal", "Bituminous"],
                      ["R", "Highest calorific value coal", "Magnetite"],
                      ["S", "Reddish-brown iron ore", "Haematite"]
                    ]
                  },
                  options: ["P", "Q", "R", "S"],
                  correct: 2,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Analysis",
                  answer: "(c) R — Magnetite is the highest-grade IRON ORE, not coal! The coal with the highest calorific value is Anthracite."
                },
                {
                  sub: "(vii)",
                  text: "Which state is the leading producer of jute in India?",
                  options: ["Karnataka", "West Bengal", "Andhra Pradesh", "Gujarat"],
                  correct: 1,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Recall",
                  answer: "(b) West Bengal — The Ganga–Brahmaputra delta provides fertile alluvial soil, hot humid climate, and abundant soft water for retting."
                },
                {
                  sub: "(viii)",
                  text: "Which of the following is NOT a public sector iron and steel plant?",
                  options: ["Tata Steel", "Bhilai Steel Plant", "Visakhapatnam Steel Plant", "Rourkela Steel Plant"],
                  correct: 0,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Recall",
                  answer: "(a) Tata Steel (TISCO, Jamshedpur) — It is a private sector plant; Bhilai, Rourkela, and Visakhapatnam are government-owned."
                },
                {
                  sub: "(ix)",
                  text: "Which mode of transport is BEST suited to send fresh flowers quickly from Bengaluru to New Delhi?",
                  options: ["Roadways", "Airways", "Railways", "Waterways"],
                  correct: 1,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Application",
                  answer: "(b) Airways — Fast and ideal for highly perishable, light, high-value cargo over long distances."
                },
                {
                  sub: "(x)",
                  text: "Which of the following wastes takes the LONGEST time to degrade naturally?",
                  options: ["Cotton cloth", "Jute bag", "Paper sheet", "Plastic bag"],
                  correct: 3,
                  marks: 1,
                  source: "2027 Specimen",
                  yearGroup: "2027",
                  competency: "Recall",
                  answer: "(d) Plastic bag — Non-biodegradable synthetic polymer that persists in the environment for hundreds of years."
                }
              ]
            }
          ]
        },
        {
          title: "PART II (50 Marks)",
          subtitle: "Attempt any five questions from Questions 4 to 12. Each question carries 10 marks [2+2+3+3].",
          questions: [
            {
              num: "Question 4",
              stem: "Climate of India",
              marks: 10,
              source: "2025 Board",
              yearGroup: "2025",
              competency: "Analysis & Data Interpretation",
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "Name two states on the east coast that are frequently affected by Bay of Bengal cyclones during October–November. Give one difference between tropical and temperate cyclones.",
                  answer: "States: Odisha and Andhra Pradesh (also Tamil Nadu / West Bengal).\nDifference: Tropical cyclones originate over warm tropical oceans, travel East → West, are smaller but far more intense/destructive, and occur mainly in Oct–Nov; temperate cyclones originate in mid-latitudes (Mediterranean Sea), travel West → East (Western Disturbances), cover larger areas, and bring light winter rain to NW India."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "What are Nor'westers (Kalbaisakhi)? Mention two ways in which they are beneficial in Assam and West Bengal.",
                  answer: "Kalbaisakhi / Nor'westers are violent evening thunderstorms accompanied by strong winds and heavy rain during April–May (summer) in West Bengal and Assam.\nBenefits: (1) Useful for growing tea in Assam and jute/rice (paddy) in West Bengal. (2) Bring temporary cooling relief from intense summer heat."
                },
                {
                  label: "(iii)",
                  marks: 3,
                  text: "Give three points of difference between the South-West Monsoon and the North-East Monsoon.",
                  diagramSvg: {
                    caption: "Schematic Wind Direction Comparison: SW Monsoon (Jun–Sep, moist onshore winds) vs NE Monsoon (Oct–Dec, dry offshore except over Bay of Bengal → Coromandel Coast).",
                    svg: `<svg viewBox="0 0 540 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SW vs NE Monsoon schematic wind arrows">
                      <defs>
                        <marker id="arrBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1b365d"/></marker>
                        <marker id="arrGold" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#8c621b"/></marker>
                      </defs>
                      <rect x="0" y="0" width="540" height="165" fill="#fdfcfa"/>
                      <!-- Left Panel: SW Monsoon -->
                      <g transform="translate(20,16)">
                        <rect x="0" y="0" width="238" height="132" rx="8" fill="#ffffff" stroke="#c9bfae"/>
                        <text x="119" y="22" font-family="Source Serif 4, serif" font-size="13.5" font-weight="700" fill="#1b365d" text-anchor="middle">SW Monsoon (Jun–Sep)</text>
                        <text x="119" y="38" font-family="Inter, sans-serif" font-size="10.5" fill="#59606b" text-anchor="middle">Sea → Land · Low Pressure over NW India</text>
                        <path d="M 45 106 L 118 62" stroke="#1b365d" stroke-width="2.4" marker-end="url(#arrBlue)"/>
                        <path d="M 92 114 L 165 70" stroke="#1b365d" stroke-width="2.4" marker-end="url(#arrBlue)"/>
                        <path d="M 140 112 L 202 68" stroke="#1b365d" stroke-width="2.4" marker-end="url(#arrBlue)"/>
                        <text x="119" y="124" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#1b365d" text-anchor="middle">Moisture-laden · Heavy rain across India</text>
                      </g>
                      <!-- Right Panel: NE Monsoon -->
                      <g transform="translate(282,16)">
                        <rect x="0" y="0" width="238" height="132" rx="8" fill="#ffffff" stroke="#c9bfae"/>
                        <text x="119" y="22" font-family="Source Serif 4, serif" font-size="13.5" font-weight="700" fill="#8c621b" text-anchor="middle">NE Monsoon (Oct–Dec)</text>
                        <text x="119" y="38" font-family="Inter, sans-serif" font-size="10.5" fill="#59606b" text-anchor="middle">Land → Sea · High Pressure over Land</text>
                        <path d="M 190 58 L 122 104" stroke="#8c621b" stroke-width="2.4" marker-end="url(#arrGold)"/>
                        <path d="M 144 54 L 78 100" stroke="#8c621b" stroke-width="2.4" marker-end="url(#arrGold)"/>
                        <path d="M 96 58 L 38 98" stroke="#8c621b" stroke-width="2.4" marker-end="url(#arrGold)"/>
                        <text x="119" y="124" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#8c621b" text-anchor="middle">Dry winds · Rain on Coromandel Coast</text>
                      </g>
                    </svg>`
                  },
                  answer: "1. Season: SW Monsoon blows June–September; NE Monsoon blows October–December (retreating / winter monsoon).\n2. Origin & Moisture: SW blows sea-to-land (onshore) carrying heavy moisture; NE blows land-to-sea (offshore) and is dry except after crossing the Bay of Bengal.\n3. Area of Rain: SW gives ~75–85% of India's annual rainfall (West Coast, Ganga Plain, NE India); NE gives winter rainfall mainly to Tamil Nadu (Coromandel Coast) and SE Andhra Pradesh."
                },
                {
                  label: "(iv)",
                  marks: 3,
                  text: "Study the climatic data of Station X below and answer the questions that follow:\n(a) Calculate the annual range of temperature of Station X. [1]\n(b) Name the wettest month and its rainfall. [1]\n(c) Name the wind that brings maximum rainfall to Station X. [1]",
                  table: {
                    headers: ["Month", "J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
                    rows: [
                      ["Temp (°C)", "24.0", "25.4", "26.7", "28.3", "30.0", "28.9", "27.6", "27.4", "27.3", "27.1", "27.0", "25.0"],
                      ["Rain (cm)", "0.25", "0.25", "0", "0", "1.75", "50.2", "61.0", "37.0", "27.0", "4.75", "1.50", "0"]
                    ]
                  },
                  diagramSvg: {
                    caption: "Climograph of Station X (2025 ICSE Board data): bars show monthly rainfall (cm) and line shows monthly mean temperature (°C).",
                    svg: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Station X climograph">
                      <rect x="0" y="0" width="560" height="220" fill="#fdfcfa"/>
                      <!-- Axes -->
                      <line x1="56" y1="24" x2="56" y2="178" stroke="#59606b" stroke-width="1.2"/>
                      <line x1="56" y1="178" x2="500" y2="178" stroke="#59606b" stroke-width="1.2"/>
                      <line x1="500" y1="24" x2="500" y2="178" stroke="#a32c2c" stroke-width="1.2"/>
                      <!-- Left Y labels (Rain 0-70 cm, scale: 154px / 70 = 2.2 px/cm) -->
                      <g font-family="Inter, sans-serif" font-size="10" fill="#1b365d" text-anchor="end">
                        <text x="50" y="181">0</text>
                        <text x="50" y="137">20</text>
                        <text x="50" y="93">40</text>
                        <text x="50" y="49">60</text>
                        <text x="16" y="102" transform="rotate(-90,16,102)" font-weight="600" text-anchor="middle">Rainfall (cm)</text>
                      </g>
                      <!-- Horizontal grid -->
                      <g stroke="#e8e2d7" stroke-width="0.8">
                        <line x1="56" y1="134" x2="500" y2="134"/>
                        <line x1="56" y1="90" x2="500" y2="90"/>
                        <line x1="56" y1="46" x2="500" y2="46"/>
                      </g>
                      <!-- Right Y labels (Temp 20-32°C, scale: 154px / 12 = 12.833 px/°C) -->
                      <g font-family="Inter, sans-serif" font-size="10" fill="#a32c2c" text-anchor="start">
                        <text x="506" y="181">20°</text>
                        <text x="506" y="130">24°</text>
                        <text x="506" y="78">28°</text>
                        <text x="506" y="27">32°</text>
                        <text x="544" y="102" transform="rotate(90,544,102)" font-weight="600" text-anchor="middle">Temp (°C)</text>
                      </g>
                      <!-- Rain Bars (center x = 74.5 + i*37) -->
                      <g fill="#1b365d" opacity="0.85">
                        <rect x="64" y="177.4" width="21" height="0.6"/>
                        <rect x="101" y="177.4" width="21" height="0.6"/>
                        <rect x="138" y="178" width="21" height="0"/>
                        <rect x="175" y="178" width="21" height="0"/>
                        <rect x="212" y="174.1" width="21" height="3.9"/>
                        <rect x="249" y="67.6" width="21" height="110.4"/>
                        <rect x="286" y="43.8" width="21" height="134.2" fill="#2c568c"/>
                        <rect x="323" y="96.6" width="21" height="81.4"/>
                        <rect x="360" y="118.6" width="21" height="59.4"/>
                        <rect x="397" y="167.5" width="21" height="10.5"/>
                        <rect x="434" y="174.7" width="21" height="3.3"/>
                        <rect x="471" y="178" width="21" height="0"/>
                      </g>
                      <!-- Temp Polyline (y = 178 - (T-20)*12.833) -->
                      <polyline fill="none" stroke="#a32c2c" stroke-width="2.2"
                        points="74.5,126.7 111.5,108.7 148.5,92.0 185.5,71.5 222.5,49.7 259.5,63.8 296.5,80.5 333.5,83.0 370.5,84.3 407.5,86.9 444.5,88.2 481.5,113.8"/>
                      <g fill="#a32c2c">
                        <circle cx="74.5" cy="126.7" r="3"/><circle cx="111.5" cy="108.7" r="3"/>
                        <circle cx="148.5" cy="92.0" r="3"/><circle cx="185.5" cy="71.5" r="3"/>
                        <circle cx="222.5" cy="49.7" r="3"/><circle cx="259.5" cy="63.8" r="3"/>
                        <circle cx="296.5" cy="80.5" r="3"/><circle cx="333.5" cy="83.0" r="3"/>
                        <circle cx="370.5" cy="84.3" r="3"/><circle cx="407.5" cy="86.9" r="3"/>
                        <circle cx="444.5" cy="88.2" r="3"/><circle cx="481.5" cy="113.8" r="3"/>
                      </g>
                      <!-- Month Labels -->
                      <g font-family="Inter, sans-serif" font-size="10.5" fill="#1d232b" text-anchor="middle">
                        <text x="74.5" y="194">J</text><text x="111.5" y="194">F</text><text x="148.5" y="194">M</text>
                        <text x="185.5" y="194">A</text><text x="222.5" y="194">M</text><text x="259.5" y="194">J</text>
                        <text x="296.5" y="194" font-weight="700">J</text><text x="333.5" y="194">A</text><text x="370.5" y="194">S</text>
                        <text x="407.5" y="194">O</text><text x="444.5" y="194">N</text><text x="481.5" y="194">D</text>
                      </g>
                      <!-- Legend -->
                      <g transform="translate(200,204)" font-family="Inter, sans-serif" font-size="10.5" fill="#59606b">
                        <rect x="0" y="0" width="12" height="8" fill="#1b365d"/>
                        <text x="16" y="8">Rainfall (cm)</text>
                        <line x1="100" y1="4" x2="118" y2="4" stroke="#a32c2c" stroke-width="2.2"/>
                        <text x="123" y="8">Temperature (°C)</text>
                      </g>
                    </svg>`
                  },
                  answer: "(a) Annual range = Maximum temp − Minimum temp = 30.0 °C (May) − 24.0 °C (Jan) = 6.0 °C.\n(b) Wettest month = July (61.0 cm).\n(c) South-West Monsoon winds (Arabian Sea branch — heavy June–Sept rain + low 6.0 °C range points to a Western Coastal station such as Mumbai / Konkan)."
                }
              ]
            },
            {
              num: "Question 5",
              stem: "Soil Resources",
              marks: 10,
              source: "2025 Board",
              yearGroup: "2025",
              competency: "Understanding & Analysis",
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "State two reasons why Alluvial soil found in the Ganga Plains is very fertile.",
                  answer: "(1) Rich in minerals such as potash, phosphoric acid, and lime.\n(2) Fine loamy texture retains sufficient moisture and is constantly replenished with fresh silt by rivers during annual floods (especially Khadar)."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "Define soil erosion. Name two natural agents responsible for soil erosion in India.",
                  answer: "Soil erosion is the removal/detachment and carrying away of the fertile top layer of soil.\nAgents: Running water (sheet & gully erosion) and wind (arid/semi-arid regions like Rajasthan)."
                },
                {
                  label: "(iii)",
                  marks: 3,
                  text: "Give a geographical reason for each of the following:\n(a) Soil conservation is urgently required in India.\n(b) Red soil requires irrigation for successful crop growth.\n(c) Laterite soil is poor in fertility.",
                  answer: "(a) Heavy monsoon rains, deforestation, overgrazing, and poor farming rapidly strip fertile topsoil, lowering crop yields and causing reservoir siltation and floods.\n(b) Red soil is sandy, porous, and has poor moisture-retention capacity.\n(c) Heavy seasonal rainfall causes intense leaching, washing away soluble silica and lime and leaving behind insoluble iron/aluminium oxides."
                },
                {
                  label: "(iv)",
                  marks: 3,
                  text: "Explain the origin of Black soil (Regur). State two of its important characteristics.",
                  answer: "Origin: Formed in situ by the weathering of volcanic igneous basalt rocks of the Deccan Trap over millions of years.\nCharacteristics: (1) High clay content — swells and becomes sticky when wet, shrinks and forms deep cracks when dry (self-ploughing), giving high moisture retention. (2) Rich in iron, lime, calcium, potassium, aluminium, and magnesium carbonates (ideal for cotton)."
                }
              ]
            },
            {
              num: "Question 6",
              stem: "Natural Vegetation",
              marks: 10,
              source: "2025 Board",
              yearGroup: "2025",
              competency: "Application & Analysis",
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "Extract: 'India lost 2.33 million hectares of tree cover between 2000 and 2023.' State one human or natural cause of this loss and one practical step to reverse it.",
                  answer: "Cause: Deforestation for agriculture/urbanisation/mining OR forest fires.\nStep: Afforestation / reforestation drives, community forestry (Social Forestry / Van Mahotsav), and strict anti-logging enforcement."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "Mention the climatic conditions (rainfall and temperature) required for Tropical Evergreen Forests.",
                  answer: "Rainfall: Over 200 cm annually (well-distributed with short/no dry season).\nTemperature: 25 °C – 27 °C (hot and humid year-round, relative humidity >77%)."
                },
                {
                  label: "(iii)",
                  marks: 3,
                  text: "Give three points of difference between Tropical Deciduous (Monsoon) Forests and Tropical Desert (Thorn) Forests.",
                  answer: "1. Rainfall: Deciduous grows in 100–200 cm (moist) / 70–100 cm (dry); Desert grows in <50 cm (often <25 cm).\n2. Vegetation: Deciduous trees are broad-leaved and shed leaves in dry summer (Teak, Sal, Sandalwood); Desert plants have thorns, small waxy leaves, fleshy stems, and deep taproots (Babool, Cactus, Date Palm).\n3. Regions: Deciduous covers foothills of Himalayas, MP, Odisha, Maharashtra; Desert covers Rajasthan, Gujarat (Kutch), and dry leeward Deccan interiors."
                },
                {
                  label: "(iv)",
                  marks: 3,
                  text: "Give a reason for each:\n(a) India possesses a wide diversity of natural vegetation.\n(b) Forests help improve urban and regional air quality.\n(c) Mangrove trees have stilt/breathing roots (pneumatophores).",
                  answer: "(a) Great variation in relief, climate (temperature and rainfall), and soil types from the Himalayas to coastal deltas and deserts.\n(b) Trees absorb CO₂ during photosynthesis, release O₂, and trap suspended dust and particulate pollutants.\n(c) Waterlogged, oxygen-poor saline mud in tidal deltas prevents ordinary roots from respiring, so pneumatophores grow vertically above water to absorb oxygen while stilt roots anchor against tides."
                }
              ]
            },
            {
              num: "Question 7",
              stem: "Water Resources",
              marks: 10,
              source: "2025 Board",
              yearGroup: "2025",
              competency: "Application & Analysis",
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "State one advantage and one disadvantage of Well irrigation.",
                  answer: "Advantage: Cheap, simple to construct, and gives the farmer independent control over water supply at any time.\nDisadvantage: Can irrigate only a limited area (1–2 hectares) and often dries up in severe summer droughts."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "Mention two practical measures Indian cities can take to overcome urban water scarcity.",
                  answer: "(1) Mandatory rooftop rainwater harvesting to recharge groundwater.\n(2) Recycling and reusing greywater (treated domestic wastewater) for gardening, flushing, and construction; fixing leaking supply pipes."
                },
                {
                  label: "(iii)",
                  marks: 3,
                  text: "Give a geographical reason for each:\n(a) Tank irrigation is NOT popular in the Northern Plains.\n(b) Canal irrigation is well developed in Punjab.\n(c) Not every Indian farmer can install a tube-well.",
                  answer: "(a) Soft alluvial soil absorbs rainwater (does not hold water well without concrete lining) and flat plains lack natural rocky depressions, unlike peninsular India.\n(b) Perennial snow-fed Himalayan rivers (Sutlej, Beas, Ravi), soft flat soil easy to dig canals through, and intensive agriculture.\n(c) High installation cost and dependence on uninterrupted electricity or expensive diesel power."
                },
                {
                  label: "(iv)",
                  marks: 3,
                  text: "State three main objectives of rainwater harvesting.",
                  answer: "(1) Raise the declining underground water table through aquifer recharge.\n(2) Reduce surface runoff, soil erosion, and urban waterlogging/flooding.\n(3) Meet domestic and agricultural water demand during dry summer months."
                }
              ]
            },
            {
              num: "Question 8",
              stem: "Mineral and Energy Resources",
              marks: 10,
              source: "2025 Board",
              yearGroup: "2025",
              competency: "Understanding & Analysis",
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "Name one region in India with high tidal energy potential. State one advantage of geothermal energy.",
                  answer: "Tidal regions: Gulf of Kutch, Gulf of Khambhat (Gujarat), or the Sundarbans (West Bengal).\nGeothermal advantage: Renewable, eco-friendly (minimal greenhouse emissions), and supplies continuous power 24×7 regardless of weather."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "How is biogas produced? Mention one advantage of using biogas in rural India.",
                  answer: "Produced by the anaerobic (oxygen-free) bacterial decomposition of cattle dung, crop residue, and organic waste inside a closed digester tank.\nAdvantage: Clean, smokeless cooking/lighting fuel whose leftover slurry acts as rich organic manure."
                },
                {
                  label: "(iii)",
                  marks: 3,
                  text: "Give a reason for each:\n(a) Iron ore is the backbone of modern industry.\n(b) Windmills are frequently erected on agricultural farmland.\n(c) Coal is still preferred for thermal power generation in India despite its pollution.",
                  answer: "(a) Strong, durable, versatile, and cheap — essential raw material for steel used in machines, railways, buildings, ships, and defence.\n(b) Wind turbines occupy very little ground footprint, letting farmers continue grazing or growing crops right underneath.\n(c) India has vast, cheaply extractable domestic reserves of coal and existing thermal power infrastructure suited for baseload supply."
                },
                {
                  label: "(iv)",
                  marks: 3,
                  text: "With reference to a hydroelectric power station (dam, reservoir, penstock, turbine, generator): state two advantages of hydroelectricity over thermal power, and name one major multipurpose project in North India.",
                  answer: "Advantages: (1) Renewable and pollution-free (no coal burning or ash). (2) Lower running/maintenance cost in the long run once the dam is built, and water can also be reused for irrigation and flood control.\nProject: Bhakra Nangal Dam (on River Sutlej, Punjab/Himachal Pradesh)."
                }
              ]
            },
            {
              num: "Question 9",
              stem: "Agriculture",
              marks: 10,
              source: "2025 Board",
              yearGroup: "2025",
              competency: "Understanding & Application",
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "State the temperature and rainfall conditions required for cultivating groundnut.",
                  answer: "Temperature: 20 °C – 30 °C.\nRainfall: 50 cm – 75 cm (light sandy/loamy soil; dry weather needed during ripening and harvesting)."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "Give two reasons why Maharashtra is a major producer of sugarcane.",
                  answer: "(1) Moisture-retentive black lava soil and warm tropical marine climate produce higher sucrose content.\n(2) Well-developed canal/well irrigation and cooperative sugar mills near farms enable quick crushing."
                },
                {
                  label: "(iii)",
                  marks: 3,
                  text: "Give a reason for each:\n(a) Shade trees are grown on coffee plantations.\n(b) Cheap manual labour is essential for cotton cultivation.\n(c) Tea is grown on hill slopes rather than flat plains.",
                  answer: "(a) Direct intense sunlight harms young coffee bushes and berries; taller trees (like silver oak/banana) filter light and add humus.\n(b) Cotton bolls ripen unevenly and must be hand-picked multiple times without damaging the fibres.\n(c) Tea bushes require heavy rain (>150 cm) but cannot tolerate stagnant water around their roots, so slopes ensure natural drainage."
                },
                {
                  label: "(iv)",
                  marks: 3,
                  text: "Define the following agricultural terms:\n(a) Mixed Farming  (b) Zayad Season  (c) Transplantation",
                  answer: "(a) Mixed Farming: Growing crops and rearing livestock simultaneously on the same farm for steady income.\n(b) Zayad (Zaid): Short summer crop season between Rabi and Kharif (March–June) growing watermelon, cucumber, musk melon, and vegetables.\n(c) Transplantation: Raising rice seedlings first in a small nursery bed and later replanting healthy seedlings by hand into puddled flooded fields to raise yield."
                }
              ]
            },
            {
              num: "Question 10",
              stem: "Manufacturing Industries",
              marks: 10,
              source: "2025 Board",
              yearGroup: "2025",
              competency: "Understanding & Analysis",
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "State two reasons why Kolkata is an important centre of the cotton textile industry.",
                  answer: "(1) Abundant cheap skilled labour and a humid coastal climate that keeps yarn from snapping.\n(2) Easy access to coal (Raniganj), port facilities for importing long-staple cotton/machinery, and a huge local consumer market."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "Why is Karnataka the leading producer of mulberry silk in India?",
                  answer: "(1) Warm, humid moderate climate (~16–30 °C) favours year-round rearing of silkworms and mulberry cultivation.\n(2) Availability of soft iron-free water for reeling and dyeing, plus long-standing skilled craft heritage (Mysuru silk)."
                },
                {
                  label: "(iii)",
                  marks: 3,
                  text: "With reference to the Bhilai Steel Plant (Chhattisgarh), name:\n(a) Its main source of iron ore.\n(b) Its main source of coal.\n(c) The foreign country that collaborated in setting it up.",
                  answer: "(a) Iron ore: Dalli-Rajhara mines (Chhattisgarh).\n(b) Coal: Korba and Jharia coalfields (also Bokaro/Kargali).\n(c) Collaborator: Erstwhile USSR (Russia)."
                },
                {
                  label: "(iv)",
                  marks: 3,
                  text: "Name two by-products of the coal/petrochemical industry and mention one advantage of petrochemical products over traditional raw materials.",
                  answer: "By-products: Coal tar, coal gas, naphtha, benzene, ammonia (any two).\nAdvantage: Petrochemical synthetics (plastics, synthetic fibres, detergents) are cheap, durable, lightweight, easily moulded, and independent of fluctuating agricultural supply."
                }
              ]
            },
            {
              num: "Question 11",
              stem: "Transport",
              marks: 10,
              source: "2025 Board",
              yearGroup: "2025",
              competency: "Application & Analysis",
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "State two reasons why an efficient transport network is important for India's economic development.",
                  answer: "(1) Links raw-material-producing regions with factories and consumer markets, boosting trade and industrialisation.\n(2) Aids rapid movement of perishable farm produce, emergency relief during disasters, and strengthens national integration."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "Mention two advantages of roadways over railways.",
                  answer: "(1) Provides flexible door-to-door service.\n(2) Cheaper to build and maintain over short distances and easier to lay across steep hills and remote rural terrains."
                },
                {
                  label: "(iii)",
                  marks: 3,
                  text: "Name the following:\n(a) The mode of transport offering maximum comfort to elderly passengers on long land journeys.\n(b) The national highway corridor linking Silchar (Assam) to Porbandar (Gujarat).\n(c) The cheapest mode of transport for bulky goods across long distances.",
                  answer: "(a) Railways (spacious sleeper berths, restrooms, smooth ride).\n(b) East-West Corridor (NH-27).\n(c) Waterways (inland/ocean shipping)."
                },
                {
                  label: "(iv)",
                  marks: 3,
                  text: "Give a geographical reason for each:\n(a) Airways are vital in North-East India.\n(b) Railways are densely laid in the Northern Plains.\n(c) Peninsular rivers are unsuitable for inland navigation.",
                  answer: "(a) Rugged mountains, dense forests, frequent floods, and landslides make building roads/railways difficult and slow.\n(b) Flat level terrain lowers construction cost, high population density ensures heavy passenger demand, and productive agriculture drives freight.\n(c) They are seasonal (rain-fed), flow through rocky gorges with rapids/waterfalls, and have shallow fluctuating beds."
                }
              ]
            },
            {
              num: "Question 12",
              stem: "Waste Management",
              marks: 10,
              source: "2025 Board",
              yearGroup: "2025",
              competency: "Evaluation & Application",
              type: "subparts",
              subparts: [
                {
                  label: "(i)",
                  marks: 2,
                  text: "Why has E-waste grown rapidly in India in recent years? Name one toxic heavy metal present in E-waste.",
                  answer: "Reasons: Rapid upgrade cycles of smartphones/computers, falling prices of electronics, and planned obsolescence.\nToxic metals: Lead, mercury, cadmium, or hexavalent chromium (any one)."
                },
                {
                  label: "(ii)",
                  marks: 2,
                  text: "Remembering Wangari Maathai's call to care for the Earth, state two practical steps students can take every day to manage waste at home or school.",
                  answer: "(1) Segregate wet (biodegradable) and dry (recyclable) waste into separate colour-coded bins.\n(2) Carry a reusable cloth bag and steel water bottle; avoid single-use plastics and food wastage."
                },
                {
                  label: "(iii)",
                  marks: 3,
                  text: "Classify each action below under the appropriate 'R' (Reduce, Reuse, or Recycle):\n(a) Turning an empty tin can into a desk pen-stand.\n(b) Processing scrap office paper into handmade greeting cards.\n(c) Serving smaller portions so no cooked food is thrown away.",
                  answer: "(a) Reuse.\n(b) Recycle.\n(c) Reduce."
                },
                {
                  label: "(iv)",
                  marks: 3,
                  text: "Give a reason for each:\n(a) Organic compost/manure should be preferred over chemical fertilisers.\n(b) Single-use polythene bags should be banned.\n(c) Manual scavenging/bare-hand handling of waste must be avoided.",
                  answer: "(a) Organic manure enriches soil humus naturally without causing water eutrophication or soil hardening.\n(b) Non-biodegradable polythene clogs urban drains causing floods, harms stray animals that ingest it, and releases toxic fumes if burnt.\n(c) Exposes workers to severe infectious diseases (hepatitis, cholera, skin infections), sharp medical injuries, and toxic gases."
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
