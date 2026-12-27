// ICSE Class 10 (2027) — Chapter Search across Compiled Papers & Board/Specimen MCQ Pool
(function () {
  "use strict";

  const OPTION_LETTERS = ["a", "b", "c", "d", "e"];

  const SUBJECT_LABELS = {
    history: "History & Civics",
    "english-lang": "English Language",
    "english-lit": "English Literature",
    geography: "Geography",
    economics: "Economics",
    hindi: "Hindi",
    pe: "Physical Education",
    maths: "Mathematics",
    physics: "Physics",
    chemistry: "Chemistry",
    biology: "Biology",
    "mass-media": "Mass Media"
  };

  // Curated chapter keywords per subject so structured 80m/100m paper questions
  // and MCQs can be reliably matched and browsed by chapter name.
  const CHAPTER_KEYWORDS = {
    history: [
      { label: "Union Parliament", keys: ["parliament", "lok sabha", "rajya sabha", "speaker", "money bill", "no-confidence", "session", "quorum", "adjournment", "union legislature"] },
      { label: "President & Prime Minister", keys: ["president", "vice-president", "prime minister", "cabinet", "council of ministers", "impeachment", "ordinance", "emergency"] },
      { label: "Supreme Court & Judiciary", keys: ["supreme court", "high court", "judiciary", "judge", "writ", "habeas corpus", "mandamus", "certiorari", "appellate", "original jurisdiction", "lok adalat", "judicial review"] },
      { label: "Revolt of 1857", keys: ["1857", "revolt", "first war of independence", "mangal pandey", "enfield", "doctrine of lapse", "nanasaheb", "rani lakshmi", "bahadur shah", "queen's proclamation", "greased cartridge"] },
      { label: "National Movement (1885–1918)", keys: ["congress", "early nationalist", "assertive nationalist", "moderates", "extremists", "tilak", "gokhale", "dadabhai", "partition of bengal", "swadeshi", "boycott", "muslim league", "lucknow pact", "home rule"] },
      { label: "Gandhian Era", keys: ["gandhi", "non-cooperation", "khilafat", "chauri chaura", "civil disobedience", "dandi", "salt march", "quit india", "cripps", "cabinet mission", "mountbatten", "ina", "subhas", "forward bloc", "independence act", "simon commission", "rowlatt", "jallianwala"] },
      { label: "World Wars & Dictatorships", keys: ["world war", "first world war", "second world war", "versailles", "league of nations", "hitler", "nazism", "mussolini", "fascism", "sarajevo", "pearl harbour", "axis", "allied", "cold war"] },
      { label: "United Nations & NAM", keys: ["united nations", "un ", "security council", "general assembly", "icj", "unesco", "unicef", "who", "veto", "non-aligned", "nam", "panchsheel", "bandung"] }
    ],
    "english-lang": [
      { label: "Composition & Essay", keys: ["composition", "essay", "narrative", "descriptive", "argumentative", "story", "picture composition"] },
      { label: "Letter Writing", keys: ["letter", "formal letter", "informal letter", "editor", "municipal", "complaint"] },
      { label: "Notice & Email", keys: ["notice", "email", "e-mail", "inter-school", "competition", "principal"] },
      { label: "Comprehension & Summary", keys: ["comprehension", "passage", "summary", "50 words", "grid", "meaning", "synonym", "infer", "tone"] },
      { label: "Tenses & Verb Forms", keys: ["tense", "verb", "passive", "active", "fill in", "numbered blanks", "grammar"] },
      { label: "Prepositions", keys: ["preposition", "phrasal", "appropriate word", "blanks"] },
      { label: "Synthesis of Sentences", keys: ["synthesis", "join", "combine", "without using and", "but or so", "so...that", "too...to"] },
      { label: "Transformation of Sentences", keys: ["transformation", "rewrite", "no sooner", "hardly", "unless", "although", "reported speech", "indirect", "direct", "degree", "question tag", "neither", "not only"] }
    ],
    "english-lit": [
      { label: "Julius Caesar", keys: ["julius caesar", "caesar", "brutus", "antony", "cassius", "portia", "calpurnia", "cinna", "octavius", "titinius", "pindarus", "messala", "lucilius", "philippi", "sardis", "act iii", "act iv", "act v", "senate", "ides of march"] },
      { label: "With the Photographer", keys: ["photographer", "leacock", "delphi", "photo", "studio", "drooping"] },
      { label: "The Elevator", keys: ["elevator", "martin", "fat lady", "sleator", "18th floor", "stairs"] },
      { label: "The Girl Who Can", keys: ["girl who can", "adjoa", "nana", "maami", "hasodzi", "thin legs", "runner", "ama ata aidoo"] },
      { label: "The Pedestrian", keys: ["pedestrian", "leonard mead", "bradbury", "police car", "2053", "cloverleaf"] },
      { label: "The Last Lesson", keys: ["last lesson", "m. hamel", "franz", "alsace", "lorraine", "daudet", "prussian", "vive la france"] },
      { label: "Haunted Houses", keys: ["haunted houses", "longfellow", "phantoms", "impalpable", "spirit-world"] },
      { label: "The Glove and the Lions", keys: ["glove and the lions", "king francis", "de lorge", "leigh hunt", "lady", "vanity"] },
      { label: "When Great Trees Fall", keys: ["great trees fall", "maya angelou", "lions hunker", "elephants lumber", "souls"] },
      { label: "A Considerable Speck", keys: ["considerable speck", "robert frost", "mite", "ink", "manuscript", "intelligence"] },
      { label: "The Power of Music", keys: ["power of music", "bhishma lochan", "sukumar ray", "billy goat", "bullock-carts"] }
    ],
    geography: [
      { label: "Topographical Maps", keys: ["topo", "topographical", "g43s10", "grid", "four-figure", "six-figure", "eastings", "northings", "contour", "spot height", "triangulated", "drainage", "settlement", "scale", "causeway", "siphon", "cart track"] },
      { label: "Map of India", keys: ["map of india", "mark and label", "identify", "river", "mountain", "plateau", "gulf", "strait", "coromandel", "malabar", "nilgiri", "vindhya", "satpura", "karakoram"] },
      { label: "Climate of India", keys: ["climate", "monsoon", "western disturbance", "loo", "kalbaisakhi", "mango shower", "retreating monsoon", "coromandel", "rain shadow", "annual range", "temperature", "rainfall"] },
      { label: "Soil Resources", keys: ["soil", "alluvial", "black soil", "regur", "red soil", "laterite", "leaching", "erosion", "gully", "sheet", "conservation", "afforestation", "khadar", "bhangar"] },
      { label: "Natural Vegetation", keys: ["vegetation", "forest", "evergreen", "deciduous", "thorn", "mangrove", "littoral", "sundarbans", "montane", "teak", "mahogany", "sal", "deforestation"] },
      { label: "Water Resources", keys: ["water", "irrigation", "well", "tube well", "canal", "tank", "drip", "sprinkler", "rainwater harvesting", "percolation", "recharge"] },
      { label: "Minerals & Energy", keys: ["mineral", "iron ore", "manganese", "bauxite", "copper", "coal", "petroleum", "natural gas", "solar", "wind", "hydroelectric", "biogas", "nuclear", "bhakra", "hirakud"] },
      { label: "Agriculture", keys: ["agriculture", "crop", "kharif", "rabi", "zaid", "rice", "wheat", "millet", "pulses", "sugarcane", "cotton", "jute", "tea", "coffee", "oilseed", "subsistence", "plantation"] },
      { label: "Manufacturing Industries", keys: ["industry", "manufacturing", "agro-based", "mineral-based", "iron and steel", "tata", "bhilai", "rourkela", "sugar", "cotton textile", "silk", "petrochemical", "electronics", "software"] },
      { label: "Transport", keys: ["transport", "roadway", "railway", "golden quadrilateral", "expressway", "waterway", "port", "airway", "pawan hans", "gauge"] },
      { label: "Waste Management", keys: ["waste", "segregation", "composting", "vermicomposting", "landfill", "incineration", "e-waste", "3 r", "reduce", "reuse", "recycle", "biodegradable", "eutrophication", "biomagnification"] }
    ],
    economics: [
      { label: "Factors of Production", keys: ["factor of production", "land", "labour", "capital", "entrepreneur", "division of labour", "productivity", "fixed capital", "circulating capital"] },
      { label: "Demand & Supply", keys: ["demand", "supply", "elasticity", "law of demand", "law of supply", "substitute", "complementary", "giffen", "inferior", "movement along", "shift in"] },
      { label: "Market Structures", keys: ["market", "perfect competition", "monopoly", "monopolistic", "oligopoly", "monopsony", "price taker", "product differentiation"] },
      { label: "Money & Banking", keys: ["money", "barter", "central bank", "rbi", "commercial bank", "crr", "slr", "repo rate", "bank rate", "open market", "credit creation", "deposit", "currency"] },
      { label: "Inflation", keys: ["inflation", "deflation", "creeping", "walking", "running", "hyperinflation", "demand-pull", "cost-push", "cpi", "wpi", "purchasing power"] },
      { label: "Public Finance", keys: ["public finance", "tax", "direct tax", "indirect tax", "gst", "progressive", "regressive", "proportional", "budget", "fiscal deficit", "public debt", "public expenditure", "revenue"] },
      { label: "Consumer Awareness", keys: ["consumer", "copra", "adulteration", "rti", "isi", "agmark", "hallmark", "fssai", "exploitation", "redressal", "district commission"] }
    ],
    hindi: [
      { label: "निबंध / Essay", keys: ["निबंध", "essay", "विषय"] },
      { label: "पत्र लेखन / Letter", keys: ["पत्र", "औपचारिक", "अनौपचारिक", "letter"] },
      { label: "अपठित गद्यांश / Passage", keys: ["गद्यांश", "अपठित", "passage"] },
      { label: "व्याकरण / Grammar", keys: ["व्याकरण", "पर्यायवाची", "विलोम", "मुहावरे", "भाववाचक", "विशेषण", "तत्सम", "तद्भव", "वाक्य", "शुद्ध", "लिंग", "वचन"] },
      { label: "साहित्य सागर / Sahitya Sagar", keys: ["बात अठन्नी", "काकी", "महायज्ञ", "नेताजी", "अपना-अपना भाग्य", "बड़े घर की बेटी", "संदेह", "भीड़ में खोया", "भेड़ें और भेड़िए", "दो कलाकार", "साखी", "गिरिधर", "स्वर्ग बना सकते", "वह जन्मभूमि", "मेघ आए", "सूर के पद", "विनय के पद", "भिक्षुक", "चलना हमारा काम", "मातृ मंदिर"] },
      { label: "एकांकी संचय / Ekanki Sanchay", keys: ["संस्कार और भावना", "बहू की विदा", "मातृभूमि का मान", "सूखी डाली", "महाभारत की एक साँझ", "दीपदान"] },
      { label: "नया रास्ता / Naya Rasta", keys: ["नया रास्ता", "मीनू", "अमित", "नीलिमा", "मायाराम"] }
    ],
    pe: [
      { label: "Human Growth & Development", keys: ["growth", "development", "infancy", "childhood", "adolescence", "adulthood", "heredity", "environment", "somatotype", "endomorph", "mesomorph", "ectomorph"] },
      { label: "Physical Fitness & Training", keys: ["fitness", "strength", "endurance", "speed", "flexibility", "agility", "coordination", "balance", "warming up", "cooling down", "circuit training", "interval", "fartlek", "isotonic", "isometric"] },
      { label: "Sports Injuries & Safety", keys: ["injury", "sprain", "strain", "fracture", "dislocation", "contusion", "abrasion", "rice", "price", "first aid", "concussion", "shin splint", "tennis elbow", "acl"] },
      { label: "Health & Nutrition", keys: ["nutrition", "balanced diet", "carbohydrate", "protein", "fat", "vitamin", "mineral", "dehydration", "bmi", "obesity", "hygiene", "sleep", "posture"] },
      { label: "Cricket", keys: ["cricket", "lbw", "wicket", "stump", "crease", "pitch", "yorker", "bouncer", "no ball", "wide", "powerplay", "follow-on", "umpire"] },
      { label: "Football", keys: ["football", "soccer", "offside", "penalty", "corner kick", "throw-in", "free kick", "red card", "yellow card", "goalpost", "kick-off"] },
      { label: "Hockey", keys: ["hockey", "bully", "penalty corner", "flick", "push", "scoop", "dribbling", "shooting circle", "23m"] },
      { label: "Basketball", keys: ["basketball", "dribble", "lay-up", "rebound", "travelling", "double dribble", "free throw", "3-second", "24-second", "backboard"] },
      { label: "Volleyball", keys: ["volleyball", "libero", "spike", "smash", "block", "rotation", "antenna", "dig", "set", "carry"] },
      { label: "Badminton", keys: ["badminton", "shuttlecock", "smash", "drop shot", "clear", "rally", "deuce", "service court", "fault", "let"] }
    ],
    maths: [
      { label: "GST & Banking", keys: ["gst", "cgst", "sgst", "igst", "recurring deposit", "rd", "maturity value", "interest", "bank"] },
      { label: "Shares & Dividends", keys: ["share", "dividend", "nominal value", "market value", "par", "premium", "discount", "return"] },
      { label: "Linear Inequations", keys: ["inequation", "number line", "solution set", "real", "integer", "natural", "whole"] },
      { label: "Quadratic Equations", keys: ["quadratic", "discriminant", "roots", "factorisation", "formula", "nature of roots", "real and equal"] },
      { label: "Ratio & Proportion", keys: ["ratio", "proportion", "componendo", "dividendo", "mean proportional", "third proportional", "fourth proportional", "continued proportion"] },
      { label: "Remainder & Factor Theorem", keys: ["remainder", "factor theorem", "polynomial", "f(x)", "divisible", "factorise"] },
      { label: "Matrices", keys: ["matrix", "matrices", "order", "identity matrix", "null matrix", "transpose", "determinant"] },
      { label: "AP & GP", keys: ["arithmetic progression", "ap ", "a.p", "geometric progression", "gp ", "g.p", "common difference", "common ratio", "nth term", "sum of"] },
      { label: "Coordinate Geometry", keys: ["reflection", "section formula", "midpoint", "centroid", "slope", "gradient", "equation of line", "collinear", "perpendicular", "parallel", "invariant"] },
      { label: "Similarity & Loci", keys: ["similar", "similarity", "triangle", "locus", "loci", "scale factor", "map scale", "aaa", "sas", "sss"] },
      { label: "Circles & Tangents", keys: ["circle", "tangent", "chord", "cyclic", "quadrilateral", "arc", "circumference", "incentre", "circumcentre", "secant", "angle at centre"] },
      { label: "Mensuration", keys: ["cylinder", "cone", "sphere", "hemisphere", "volume", "surface area", "curved surface", "slant height", "melted", "recast"] },
      { label: "Trigonometry", keys: ["sin", "cos", "tan", "cosec", "sec", "cot", "trigonometr", "height", "elevation", "depression", "identity", "tower", "cliff"] },
      { label: "Statistics", keys: ["mean", "median", "mode", "ogive", "histogram", "quartile", "interquartile", "cumulative frequency", "step deviation", "assumed mean"] },
      { label: "Probability", keys: ["probability", "dice", "die", "coin", "card", "deck", "random", "marble", "bag", "event", "sample space"] }
    ],
    physics: [
      { label: "Force, Work & Energy", keys: ["force", "torque", "moment of force", "couple", "equilibrium", "centre of gravity", "work", "power", "energy", "kinetic", "potential", "conservation of energy", "centripetal", "centrifugal"] },
      { label: "Machines", keys: ["machine", "pulley", "lever", "mechanical advantage", "velocity ratio", "efficiency", "load", "effort", "block and tackle", "class i", "class ii", "class iii"] },
      { label: "Light & Refraction", keys: ["refraction", "refractive index", "snell", "critical angle", "total internal reflection", "prism", "dispersion", "lens", "convex", "concave", "focal length", "magnification", "power of lens", "spectrum", "electromagnetic", "ultraviolet", "infrared"] },
      { label: "Sound", keys: ["sound", "echo", "resonance", "vibration", "damped", "forced", "pitch", "loudness", "quality", "timbre", "decibel", "frequency", "ultrasonic", "sonar"] },
      { label: "Electricity & Circuits", keys: ["current", "ohm", "resistance", "resistivity", "emf", "terminal voltage", "internal resistance", "series", "parallel", "power", "kwh", "watt", "fuse", "earthing", "mcb", "live wire", "neutral", "house wiring"] },
      { label: "Electromagnetism", keys: ["magnet", "electromagnet", "solenoid", "fleming", "lorentz", "motor", "generator", "induction", "faraday", "lenz", "transformer", "ac", "dc", "right-hand thumb"] },
      { label: "Calorimetry", keys: ["calorimetr", "specific heat", "latent heat", "heat capacity", "principle of mixtures", "melting", "freezing", "boiling", "joule", "calorie", "thermal"] },
      { label: "Radioactivity", keys: ["radioactiv", "alpha", "beta", "gamma", "isotope", "isobar", "isotone", "nuclear", "fission", "fusion", "background radiation", "half-life", "atomic number", "mass number"] }
    ],
    chemistry: [
      { label: "Periodic Properties", keys: ["periodic", "electronegativity", "ionisation", "ionization", "electron affinity", "atomic size", "metallic", "non-metallic", "valence", "group", "period"] },
      { label: "Chemical Bonding", keys: ["bond", "ionic", "electrovalent", "covalent", "coordinate", "lone pair", "electron dot", "lewis", "polar", "non-polar"] },
      { label: "Acids, Bases & Salts", keys: ["acid", "base", "alkali", "salt", "ph", "indicator", "phenolphthalein", "litmus", "methyl orange", "neutralisation", "basicity", "acidity", "water of crystallisation", "efflorescent", "hygroscopic", "deliquescent"] },
      { label: "Analytical Chemistry", keys: ["analytical", "naoh", "nh4oh", "precipitate", "ppt", "gelatinous", "chalky white", "pale blue", "reddish brown", "dirty green", "amphoteric", "cation", "anion", "flame test"] },
      { label: "Mole Concept & Stoichiometry", keys: ["mole", "avogadro", "gay-lussac", "empirical", "molecular formula", "vapour density", "percentage composition", "stp", "22.4", "stoichiometr", "molar mass"] },
      { label: "Electrolysis", keys: ["electrolysis", "electrolyte", "electrode", "anode", "cathode", "electroplating", "electrorefining", "hall-heroult", "cryolite", "faraday", "ion", "selective discharge"] },
      { label: "Metallurgy", keys: ["metallurgy", "ore", "mineral", "gangue", "flux", "slag", "roasting", "calcination", "smelting", "bauxite", "bayer", "alloy", "brass", "bronze", "duralumin", "solder", "stainless steel", "aluminothermy"] },
      { label: "Study of Compounds (HCl, NH3, HNO3, H2SO4)", keys: ["hcl", "hydrochloric", "ammonia", "nh3", "haber", "fountain", "nitric", "hno3", "ostwald", "brown ring", "sulphuric", "h2so4", "contact process", "oleum", "dehydrating", "oxidising", "aqua regia"] },
      { label: "Organic Chemistry", keys: ["organic", "iupac", "alkane", "alkene", "alkyne", "alcohol", "carboxylic", "aldehyde", "ketone", "homologous", "isomer", "catenation", "ethanol", "ethanoic", "ethene", "ethyne", "methane", "esterification", "dehydration", "hydrogenation"] }
    ],
    biology: [
      { label: "Cell Division & Genetics", keys: ["cell", "mitosis", "meiosis", "chromosome", "chromatid", "dna", "gene", "allele", "mendel", "monohybrid", "dihybrid", "dominant", "recessive", "phenotype", "genotype", "mutation", "sex-linked", "haemophilia", "colour blindness", "crossing over", "prophase", "metaphase", "anaphase", "telophase"] },
      { label: "Plant Physiology", keys: ["absorption", "osmosis", "diffusion", "imbibition", "turgor", "plasmolysis", "xylem", "phloem", "transpiration", "stomata", "lenticel", "guttation", "hydathode", "potometer", "photosynthesis", "chloroplast", "chlorophyll", "thylakoid", "stroma", "light reaction", "dark reaction", "photolysis", "plant hormone", "auxin", "gibberellin", "cytokinin", "abscisic", "ethylene", "tropism"] },
      { label: "Human Anatomy & Circulation", keys: ["heart", "blood", "artery", "vein", "capillary", "rbc", "wbc", "platelet", "haemoglobin", "systole", "diastole", "sa node", "pacemaker", "portal vein", "lymph", "kidney", "nephron", "excret", "bowman", "glomerulus", "ultrafiltration", "urea", "urine", "osmoregulation", "dialysis"] },
      { label: "Nervous System & Sense Organs", keys: ["neuron", "nerve", "synapse", "neurotransmitter", "brain", "cerebrum", "cerebellum", "medulla", "spinal cord", "reflex", "eye", "retina", "cornea", "iris", "lens", "myopia", "hypermetropia", "astigmatism", "cataract", "ear", "cochlea", "organ of corti", "eardrum", "tympanum", "semicircular", "eustachian"] },
      { label: "Endocrine System", keys: ["endocrine", "hormone", "pituitary", "thyroid", "thyroxine", "adrenal", "adrenaline", "pancreas", "insulin", "glucagon", "diabetes", "goitre", "cretinism", "myxoedema", "acromegaly", "dwarfism", "gigantism", "adh", "vasopressin", "oxytocin"] },
      { label: "Reproduction & Population", keys: ["reproduction", "testis", "ovary", "sperm", "ovum", "menstrual", "ovulation", "fertilisation", "implantation", "placenta", "gestation", "parturition", "embryo", "foetus", "amnion", "population", "natality", "mortality", "contraception", "vasectomy", "tubectomy", "iud", "census"] },
      { label: "Pollution", keys: ["pollution", "pollutant", "air pollution", "water pollution", "soil pollution", "noise", "decibel", "greenhouse", "global warming", "ozone", "cfc", "acid rain", "eutrophication", "biodegradable", "non-biodegradable", "smog", "bharat stage", "swachh"] }
    ],
    "mass-media": [
      { label: "Communication Basics", keys: ["communication", "sender", "receiver", "feedback", "noise", "encoding", "decoding", "barrier", "semantic", "psychological", "verbal", "non-verbal", "interpersonal", "intrapersonal", "mass communication", "shannon", "weaver", "lasswell", "media literacy", "gatekeeping"] },
      { label: "Print Media & Journalism", keys: ["print", "newspaper", "magazine", "journalism", "headline", "byline", "lead", "inverted pyramid", "editorial", "column", "broadsheet", "tabloid", "yellow journalism", "beat", "press council", "gutenberg", "printing press", "layout", "typography", "masthead"] },
      { label: "Photography", keys: ["photo", "camera", "aperture", "shutter speed", "iso", "exposure", "depth of field", "lens", "wide-angle", "telephoto", "rule of thirds", "composition", "white balance", "crop", "portrait", "dslr", "focal length", "lighting"] },
      { label: "Broadcast (Radio & TV)", keys: ["radio", "tv", "television", "broadcast", "am", "fm", "trp", "akashvani", "doordarshan", "podcast", "script", "anchor", "studio", "sound effect", "foley", "camera shot", "close-up", "long shot", "pan", "tilt", "zoom", "editing", "voiceover"] },
      { label: "Advertising & Public Relations", keys: ["advertis", "public relations", "pr ", "brand", "slogan", "jingle", "tagline", "aida", "target audience", "media planning", "press release", "crisis", "lobbying", "corporate", "asci", "campaign", "psa", "surrogate", "appeal", "copywriting"] }
    ]
  };

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/<[^>]+>/g, " ")
      .replace(/[^\p{L}\p{N}\s]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function highlightMatch(text, query) {
    const safe = escapeHtml(text);
    const q = String(query || "").trim();
    if (!q || q.length < 2) return safe;
    const escapedTokens = q
      .split(/\s+/)
      .filter((t) => t.length >= 2)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!escapedTokens.length) return safe;
    const re = new RegExp(`(${escapedTokens.join("|")})`, "gi");
    return safe.replace(re, '<mark class="search-hl">$1</mark>');
  }

  function inferChapter(subjectId, text, fallbackCompetency) {
    const chapters = CHAPTER_KEYWORDS[subjectId] || [];
    const hay = ` ${normalizeText(text)} ${normalizeText(fallbackCompetency)} `;
    let best = null;
    let bestScore = 0;

    for (const ch of chapters) {
      let score = 0;
      for (const kw of ch.keys) {
        const nkw = kw.toLowerCase().trim();
        if (nkw && hay.includes(nkw)) {
          score += nkw.length >= 6 ? 2 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = ch.label;
      }
    }

    if (best) return best;
    if (fallbackCompetency && !/^(understanding|analysis|recall|application|board|specimen|high-order|competency)/i.test(fallbackCompetency)) {
      return fallbackCompetency;
    }
    return "General / Mixed";
  }

  function buildSearchIndex() {
    const entries = [];
    const seenMcq = new Set();

    const papers = window.ICSE_PAPERS || {};
    Object.keys(papers).forEach((subjectId) => {
      const paper = papers[subjectId];
      const subjectLabel = SUBJECT_LABELS[subjectId] || paper.title || subjectId;

      (paper.sets || []).forEach((set, setIdx) => {
        const setLabel = set.label || set.title || `Set ${setIdx + 1}`;
        (set.sections || []).forEach((sec) => {
          const sectionTitle = sec.title || "";
          (sec.questions || []).forEach((q, qi) => {
            const qNum = q.num || `Q${qi + 1}`;

            // Paper MCQs (individually searchable)
            if (Array.isArray(q.items) && q.items.length) {
              q.items.forEach((it, ii) => {
                const text = it.text || "";
                const norm = normalizeText(text);
                if (norm) seenMcq.add(`${subjectId}::${norm.slice(0, 90)}`);
                const chapter = inferChapter(subjectId, `${text} ${(it.options || []).join(" ")} ${it.answer || ""}`, it.competency || q.competency);
                const fullBlob = normalizeText([
                  subjectLabel,
                  chapter,
                  sectionTitle,
                  qNum,
                  text,
                  (it.options || []).join(" "),
                  it.answer || "",
                  it.source || q.source || "",
                  it.competency || ""
                ].join(" "));
                entries.push({
                  uid: `pm-${subjectId}-${setIdx}-${qi}-${ii}`,
                  subjectId,
                  subjectLabel,
                  setIdx,
                  setLabel,
                  sectionTitle,
                  qNum: `${qNum} ${it.sub || ""}`.trim(),
                  kind: "mcq",
                  chapter,
                  text,
                  textHtml: it.textHtml || "",
                  options: it.options || [],
                  optionsHtml: it.optionsHtml || null,
                  correct: typeof it.correct === "number" ? it.correct : 0,
                  marks: it.marks || 1,
                  source: it.source || q.source || "Compiled Paper",
                  yearGroup: String(it.yearGroup || q.yearGroup || ""),
                  answer: it.answer || "",
                  answerHtml: it.answerHtml || "",
                  diagramSvg: it.diagramSvg || null,
                  table: it.table || null,
                  origin: "paper",
                  searchBlob: fullBlob
                });
              });
              return;
            }

            // Structured / Long / Short Answer Questions
            const parts = Array.isArray(q.subparts) ? q.subparts : (Array.isArray(q.parts) ? q.parts : []);
            const partsText = parts.map((p) => `${p.label || ""} ${p.text || ""} ${p.answer || ""}`).join(" ");
            const stemText = q.stem || q.text || q.prompt || q.extract || "";
            const chapter = inferChapter(subjectId, `${stemText} ${partsText} ${q.title || ""}`, q.competency);
            const fullBlob = normalizeText([
              subjectLabel,
              chapter,
              sectionTitle,
              qNum,
              q.title || "",
              stemText,
              q.extract || "",
              partsText,
              q.answer || "",
              q.source || "",
              q.competency || ""
            ].join(" "));

            entries.push({
              uid: `ps-${subjectId}-${setIdx}-${qi}`,
              subjectId,
              subjectLabel,
              setIdx,
              setLabel,
              sectionTitle,
              qNum,
              kind: "structured",
              chapter,
              text: stemText || q.title || `${qNum} (${sectionTitle})`,
              textHtml: q.stemHtml || q.textHtml || "",
              extract: q.extract || "",
              parts,
              marks: q.marks || 0,
              source: q.source || "Compiled Paper",
              yearGroup: String(q.yearGroup || ""),
              competency: q.competency || "",
              answer: q.answer || "",
              answerHtml: q.answerHtml || "",
              diagramSvg: q.diagramSvg || null,
              table: q.table || null,
              origin: "paper",
              searchBlob: fullBlob
            });
          });
        });
      });
    });

    // Syllabus-matched MCQ Pool (deduplicated against paper MCQs)
    const pool = window.ICSE_RESHUFFLE_POOL || {};
    Object.keys(pool).forEach((subjectId) => {
      const subjectLabel = SUBJECT_LABELS[subjectId] || subjectId;
      const items = Array.isArray(pool[subjectId]) ? pool[subjectId] : (pool[subjectId].mcqs || []);
      items.forEach((it, idx) => {
        const text = it.text || "";
        const norm = normalizeText(text);
        const dedupeKey = `${subjectId}::${norm.slice(0, 90)}`;
        if (norm && seenMcq.has(dedupeKey)) return;
        if (norm) seenMcq.add(dedupeKey);

        const chapter = inferChapter(subjectId, `${text} ${(it.options || []).join(" ")} ${it.answer || ""}`, it.competency);
        const fullBlob = normalizeText([
          subjectLabel,
          chapter,
          text,
          (it.options || []).join(" "),
          it.answer || "",
          it.source || "",
          it.competency || ""
        ].join(" "));

        entries.push({
          uid: `pool-${subjectId}-${idx}`,
          subjectId,
          subjectLabel,
          setIdx: 0,
          setLabel: "MCQ Bank",
          sectionTitle: "Syllabus-Matched MCQ Pool",
          qNum: "MCQ",
          kind: "mcq",
          chapter,
          text,
          textHtml: "",
          options: it.options || [],
          optionsHtml: null,
          correct: typeof it.correct === "number" ? it.correct : 0,
          marks: it.marks || 1,
          source: it.source || "Board / Specimen",
          yearGroup: String(it.yearGroup || ""),
          answer: it.answer || "",
          answerHtml: "",
          diagramSvg: null,
          table: null,
          origin: "pool",
          searchBlob: fullBlob
        });
      });
    });

    return entries;
  }

  function matchesYear(yearGroup, filter) {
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

  function renderStructuredParts(entry, query) {
    if (!entry.parts || !entry.parts.length) return "";
    return `
      <div class="search-subparts">
        ${entry.parts
          .map((p, idx) => {
            const pMarks = p.marks ? `<span class="marks-bracket">[${p.marks}]</span>` : "";
            const ansKey = `${entry.uid}-p${idx}`;
            const hasAns = Boolean(p.answer || p.answerHtml);
            return `
              <div class="search-subpart">
                <div class="search-subpart-head">
                  <span class="subpart-label">${escapeHtml(p.label || "")}</span>
                  <div class="search-subpart-text">${p.textHtml ? p.textHtml : highlightMatch(p.text || "", query)}</div>
                  ${pMarks}
                </div>
                ${hasAns ? `
                  <button class="ans-toggle-btn search-ans-btn" type="button" data-search-ans="${escapeHtml(ansKey)}" aria-expanded="false">Show Answer</button>
                  <div class="answer-panel ${p.answerHtml ? "rich-html" : ""}" id="sans-${escapeHtml(ansKey)}">
                    <span class="answer-label">Model Answer / Marking Scheme</span>
                    ${p.answerHtml ? p.answerHtml : escapeHtml(p.answer)}
                  </div>
                ` : ""}
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  const BOOKMARKS_KEY = "icse_papers_bookmarks_v1";

  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveBookmarks(set) {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(Array.from(set)));
    } catch {
      /* ignore */
    }
  }

  function renderSearchView(container, callbacks) {
    const allEntries = buildSearchIndex();
    const bookmarks = loadBookmarks();
    let initParams = null;
    try {
      initParams = new URLSearchParams(window.location.search);
    } catch {
      initParams = null;
    }

    const state = {
      query: (initParams && initParams.get("q")) || "",
      subject: (initParams && initParams.get("subj") && (initParams.get("subj") === "all" || SUBJECT_LABELS[initParams.get("subj")])) ? initParams.get("subj") : "all",
      kind: (initParams && ["all", "mcq", "structured", "saved"].includes(initParams.get("kind"))) ? initParams.get("kind") : "all",
      year: (initParams && ["all", "2027", "2026", "2025", "2024"].includes(initParams.get("syear"))) ? initParams.get("syear") : "all",
      activeChapter: (initParams && initParams.get("chapter")) || "",
      allAnswersOpen: false,
      mcqChoices: {}
    };

    // Build subject options
    const subjOptions = ['<option value="all">All 12 subjects</option>']
      .concat(
        Object.keys(SUBJECT_LABELS).map(
          (id) => `<option value="${id}">${escapeHtml(SUBJECT_LABELS[id])}</option>`
        )
      )
      .join("");

    container.innerHTML = `
      <div class="page-intro">
        <h2>Search Any Chapter — All Board &amp; Specimen Questions</h2>
        <p>Search across <strong>${allEntries.length.toLocaleString()}</strong> questions (all 80m/100m compiled paper questions + the full 2027 syllabus-matched MCQ bank) by chapter, topic, keyword, year, or question type.</p>
      </div>

      <div class="search-panel card">
        <div class="search-input-row">
          <svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <input id="ch-search-input" class="search-input" type="search" placeholder="Search a chapter or topic (e.g. Revolt of 1857, Refraction, Julius Caesar, Photosynthesis, Trigonometry)..." autocomplete="off" />
          <button id="ch-search-clear" class="tool-btn ghost" type="button">Clear</button>
        </div>

        <div class="search-controls-row">
          <select id="ch-subject-filter" class="tool-select" aria-label="Filter by subject">${subjOptions}</select>
          <select id="ch-year-filter" class="tool-select" aria-label="Filter by year">
            <option value="all">All years</option>
            <option value="2027">2027 Specimen</option>
            <option value="2026">2026 Board</option>
            <option value="2025">2025 Board / Specimen</option>
            <option value="2024">2024 &amp; earlier</option>
          </select>
          <div class="search-kind-group" role="group" aria-label="Question type">
            <button type="button" class="search-kind-btn ${state.kind === "all" ? "active" : ""}" data-kind="all">All Types</button>
            <button type="button" class="search-kind-btn ${state.kind === "mcq" ? "active" : ""}" data-kind="mcq">MCQs</button>
            <button type="button" class="search-kind-btn ${state.kind === "structured" ? "active" : ""}" data-kind="structured">Structured / 80m</button>
            <button type="button" class="search-kind-btn ${state.kind === "saved" ? "active" : ""}" data-kind="saved" id="ch-saved-btn">★ Saved (${bookmarks.size})</button>
          </div>
          <button id="ch-toggle-all-ans" class="tool-btn secondary" type="button">Show All Answers</button>
        </div>

        <div class="chapter-chips-wrap">
          <span class="chapter-chips-label">Chapters:</span>
          <div id="ch-chips" class="chapter-chips"></div>
        </div>
      </div>

      <div id="ch-results-bar" class="search-results-bar"></div>
      <div id="ch-results-list" class="search-results-list"></div>
    `;

    const inputEl = container.querySelector("#ch-search-input");
    const clearBtn = container.querySelector("#ch-search-clear");
    const subjSelect = container.querySelector("#ch-subject-filter");
    const yearSelect = container.querySelector("#ch-year-filter");
    const kindBtns = container.querySelectorAll(".search-kind-btn");
    const toggleAllBtn = container.querySelector("#ch-toggle-all-ans");
    const chipsEl = container.querySelector("#ch-chips");
    const barEl = container.querySelector("#ch-results-bar");
    const listEl = container.querySelector("#ch-results-list");

    const savedBtn = container.querySelector("#ch-saved-btn");
    inputEl.value = state.query;
    subjSelect.value = state.subject;
    yearSelect.value = state.year;

    function syncSearchUrl() {
      try {
        const url = new URL(window.location.href);
        if (state.query.trim()) url.searchParams.set("q", state.query.trim());
        else url.searchParams.delete("q");
        if (state.subject !== "all") url.searchParams.set("subj", state.subject);
        else url.searchParams.delete("subj");
        if (state.year !== "all") url.searchParams.set("syear", state.year);
        else url.searchParams.delete("syear");
        if (state.kind !== "all") url.searchParams.set("kind", state.kind);
        else url.searchParams.delete("kind");
        if (state.activeChapter) url.searchParams.set("chapter", state.activeChapter);
        else url.searchParams.delete("chapter");
        history.replaceState(null, "", url.toString());
      } catch {
        /* ignore */
      }
    }

    function updateSavedLabel() {
      if (savedBtn) savedBtn.textContent = `★ Saved (${bookmarks.size})`;
    }

    function renderChips() {
      const counts = new Map();
      const base = allEntries.filter(
        (e) =>
          (state.subject === "all" || e.subjectId === state.subject) &&
          (state.kind === "all" || (state.kind === "saved" ? bookmarks.has(e.uid) : e.kind === state.kind)) &&
          matchesYear(e.yearGroup, state.year)
      );
      base.forEach((e) => {
        if (!e.chapter || e.chapter === "General / Mixed") return;
        counts.set(e.chapter, (counts.get(e.chapter) || 0) + 1);
      });

      const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
      const limit = state.subject === "all" ? 16 : 24;
      const shown = sorted.slice(0, limit);

      if (!shown.length) {
        chipsEl.innerHTML = `<span class="chapter-chips-empty">No chapter tags for current filter.</span>`;
        return;
      }

      chipsEl.innerHTML = shown
        .map(([label, count]) => {
          const active = state.activeChapter === label ? "active" : "";
          return `<button type="button" class="chapter-chip ${active}" data-chapter="${escapeHtml(label)}">${escapeHtml(label)} <span class="chip-count">${count}</span></button>`;
        })
        .join("");
    }

    function filterEntries() {
      const tokens = normalizeText(state.query).split(" ").filter(Boolean);
      return allEntries.filter((e) => {
        if (state.subject !== "all" && e.subjectId !== state.subject) return false;
        if (state.kind === "saved") {
          if (!bookmarks.has(e.uid)) return false;
        } else if (state.kind !== "all" && e.kind !== state.kind) {
          return false;
        }
        if (!matchesYear(e.yearGroup, state.year)) return false;
        if (state.activeChapter && e.chapter !== state.activeChapter) return false;
        if (tokens.length && !tokens.every((tok) => e.searchBlob.includes(tok))) return false;
        return true;
      });
    }

    function renderResults() {
      syncSearchUrl();
      updateSavedLabel();
      renderChips();
      const matches = filterEntries();
      const mcqCount = matches.filter((m) => m.kind === "mcq").length;
      const structCount = matches.length - mcqCount;

      const queryLabel = state.activeChapter
        ? ` in chapter <strong>${escapeHtml(state.activeChapter)}</strong>`
        : state.query.trim()
        ? ` matching <strong>“${escapeHtml(state.query.trim())}”</strong>`
        : "";

      barEl.innerHTML = `
        <span>Showing <strong>${matches.length}</strong> question${matches.length === 1 ? "" : "s"} (${mcqCount} MCQ${mcqCount === 1 ? "" : "s"} · ${structCount} structured)${queryLabel}</span>
        ${state.activeChapter ? `<button type="button" class="link-btn" id="ch-clear-chip">Clear chapter filter</button>` : ""}
      `;

      const clearChipBtn = barEl.querySelector("#ch-clear-chip");
      if (clearChipBtn) {
        clearChipBtn.addEventListener("click", () => {
          state.activeChapter = "";
          renderResults();
        });
      }

      if (!matches.length) {
        listEl.innerHTML = `
          <div class="card search-empty">
            <p><strong>${state.kind === "saved" ? "No saved questions yet." : "No matching questions found."}</strong></p>
            <p>${state.kind === "saved" ? "Click the ☆ Save button on any question to bookmark it for revision." : "Try a broader keyword (e.g., <em>Parliament</em>, <em>Monsoon</em>, <em>Lens</em>, <em>Acid</em>, <em>Caesar</em>) or switch subject/year filters to “All”."}</p>
          </div>
        `;
        return;
      }

      // Render up to 120 cards at once to keep DOM snappy; allow expanding all
      const showLimit = 120;
      const slice = matches.slice(0, showLimit);
      const q = state.query.trim();

      listEl.innerHTML = slice
        .map((e) => {
          const isMcq = e.kind === "mcq";
          const isSaved = bookmarks.has(e.uid);
          const saveBtn = `<button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-bookmark-uid="${escapeHtml(e.uid)}" aria-pressed="${isSaved}" title="${isSaved ? "Remove bookmark" : "Save for revision"}">${isSaved ? "★ Saved" : "☆ Save"}</button>`;
          const badges = [
            `<span class="tag-chip subj">${escapeHtml(e.subjectLabel)}</span>`,
            `<span class="tag-chip chap">${escapeHtml(e.chapter)}</span>`,
            `<span class="${yearChipClass(e.yearGroup)}">${escapeHtml(e.source)}</span>`,
            `<span class="tag-chip kind-${e.kind}">${isMcq ? "MCQ" : "Structured"}</span>`,
            e.marks ? `<span class="marks-bracket">[${e.marks}]</span>` : "",
            saveBtn
          ].join("");

          const openPaperBtn =
            e.origin === "paper"
              ? `<button type="button" class="search-jump-btn" data-jump-subject="${escapeHtml(e.subjectId)}" data-jump-set="${e.setIdx}">Open ${escapeHtml(e.subjectLabel)} paper →</button>`
              : "";

          if (isMcq) {
            const chosen = Object.prototype.hasOwnProperty.call(state.mcqChoices, e.uid)
              ? state.mcqChoices[e.uid]
              : null;
            const isLong = e.options.some((o) => String(o).length > 48);
            const optsHtml = e.options
              .map((opt, oi) => {
                const cls = ["mcq-option"];
                if (chosen !== null) {
                  if (oi === e.correct) cls.push("correct");
                  else if (oi === chosen) cls.push("wrong");
                }
                const body =
                  e.optionsHtml && e.optionsHtml[oi] !== undefined
                    ? e.optionsHtml[oi]
                    : escapeHtml(opt);
                return `
                  <button type="button" class="${cls.join(" ")}" data-smcq-key="${escapeHtml(e.uid)}" data-opt-idx="${oi}" data-correct-idx="${e.correct}">
                    <span class="opt-letter">(${OPTION_LETTERS[oi] || oi + 1})</span>
                    <span class="opt-body">${body}</span>
                  </button>
                `;
              })
              .join("");

            const ansOpen = state.allAnswersOpen || chosen !== null;
            return `
              <article class="card search-card">
                <div class="search-card-meta">${badges}</div>
                <div class="search-card-stem">${e.textHtml ? e.textHtml : highlightMatch(e.text, q)}</div>
                ${e.diagramSvg ? `<div class="diagram-box">${typeof e.diagramSvg === "string" ? e.diagramSvg : (e.diagramSvg.svg || "")}</div>` : ""}
                <div class="mcq-list ${isLong ? "single-col" : ""}">${optsHtml}</div>
                <div class="search-card-foot">
                  <button class="ans-toggle-btn search-ans-btn" type="button" data-search-ans="${escapeHtml(e.uid)}" aria-expanded="${ansOpen}">${ansOpen ? "Hide Answer" : "Show Answer"}</button>
                  ${openPaperBtn}
                </div>
                <div class="answer-panel ${e.answerHtml ? "rich-html " : ""}${ansOpen ? "open" : ""}" id="sans-${escapeHtml(e.uid)}">
                  <span class="answer-label">Correct Answer &amp; Explanation</span>
                  ${e.answerHtml ? e.answerHtml : escapeHtml(e.answer || `(${OPTION_LETTERS[e.correct] || e.correct + 1}) ${e.options[e.correct] || ""}`)}
                </div>
              </article>
            `;
          }

          // Structured question
          const ansOpen = state.allAnswersOpen;
          const hasTopAns = Boolean(e.answer || e.answerHtml);
          return `
            <article class="card search-card structured">
              <div class="search-card-meta">${badges}</div>
              <div class="search-card-stem"><strong>${escapeHtml(e.qNum)}:</strong> ${e.textHtml ? e.textHtml : highlightMatch(e.text, q)}</div>
              ${e.extract ? `<blockquote class="search-extract">${highlightMatch(e.extract, q)}</blockquote>` : ""}
              ${e.diagramSvg ? `<div class="diagram-box">${typeof e.diagramSvg === "string" ? e.diagramSvg : (e.diagramSvg.svg || "")}</div>` : ""}
              ${renderStructuredParts(e, q)}
              <div class="search-card-foot">
                ${hasTopAns ? `<button class="ans-toggle-btn search-ans-btn" type="button" data-search-ans="${escapeHtml(e.uid)}" aria-expanded="${ansOpen}">${ansOpen ? "Hide Answer" : "Show Answer"}</button>` : `<span></span>`}
                ${openPaperBtn}
              </div>
              ${hasTopAns ? `
                <div class="answer-panel ${e.answerHtml ? "rich-html " : ""}${ansOpen ? "open" : ""}" id="sans-${escapeHtml(e.uid)}">
                  <span class="answer-label">Marking Scheme / Model Answer</span>
                  ${e.answerHtml ? e.answerHtml : escapeHtml(e.answer)}
                </div>
              ` : ""}
            </article>
          `;
        })
        .join("");

      if (matches.length > showLimit) {
        listEl.insertAdjacentHTML(
          "beforeend",
          `<div class="card search-empty"><p>Showing first <strong>${showLimit}</strong> of <strong>${matches.length}</strong> results. Narrow by chapter, subject, year, or keyword to view specific questions.</p></div>`
        );
      }

      if (state.allAnswersOpen) {
        listEl.querySelectorAll(".answer-panel").forEach((p) => p.classList.add("open"));
        listEl.querySelectorAll(".search-ans-btn").forEach((b) => {
          b.textContent = "Hide Answer";
          b.setAttribute("aria-expanded", "true");
        });
      }
    }

    // Event bindings
    inputEl.addEventListener("input", () => {
      state.query = inputEl.value;
      state.activeChapter = "";
      renderResults();
    });

    clearBtn.addEventListener("click", () => {
      state.query = "";
      state.activeChapter = "";
      state.subject = "all";
      state.year = "all";
      state.kind = "all";
      inputEl.value = "";
      subjSelect.value = "all";
      yearSelect.value = "all";
      kindBtns.forEach((b) => b.classList.toggle("active", b.dataset.kind === "all"));
      renderResults();
    });

    subjSelect.addEventListener("change", () => {
      state.subject = subjSelect.value;
      state.activeChapter = "";
      renderResults();
    });

    yearSelect.addEventListener("change", () => {
      state.year = yearSelect.value;
      renderResults();
    });

    kindBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kind = btn.dataset.kind;
        kindBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderResults();
      });
    });

    toggleAllBtn.addEventListener("click", () => {
      state.allAnswersOpen = !state.allAnswersOpen;
      toggleAllBtn.textContent = state.allAnswersOpen ? "Hide All Answers" : "Show All Answers";
      listEl.querySelectorAll(".answer-panel").forEach((p) => {
        p.classList.toggle("open", state.allAnswersOpen);
      });
      listEl.querySelectorAll(".search-ans-btn").forEach((b) => {
        b.textContent = state.allAnswersOpen ? "Hide Answer" : "Show Answer";
        b.setAttribute("aria-expanded", String(state.allAnswersOpen));
      });
    });

    chipsEl.addEventListener("click", (e) => {
      const chip = e.target.closest(".chapter-chip");
      if (!chip) return;
      const chap = chip.dataset.chapter;
      state.activeChapter = state.activeChapter === chap ? "" : chap;
      renderResults();
    });

    listEl.addEventListener("click", (e) => {
      const bmBtn = e.target.closest(".bookmark-btn");
      if (bmBtn) {
        const uid = bmBtn.dataset.bookmarkUid;
        if (!uid) return;
        const willSave = !bookmarks.has(uid);
        if (willSave) bookmarks.add(uid);
        else bookmarks.delete(uid);
        saveBookmarks(bookmarks);
        bmBtn.classList.toggle("saved", willSave);
        bmBtn.setAttribute("aria-pressed", String(willSave));
        bmBtn.textContent = willSave ? "★ Saved" : "☆ Save";
        bmBtn.title = willSave ? "Remove bookmark" : "Save for revision";
        updateSavedLabel();
        if (state.kind === "saved" && !willSave) {
          renderResults();
        }
        return;
      }

      const jump = e.target.closest(".search-jump-btn");
      if (jump && callbacks && typeof callbacks.onJumpToPaper === "function") {
        callbacks.onJumpToPaper(jump.dataset.jumpSubject, parseInt(jump.dataset.jumpSet, 10) || 0);
        return;
      }

      const ansBtn = e.target.closest(".search-ans-btn");
      if (ansBtn) {
        const key = ansBtn.dataset.searchAns;
        const panel = document.getElementById(`sans-${key}`);
        if (!panel) return;
        const willOpen = !panel.classList.contains("open");
        panel.classList.toggle("open", willOpen);
        ansBtn.textContent = willOpen ? "Hide Answer" : "Show Answer";
        ansBtn.setAttribute("aria-expanded", String(willOpen));
        return;
      }

      const optBtn = e.target.closest(".mcq-option[data-smcq-key]");
      if (optBtn) {
        const key = optBtn.dataset.smcqKey;
        const chosenIdx = parseInt(optBtn.dataset.optIdx, 10);
        const correctIdx = parseInt(optBtn.dataset.correctIdx, 10);
        if (Object.prototype.hasOwnProperty.call(state.mcqChoices, key)) return;
        state.mcqChoices[key] = chosenIdx;
        const listWrap = optBtn.closest(".mcq-list");
        if (listWrap) {
          listWrap.querySelectorAll(".mcq-option").forEach((b) => {
            const idx = parseInt(b.dataset.optIdx, 10);
            if (idx === correctIdx) b.classList.add("correct");
            else if (idx === chosenIdx) b.classList.add("wrong");
          });
        }
        const panel = document.getElementById(`sans-${key}`);
        if (panel) panel.classList.add("open");
        const toggle = listEl.querySelector(`.search-ans-btn[data-search-ans="${CSS.escape(key)}"]`);
        if (toggle) {
          toggle.textContent = "Hide Answer";
          toggle.setAttribute("aria-expanded", "true");
        }
      }
    });

    renderResults();
  }

  window.ICSESearch = { renderSearchView };
})();
