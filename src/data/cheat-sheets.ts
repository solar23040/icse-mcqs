export type SheetSubject = 'physics' | 'chemistry' | 'maths' | 'biology';

export interface SheetTable {
  headers: string[];
  rows: string[][];
}

export interface SheetItem {
  label: string;
  value: string;
  note?: string;
}

export interface SheetCard {
  title: string;
  badge?: string;
  items?: SheetItem[];
  table?: SheetTable;
  bullets?: string[];
}

export interface SubjectSheet {
  id: SheetSubject;
  title: string;
  code: string;
  subtitle: string;
  accent: string;
  cards: SheetCard[];
}

export const CHEAT_SHEETS: SubjectSheet[] = [
  {
    id: 'physics',
    title: 'Physics',
    code: 'Science Paper 1 · 521',
    subtitle: 'Formulas, SI units, ray-diagram rules, electricity, calorimetry & radioactivity',
    accent: 'indigo',
    cards: [
      {
        title: 'Force, Work, Power & Energy',
        badge: 'Mechanics',
        items: [
          { label: 'Moment of Force (Torque)', value: 'τ = F × d⊥', note: 'SI: N·m (clockwise −, anticlockwise +)' },
          { label: 'Principle of Moments', value: 'Σ Anticlockwise = Σ Clockwise', note: 'Rotational equilibrium' },
          { label: 'Work Done', value: 'W = F · s · cos θ', note: 'SI: Joule (1 J = 10⁷ erg)' },
          { label: 'Power', value: 'P = W / t = F · v', note: 'SI: Watt (1 HP = 746 W)' },
          { label: 'Kinetic Energy', value: 'K = ½ m v² = p² / (2m)', note: 'p = momentum = m·v' },
          { label: 'Gravitational PE', value: 'U = m g h', note: 'Total ME = K + U = constant' },
        ],
      },
      {
        title: 'Machines (Levers & Pulleys)',
        badge: 'Mechanics',
        items: [
          { label: 'Mechanical Advantage', value: 'MA = Load (L) / Effort (E)', note: 'No unit' },
          { label: 'Velocity Ratio', value: 'VR = d_E / d_L', note: 'Equals no. of strands supporting load (n)' },
          { label: 'Efficiency', value: 'η = (MA / VR) × 100%', note: 'Ideal machine: η = 100% (MA = VR)' },
        ],
        table: {
          headers: ['Lever Class', 'Middle', 'MA / VR', 'Examples'],
          rows: [
            ['Class I', 'Fulcrum (F)', 'MA > 1, = 1, or < 1', 'Scissors, see-saw, crowbar'],
            ['Class II', 'Load (L)', 'Always > 1 (Force mult.)', 'Nutcracker, wheelbarrow, bottle opener'],
            ['Class III', 'Effort (E)', 'Always < 1 (Speed mult.)', 'Forceps, tongs, human forearm'],
          ],
        },
      },
      {
        title: 'Light: Refraction, Lenses & Prism',
        badge: 'Optics',
        items: [
          { label: "Snell's Law", value: 'μ = sin i / sin r = c / v = λ_air / λ_med', note: 'μ = Real depth / Apparent depth' },
          { label: 'Critical Angle', value: 'sin i_c = 1 / μ', note: 'TIR occurs when i > i_c (denser → rarer)' },
          { label: 'Lens Formula', value: '1/f = 1/v − 1/u', note: 'Convex: f +ve · Concave: f −ve' },
          { label: 'Magnification', value: 'm = v / u = I / O', note: 'Real inverted: m −ve · Virtual erect: m +ve' },
          { label: 'Power of Lens', value: 'P = 1 / f (in metres)', note: 'SI: Dioptre (D)' },
        ],
        bullets: [
          'Convex lens beyond 2F → real, inverted, diminished (between F & 2F).',
          'Convex lens at 2F → real, inverted, same size (at 2F).',
          'Convex lens between F & O → virtual, erect, magnified (same side).',
          'Concave lens (any position) → always virtual, erect, diminished (between O & F).',
          'EM Spectrum (↑ wavelength, ↓ frequency): γ < X-rays < UV < Visible (VIBGYOR) < IR < Micro < Radio.',
        ],
      },
      {
        title: 'Sound & Echo',
        badge: 'Waves',
        items: [
          { label: 'Wave Equation', value: 'v = f · λ', note: 'Speed of sound in air ≈ 330–340 m/s' },
          { label: 'Echo Distance', value: 'd = (v × t) / 2', note: 'Min. distance in air ≈ 17 m (t = 0.1 s)' },
        ],
        bullets: [
          'Loudness depends on (Amplitude)² — measured in decibel (dB).',
          'Pitch depends on Frequency (Hz).',
          'Quality (Timbre) depends on Waveform / harmonics.',
          'Resonance: forced vibration frequency equals natural frequency → large amplitude.',
        ],
      },
      {
        title: 'Electricity & House Wiring',
        badge: 'Current',
        items: [
          { label: "Ohm's Law", value: 'V = I · R', note: 'Ohmic conductors give straight line through origin' },
          { label: 'Resistance & Resistivity', value: 'R = ρ · l / A', note: 'SI of ρ: Ω·m' },
          { label: 'Series / Parallel', value: 'R_s = R₁ + R₂  |  1/R_p = 1/R₁ + 1/R₂', note: 'Series: same I · Parallel: same V' },
          { label: 'EMF & Internal Res.', value: 'ε = V + I·r = I(R + r)', note: 'V = terminal voltage' },
          { label: 'Electric Power', value: 'P = V·I = I²·R = V²/R', note: 'Energy: E = P·t (1 kWh = 3.6 × 10⁶ J)' },
        ],
        bullets: [
          'Live wire: brown/red (220 V) · Neutral: light blue/black · Earth: green/yellow.',
          'Fuse & switch are ALWAYS connected in the LIVE wire in series.',
          'Household appliances are connected in PARALLEL so each gets 220 V independently.',
        ],
      },
      {
        title: 'Electromagnetism & Rules',
        badge: 'Magnetism',
        bullets: [
          'Right-Hand Thumb Rule: thumb = current (I), curled fingers = magnetic field (B) direction.',
          "Fleming's Left-Hand Rule (Motor): Thumb = Force/Motion, Forefinger = Field (B), Middle = Current (I).",
          "Fleming's Right-Hand Rule (Generator): Thumb = Motion, Forefinger = Field (B), Middle = Induced Current.",
          'Lenz’s Law: induced current opposes the cause producing it (conservation of energy).',
          'Transformer: V_s / V_p = N_s / N_p = I_p / I_s (works on AC only).',
        ],
      },
      {
        title: 'Calorimetry',
        badge: 'Heat',
        items: [
          { label: 'Heat Capacity', value: "C' = Q / Δt = m · c", note: 'SI: J/K' },
          { label: 'Specific Heat Capacity', value: 'Q = m · c · Δt', note: 'Water: c = 4200 J kg⁻¹ K⁻¹' },
          { label: 'Latent Heat', value: 'Q = m · L', note: 'Ice: L = 3.36 × 10⁵ J/kg · Steam: 2.26 × 10⁶ J/kg' },
          { label: 'Principle of Mixtures', value: 'Heat lost = Heat gained', note: 'Assumes no heat loss to surroundings' },
        ],
      },
      {
        title: 'Radioactivity (α, β, γ)',
        badge: 'Modern',
        table: {
          headers: ['Ray', 'Nature', 'Mass / Charge', 'Penetration', 'Ionisation'],
          rows: [
            ['Alpha (α)', '⁴₂He nucleus', '4 u / +2e', 'Lowest (paper)', 'Highest'],
            ['Beta (β)', 'Fast electron (⁰₋₁e)', 'negligible / −e', 'Medium (Al foil)', 'Medium'],
            ['Gamma (γ)', 'EM wave', '0 / 0', 'Highest (thick Pb)', 'Lowest'],
          ],
        },
        bullets: [
          'α decay: Z → Z − 2, A → A − 4 · β decay: Z → Z + 1, A unchanged · γ decay: Z, A unchanged.',
          'Isotopes: same Z, diff A · Isobars: same A, diff Z · Isotones: same (A − Z) neutrons.',
        ],
      },
    ],
  },
  {
    id: 'chemistry',
    title: 'Chemistry',
    code: 'Science Paper 2 · 522',
    subtitle: 'Periodic trends, precipitate colours, industrial processes, compounds & organic chemistry',
    accent: 'emerald',
    cards: [
      {
        title: 'Periodic Properties Trends',
        badge: 'Foundations',
        table: {
          headers: ['Property', 'Across a Period (→)', 'Down a Group (↓)'],
          rows: [
            ['Atomic Size / Radius', 'Decreases', 'Increases'],
            ['Ionisation Potential (IP)', 'Increases', 'Decreases'],
            ['Electron Affinity (EA)', 'Increases', 'Decreases'],
            ['Electronegativity (EN)', 'Increases', 'Decreases'],
            ['Metallic Character', 'Decreases', 'Increases'],
            ['Non-Metallic Character', 'Increases', 'Decreases'],
          ],
        },
      },
      {
        title: 'Analytical Chemistry — Precipitate Colours',
        badge: 'High Yield',
        table: {
          headers: ['Cation', 'With NaOH (small → excess)', 'With NH₄OH (small → excess)'],
          rows: [
            ['Ca²⁺', 'White ppt (insoluble)', 'No ppt / faint'],
            ['Fe²⁺', 'Dirty green ppt (insoluble)', 'Dirty green ppt (insoluble)'],
            ['Fe³⁺', 'Reddish-brown ppt (insoluble)', 'Reddish-brown ppt (insoluble)'],
            ['Cu²⁺', 'Pale blue ppt (insoluble)', 'Pale blue → Deep inky blue soln'],
            ['Zn²⁺', 'Gelatinous white → Soluble', 'Gelatinous white → Soluble'],
            ['Pb²⁺', 'Chalky white → Soluble', 'Chalky white (insoluble)'],
          ],
        },
        bullets: [
          'Amphoteric oxides/hydroxides: ZnO, PbO, Al₂O₃ (react with both acids and strong alkalis like NaOH).',
        ],
      },
      {
        title: 'Chemical Bonding',
        badge: 'Foundations',
        table: {
          headers: ['Type', 'Formation', 'Examples', 'Key Property'],
          rows: [
            ['Electrovalent (Ionic)', 'Transfer of e⁻ (metal → non-metal)', 'NaCl, MgO, CaCl₂', 'High MP/BP; conducts when molten/aq'],
            ['Covalent', 'Mutual sharing of e⁻', 'H₂O, CH₄, CO₂, N₂', 'Low MP/BP; poor conductor'],
            ['Coordinate (Dative)', 'Shared pair donated by 1 atom', 'NH₄⁺, H₃O⁺', 'Shown with arrow (→)'],
          ],
        },
      },
      {
        title: 'Industrial Processes',
        badge: 'High Yield',
        table: {
          headers: ['Process', 'Product', 'Catalyst / Key Condition'],
          rows: [
            ['Haber', 'Ammonia (NH₃)', 'Fe catalyst, Mo promoter, 450–500 °C, 200 atm'],
            ['Ostwald', 'Nitric Acid (HNO₃)', 'Pt gauze catalyst, 800 °C (NH₃ + O₂ → NO)'],
            ['Contact', 'Sulphuric Acid (H₂SO₄)', 'V₂O₅ catalyst, 450 °C, 1–2 atm (via oleum)'],
            ['Bayer', 'Pure Al₂O₃ from bauxite', 'Hot conc. NaOH (leaching)'],
            ['Hall-Héroult', 'Aluminium (Al)', 'Electrolytic reduction with cryolite (Na₃AlF₆)'],
          ],
        },
      },
      {
        title: 'Study of Compounds — Key Tests',
        badge: 'Compounds',
        items: [
          { label: 'HCl Gas', value: 'Dense white fumes with NH₃ (NH₄Cl)', note: 'Fountain exp: blue litmus → red' },
          { label: 'NH₃ Gas', value: 'Turns red litmus blue; dense white fumes with HCl', note: 'Brown ppt with Nessler’s reagent' },
          { label: 'HNO₃ (Nitrate Test)', value: 'Brown Ring Test', note: 'Freshly prepared FeSO₄ + conc. H₂SO₄' },
          { label: 'Conc. H₂SO₄', value: 'Dehydrating & oxidising agent', note: 'Chars sugar → black spongy carbon' },
          { label: 'Aqua Regia', value: '3 parts conc. HCl : 1 part conc. HNO₃', note: 'Dissolves gold & platinum' },
        ],
      },
      {
        title: 'Metallurgy — Key Ores & Alloys',
        badge: 'Metals',
        table: {
          headers: ['Metal / Alloy', 'Ore / Composition', 'Use'],
          rows: [
            ['Aluminium (Al)', 'Bauxite (Al₂O₃·2H₂O), Cryolite', 'Aircraft, cables, utensils'],
            ['Iron (Fe)', 'Haematite (Fe₂O₃), Magnetite (Fe₃O₄)', 'Construction, machinery'],
            ['Zinc (Zn)', 'Zinc blende (ZnS), Calamine (ZnCO₃)', 'Galvanisation, brass'],
            ['Brass', 'Cu + Zn', 'Musical instruments, hardware'],
            ['Bronze', 'Cu + Sn', 'Statues, coins, bells'],
            ['Duralumin', 'Al + Cu + Mg + Mn', 'Aircraft bodies (light & strong)'],
            ['Solder', 'Pb + Sn (low MP)', 'Electrical welding'],
            ['Stainless Steel', 'Fe + Cr + Ni + C', 'Cutlery, surgical tools'],
          ],
        },
      },
      {
        title: 'Organic Chemistry & IUPAC',
        badge: 'Organic',
        table: {
          headers: ['Series', 'General Formula', 'Functional Group', 'Suffix'],
          rows: [
            ['Alkane', 'CₙH₂ₙ₊₂', 'C–C (single, sat.)', '-ane'],
            ['Alkene', 'CₙH₂ₙ', 'C=C (double, unsat.)', '-ene'],
            ['Alkyne', 'CₙH₂ₙ₋₂', 'C≡C (triple, unsat.)', '-yne'],
            ['Alcohol', 'CₙH₂ₙ₊₁OH', '–OH', '-ol'],
            ['Aldehyde', 'CₙH₂ₙ₊₁CHO', '–CHO', '-al'],
            ['Carboxylic Acid', 'CₙH₂ₙ₊₁COOH', '–COOH', '-oic acid'],
          ],
        },
        bullets: [
          'Unsaturation test: decolourises brown bromine water (Br₂ in CCl₄).',
          'Esterification: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ (fruity smell) + H₂O (conc. H₂SO₄).',
          'Ethanol dehydration (conc. H₂SO₄, 170 °C) → Ethene (C₂H₄) + H₂O.',
        ],
      },
      {
        title: 'Mole Concept & Electrolysis',
        badge: 'Numericals',
        items: [
          { label: 'Moles (n)', value: 'n = m / M = N / N_A = V / 22.4 L (STP)', note: 'N_A = 6.022 × 10²³' },
          { label: 'Molecular Formula', value: 'MF = n × EF  where  n = MM / EFM', note: 'MM = 2 × Vapour Density (VD)' },
          { label: 'Electrolysis Rule', value: 'AN OX · RED CAT', note: 'Oxidation at Anode (+), Reduction at Cathode (−)' },
          { label: 'Electroplating', value: 'Article = Cathode · Plating metal = Anode', note: 'Use low steady DC + soluble salt electrolyte' },
        ],
      },
    ],
  },
  {
    id: 'maths',
    title: 'Mathematics',
    code: 'Code 511',
    subtitle: 'Commercial maths, algebra, coordinate geometry, circles, mensuration, trig & statistics',
    accent: 'amber',
    cards: [
      {
        title: 'Commercial Maths (GST, RD, Shares)',
        badge: 'Commercial',
        items: [
          { label: 'Intra-state GST', value: 'CGST = SGST = ½ × GST', note: 'Inter-state: IGST = full GST' },
          { label: 'RD Interest', value: 'I = P × [n(n+1) / 24] × (r / 100)', note: 'n = total months, P = monthly deposit' },
          { label: 'RD Maturity Value', value: 'MV = (P × n) + I', note: '' },
          { label: 'No. of Shares', value: 'N = Investment / MV', note: 'MV = Market Value, NV = Nominal Value' },
          { label: 'Annual Dividend', value: 'D = N × (d% / 100) × NV', note: 'Return % = (D / Investment) × 100' },
        ],
      },
      {
        title: 'Quadratic Equations & Theorems',
        badge: 'Algebra',
        items: [
          { label: 'Quadratic Formula', value: 'x = (−b ± √(b² − 4ac)) / (2a)', note: 'For ax² + bx + c = 0' },
          { label: 'Discriminant (D)', value: 'D = b² − 4ac', note: 'D>0 real distinct · D=0 equal · D<0 imaginary' },
          { label: 'Remainder Theorem', value: 'Remainder = f(−b/a)', note: 'When f(x) divided by (ax + b)' },
          { label: 'Factor Theorem', value: '(x − a) is factor ⇔ f(a) = 0', note: '' },
          { label: 'Componendo-Dividendo', value: 'a/b = c/d ⇒ (a+b)/(a−b) = (c+d)/(c−d)', note: '' },
        ],
      },
      {
        title: 'AP, GP & Matrices',
        badge: 'Algebra',
        items: [
          { label: 'AP nth Term', value: 't_n = a + (n − 1)d', note: 'd = common difference' },
          { label: 'AP Sum', value: 'S_n = (n/2)[2a + (n−1)d] = (n/2)(a + l)', note: 'l = last term' },
          { label: 'GP nth Term', value: 't_n = a · rⁿ⁻¹', note: 'r = common ratio' },
          { label: 'GP Sum (r ≠ 1)', value: 'S_n = a(rⁿ − 1)/(r − 1)', note: 'Or a(1 − rⁿ)/(1 − r) if |r| < 1' },
          { label: 'Matrix Mult.', value: '(m × n) · (n × p) → (m × p)', note: 'NOT commutative: AB ≠ BA' },
        ],
      },
      {
        title: 'Coordinate Geometry',
        badge: 'Geometry',
        items: [
          { label: 'Reflection in x-axis', value: '(x, y) → (x, −y)', note: 'M_x' },
          { label: 'Reflection in y-axis', value: '(x, y) → (−x, y)', note: 'M_y' },
          { label: 'Reflection in Origin', value: '(x, y) → (−x, −y)', note: 'M_O' },
          { label: 'Section Formula', value: '((m₁x₂+m₂x₁)/(m₁+m₂), (m₁y₂+m₂y₁)/(m₁+m₂))', note: 'Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2)' },
          { label: 'Centroid of △', value: '((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)', note: '' },
          { label: 'Slope & Line', value: 'm = (y₂−y₁)/(x₂−x₁)  |  y − y₁ = m(x − x₁)', note: 'Parallel: m₁=m₂ · Perp: m₁·m₂ = −1' },
        ],
      },
      {
        title: 'Mensuration (3D Solids)',
        badge: 'High Yield',
        table: {
          headers: ['Solid', 'CSA', 'TSA', 'Volume'],
          rows: [
            ['Cylinder', '2πrh', '2πr(r + h)', 'πr²h'],
            ['Cone (l²=r²+h²)', 'πrl', 'πr(r + l)', '⅓ πr²h'],
            ['Sphere', '4πr²', '4πr²', '⁴⁄₃ πr³'],
            ['Hemisphere', '2πr²', '3πr²', '⅔ πr³'],
            ['Hollow Cylinder', '2πh(R+r)', '2π(R+r)(R−r+h)', 'πh(R²−r²)'],
          ],
        },
      },
      {
        title: 'Trigonometry — Identities & Values',
        badge: 'High Yield',
        items: [
          { label: 'Pythagorean 1', value: 'sin²θ + cos²θ = 1', note: '' },
          { label: 'Pythagorean 2', value: '1 + tan²θ = sec²θ', note: '' },
          { label: 'Pythagorean 3', value: '1 + cot²θ = cosec²θ', note: '' },
        ],
        table: {
          headers: ['θ', '0°', '30°', '45°', '60°', '90°'],
          rows: [
            ['sin θ', '0', '1/2', '1/√2', '√3/2', '1'],
            ['cos θ', '1', '√3/2', '1/√2', '1/2', '0'],
            ['tan θ', '0', '1/√3', '1', '√3', '∞'],
          ],
        },
      },
      {
        title: 'Circles, Tangents & Similarity',
        badge: 'Geometry',
        bullets: [
          'Angle at centre = 2 × angle at remaining circumference on same arc.',
          'Angle in a semicircle = 90°; angles in the same segment are equal.',
          'Opposite angles of a cyclic quadrilateral are supplementary (sum = 180°).',
          'Tangent ⊥ radius at point of contact; two tangents from external point are equal.',
          'Alternate Segment Theorem: angle between tangent & chord = angle in alternate segment.',
          'Intersecting chord / tangent-secant: PT² = PA × PB.',
          'Similar △ areas: Area(△₁)/Area(△₂) = (side₁/side₂)² = k².',
        ],
      },
      {
        title: 'Statistics & Probability',
        badge: 'Data',
        items: [
          { label: 'Mean (Step Deviation)', value: 'x̄ = A + (Σfd / Σf) × i', note: 'd = (x − A) / i' },
          { label: 'Quartiles (Ogive)', value: 'Q₁ = N/4 · Median Q₂ = N/2 · Q₃ = 3N/4', note: 'IQR = Q₃ − Q₁' },
          { label: 'Probability', value: 'P(E) = Favourable / Total', note: '0 ≤ P(E) ≤ 1 · P(not E) = 1 − P(E)' },
        ],
      },
    ],
  },
  {
    id: 'biology',
    title: 'Biology',
    code: 'Science Paper 3 · 523',
    subtitle: 'Cell division, genetics, plant physiology, human anatomy, sense organs & endocrine glands',
    accent: 'rose',
    cards: [
      {
        title: 'Cell Division: Mitosis vs Meiosis',
        badge: 'Cell Biology',
        table: {
          headers: ['Feature', 'Mitosis', 'Meiosis'],
          rows: [
            ['Location', 'Somatic (body) cells', 'Reproductive (germ) cells'],
            ['Daughter cells', '2 identical diploid (2n)', '4 distinct haploid (n)'],
            ['Purpose', 'Growth, repair, replacement', 'Gamete formation, variation'],
            ['Crossing over', 'Absent', 'Present (Prophase I)'],
          ],
        },
        bullets: [
          'PMAT: Prophase (condense, spindle forms) → Metaphase (equator) → Anaphase (chromatids separate) → Telophase (nuclei reform).',
        ],
      },
      {
        title: 'Genetics — Mendel & Disorders',
        badge: 'Genetics',
        items: [
          { label: 'Monohybrid F₂', value: 'Phenotype 3:1 · Genotype 1:2:1', note: 'Tall : Dwarf (TT : Tt : tt)' },
          { label: 'Dihybrid F₂', value: 'Phenotype 9:3:3:1', note: 'Law of Independent Assortment' },
          { label: 'Sex-linked Disorders', value: 'Haemophilia & Colour Blindness', note: 'X-linked recessive (criss-cross inheritance)' },
        ],
      },
      {
        title: 'Plant Physiology & Hormones',
        badge: 'Plants',
        table: {
          headers: ['Hormone', 'Main Effect'],
          rows: [
            ['Auxin', 'Cell elongation, apical dominance, phototropism'],
            ['Gibberellin', 'Stem elongation, breaks seed dormancy'],
            ['Cytokinin', 'Promotes cell division, delays leaf senescence'],
            ['Ethylene', 'Fruit ripening (gaseous hormone)'],
            ['Abscisic Acid (ABA)', 'Growth inhibitor, closes stomata (stress hormone)'],
          ],
        },
        bullets: [
          'Photosynthesis: 6CO₂ + 12H₂O →(light, chlorophyll) C₆H₁₂O₆ + 6O₂ + 6H₂O.',
          'Light reaction (thylakoid/grana): photolysis of water → O₂, ATP, NADPH.',
          'Dark reaction (stroma): CO₂ fixed → glucose.',
          'Transpiration loss: Stomata (~90%) > Cuticle > Lenticels. Guttation occurs via hydathodes.',
        ],
      },
      {
        title: 'Human Circulation & Excretion',
        badge: 'Anatomy',
        items: [
          { label: 'Heart Pacemaker', value: 'SA Node (right atrium)', note: 'AV node conducts to ventricles' },
          { label: 'Heart Sounds', value: 'LUB (AV valves close) · DUB (semilunar close)', note: '' },
          { label: 'Portal Vein', value: 'Hepatic Portal Vein', note: 'Intestine → Liver (nutrient-rich)' },
          { label: 'Kidney Unit', value: 'Nephron', note: 'Ultrafiltration (Bowman’s capsule) → Reabsorption → Secretion' },
          { label: 'Blood Vessels', value: 'Artery (thick wall, no valves) · Vein (thin, valves)', note: 'Exception: Pulmonary artery carries deoxygenated blood' },
        ],
      },
      {
        title: 'Nervous System & Sense Organs',
        badge: 'Control',
        items: [
          { label: 'Cerebrum', value: 'Intelligence, memory, voluntary actions', note: 'Largest part of brain' },
          { label: 'Cerebellum', value: 'Balance, posture, muscular coordination', note: '' },
          { label: 'Medulla Oblongata', value: 'Involuntary: heartbeat, breathing, swallowing', note: '' },
          { label: 'Myopia (short sight)', value: 'Image in front of retina → Concave lens', note: '' },
          { label: 'Hypermetropia (long)', value: 'Image behind retina → Convex lens', note: '' },
          { label: 'Astigmatism', value: 'Uneven cornea → Cylindrical lens', note: '' },
        ],
        bullets: [
          'Ear hearing organ: Organ of Corti inside Cochlea.',
          'Ear balance: Semicircular canals (dynamic) & Vestibule/utriculus-sacculus (static).',
        ],
      },
      {
        title: 'Endocrine System — High-Yield Table',
        badge: 'High Yield',
        table: {
          headers: ['Gland', 'Hormone', 'Hypo (Too little)', 'Hyper (Too much)'],
          rows: [
            ['Pituitary (ant.)', 'Growth Hormone (GH)', 'Dwarfism', 'Gigantism / Acromegaly'],
            ['Pituitary (post.)', 'ADH (Vasopressin)', 'Diabetes insipidus', 'Water retention'],
            ['Thyroid', 'Thyroxine (iodine)', 'Cretinism / Simple Goitre / Myxoedema', 'Exophthalmic Goitre'],
            ['Pancreas (β)', 'Insulin', 'Diabetes mellitus (↑ glucose)', 'Hypoglycaemia'],
            ['Adrenal medulla', 'Adrenaline', 'Low stress response', 'Fight-or-flight surge'],
          ],
        },
      },
      {
        title: 'Reproduction & Pollution',
        badge: 'Ecology',
        items: [
          { label: 'Fertilisation Site', value: 'Oviduct (Fallopian tube)', note: 'Implantation in uterus wall' },
          { label: 'Placenta', value: 'Nutrient/O₂/waste exchange; hormone barrier', note: 'Connects foetus & mother' },
          { label: 'Contraception', value: 'Vasectomy (male) · Tubectomy (female)', note: 'Permanent surgical methods' },
          { label: 'Greenhouse Gases', value: 'CO₂, CH₄, N₂O, CFCs', note: 'Cause global warming' },
          { label: 'Ozone Depletion', value: 'CFCs (Chlorofluorocarbons)', note: 'UV radiation increase' },
        ],
      },
    ],
  },
];
