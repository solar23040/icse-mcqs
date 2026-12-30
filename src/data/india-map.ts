export type MapCategory = 'all' | 'mountains' | 'rivers' | 'coasts' | 'cities';

export interface MapLocation {
  id: string;
  name: string;
  category: Exclude<MapCategory, 'all'>;
  /** Position in SVG viewBox 0 0 500 560 */
  x: number;
  y: number;
  hint: string;
  fact: string;
}

export const MAP_CATEGORIES: { id: MapCategory; label: string }[] = [
  { id: 'all', label: 'All (28)' },
  { id: 'mountains', label: 'Mountains & Peaks' },
  { id: 'rivers', label: 'Rivers' },
  { id: 'coasts', label: 'Coasts & Plateaus' },
  { id: 'cities', label: 'Cities & Dams' },
];

// Stylized but geographically well-proportioned India outline in viewBox 0 0 500 560
export const INDIA_OUTLINE_PATH =
  'M 164 26 L 185 18 L 210 25 L 222 45 L 214 68 L 224 85 L 245 100 L 258 118 L 288 134 L 325 148 L 352 152 L 372 138 L 395 130 L 424 128 L 444 142 L 456 156 L 434 176 L 420 198 L 408 228 L 392 238 L 385 215 L 368 205 L 352 212 L 340 202 L 322 224 L 318 258 L 302 276 L 288 302 L 268 332 L 246 360 L 224 388 L 218 416 L 214 452 L 200 482 L 182 508 L 166 490 L 154 458 L 144 418 L 136 376 L 128 334 L 124 294 L 106 286 L 82 272 L 66 254 L 84 238 L 100 228 L 78 214 L 74 188 L 96 168 L 116 144 L 136 120 L 142 92 L 146 60 Z';

// Sri Lanka (helpful visual anchor for Palk Strait & Gulf of Mannar)
export const SRI_LANKA_PATH =
  'M 218 492 C 228 492 238 504 236 520 C 234 536 222 544 214 538 C 206 532 208 502 218 492 Z';

// Simplified major river guide strokes for visual orientation
export const RIVER_PATHS: { id: string; d: string }[] = [
  { id: 'indus-line', d: 'M 188 70 Q 152 104 128 142' },
  { id: 'ganga-line', d: 'M 192 128 Q 238 158 292 186 Q 320 202 332 236' },
  { id: 'yamuna-line', d: 'M 184 124 Q 202 158 242 186' },
  { id: 'brahmaputra-line', d: 'M 426 150 Q 386 160 352 178 Q 344 198 334 228' },
  { id: 'narmada-line', d: 'M 244 268 Q 192 270 132 274' },
  { id: 'tapi-line', d: 'M 222 292 Q 178 292 134 290' },
  { id: 'mahanadi-line', d: 'M 274 268 Q 302 272 316 286' },
  { id: 'godavari-line', d: 'M 164 316 Q 214 318 272 334' },
  { id: 'krishna-line', d: 'M 164 360 Q 208 364 252 372' },
  { id: 'kaveri-line', d: 'M 176 438 Q 200 444 218 446' },
];

export const MAP_LOCATIONS: MapLocation[] = [
  // Mountains & Peaks (8)
  {
    id: 'k2',
    name: 'Mount K2 (Godwin-Austen)',
    category: 'mountains',
    x: 176,
    y: 42,
    hint: 'Highest peak in the Karakoram range in the far north.',
    fact: 'At 8,611 m, K2 is the second-highest peak in the world and lies in the Karakoram range.',
  },
  {
    id: 'karakoram',
    name: 'Karakoram Range',
    category: 'mountains',
    x: 192,
    y: 58,
    hint: 'Northernmost mountain range bordering Ladakh & Central Asia.',
    fact: 'Contains the Siachen Glacier and K2; blocks freezing winds from Central Asia.',
  },
  {
    id: 'himalayas',
    name: 'Great Himalayas',
    category: 'mountains',
    x: 248,
    y: 120,
    hint: 'Tall young fold mountain arc running along India’s northern border.',
    fact: 'Forces the South-West Monsoon to shed orographic rain over the Northern Plains.',
  },
  {
    id: 'aravalli',
    name: 'Aravalli Range',
    category: 'mountains',
    x: 146,
    y: 196,
    hint: 'Old fold mountains running SW–NE across Rajasthan.',
    fact: 'Runs parallel to the Arabian Sea branch of SW Monsoon, causing low rainfall in Rajasthan.',
  },
  {
    id: 'vindhya',
    name: 'Vindhya Range',
    category: 'mountains',
    x: 204,
    y: 252,
    hint: 'Lies immediately north of the Narmada river in central India.',
    fact: 'Acts as a traditional geographical divide between North and Peninsular India.',
  },
  {
    id: 'satpura',
    name: 'Satpura Range',
    category: 'mountains',
    x: 206,
    y: 282,
    hint: 'Block mountain sandwiched between the Narmada and Tapi rivers.',
    fact: 'A classic horst/block mountain with rift valleys on both its northern and southern flanks.',
  },
  {
    id: 'western-ghats',
    name: 'Western Ghats',
    category: 'mountains',
    x: 148,
    y: 356,
    hint: 'Steep escarpment running parallel to India’s western coast.',
    fact: 'Receives heavy orographic rainfall (>250 cm) on the windward side; creates Deccan rain shadow.',
  },
  {
    id: 'nilgiris',
    name: 'Nilgiri Hills',
    category: 'mountains',
    x: 178,
    y: 446,
    hint: 'Where the Western Ghats and Eastern Ghats meet in South India.',
    fact: 'Famous for tea plantations and hill station Ooty; highest peak is Doddabetta (2,637 m).',
  },

  // Rivers (7)
  {
    id: 'ganga',
    name: 'River Ganga',
    category: 'rivers',
    x: 266,
    y: 174,
    hint: 'Major perennial river flowing east across UP & Bihar into the Bay of Bengal.',
    fact: 'Originates at Gangotri Glacier; forms the fertile Indo-Gangetic alluvial plain and Sundarbans delta.',
  },
  {
    id: 'yamuna',
    name: 'River Yamuna',
    category: 'rivers',
    x: 212,
    y: 164,
    hint: 'Largest tributary of the Ganga; flows past Delhi and Agra.',
    fact: 'Joins the Ganga at the Triveni Sangam in Prayagraj (Allahabad).',
  },
  {
    id: 'brahmaputra',
    name: 'River Brahmaputra',
    category: 'rivers',
    x: 386,
    y: 162,
    hint: 'Major river flowing west through Assam before turning south into Bangladesh.',
    fact: 'Known as Tsangpo in Tibet; prone to heavy monsoon flooding in Assam.',
  },
  {
    id: 'narmada',
    name: 'River Narmada',
    category: 'rivers',
    x: 180,
    y: 270,
    hint: 'West-flowing peninsular river north of the Satpura range.',
    fact: 'Flows through a rift valley into the Arabian Sea forming an estuary (not a delta).',
  },
  {
    id: 'mahanadi',
    name: 'River Mahanadi',
    category: 'rivers',
    x: 298,
    y: 276,
    hint: 'East-flowing river through Odisha on which Hirakud Dam is built.',
    fact: 'Forms a fertile delta in Odisha; drains into the Bay of Bengal.',
  },
  {
    id: 'godavari',
    name: 'River Godavari',
    category: 'rivers',
    x: 222,
    y: 324,
    hint: 'Longest peninsular river, called Dakshin Ganga.',
    fact: 'Originates at Nashik (Trimbakeshwar) and drains into the Bay of Bengal.',
  },
  {
    id: 'kaveri',
    name: 'River Kaveri',
    category: 'rivers',
    x: 204,
    y: 444,
    hint: 'Southern river flowing through Karnataka and Tamil Nadu.',
    fact: 'Receives rain from both SW and NE monsoons, making its lower basin ideal for rice cultivation.',
  },

  // Coasts, Plateaus & Water Bodies (7)
  {
    id: 'thar',
    name: 'Thar Desert',
    category: 'coasts',
    x: 108,
    y: 192,
    hint: 'Arid sandy desert in western Rajasthan.',
    fact: 'Receives <25 cm annual rainfall; develops intense summer low pressure that draws SW Monsoon.',
  },
  {
    id: 'gulf-kutch',
    name: 'Gulf of Kutch',
    category: 'coasts',
    x: 78,
    y: 234,
    hint: 'Northern inlet of the Arabian Sea along the Gujarat coast.',
    fact: 'Known for extreme tidal range and tidal energy potential; salt pans & Kandla port nearby.',
  },
  {
    id: 'deccan',
    name: 'Deccan Plateau',
    category: 'coasts',
    x: 202,
    y: 356,
    hint: 'Large triangular volcanic plateau in peninsular India.',
    fact: 'Rich in black (regur) cotton soil formed by weathering of basalt lava rocks.',
  },
  {
    id: 'chota-nagpur',
    name: 'Chota Nagpur Plateau',
    category: 'coasts',
    x: 312,
    y: 234,
    hint: 'Mineral-rich eastern plateau covering Jharkhand and adjoining states.',
    fact: 'Called the "Ruhr of India" — holds major reserves of iron ore, coal, and manganese.',
  },
  {
    id: 'malabar',
    name: 'Malabar Coast',
    category: 'coasts',
    x: 158,
    y: 448,
    hint: 'Southern half of India’s western coast (Kerala).',
    fact: 'First region in India to receive the SW Monsoon onset around 1 June each year.',
  },
  {
    id: 'coromandel',
    name: 'Coromandel Coast',
    category: 'coasts',
    x: 222,
    y: 430,
    hint: 'South-eastern coast along Tamil Nadu & southern Andhra Pradesh.',
    fact: 'Gets maximum rainfall in winter (Oct–Dec) from the Retreating / North-East Monsoon.',
  },
  {
    id: 'palk-strait',
    name: 'Palk Strait',
    category: 'coasts',
    x: 206,
    y: 492,
    hint: 'Narrow water channel separating Tamil Nadu from Sri Lanka.',
    fact: 'Connects the Bay of Bengal in the northeast with the Gulf of Mannar in the southwest.',
  },

  // Cities, Ports & Dams (6)
  {
    id: 'delhi',
    name: 'Delhi',
    category: 'cities',
    x: 186,
    y: 152,
    hint: 'National capital situated on the banks of the Yamuna.',
    fact: 'Experiences continental extreme climate — hot summers (loo) and cool winters.',
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    category: 'cities',
    x: 132,
    y: 316,
    hint: 'Major natural harbour & financial capital on the Konkan coast.',
    fact: 'Equable maritime climate; receives heavy orographic SW Monsoon rain (>200 cm).',
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    category: 'cities',
    x: 344,
    y: 244,
    hint: 'Riverine port city near the Hooghly estuary in West Bengal.',
    fact: 'Famous for Kalbaisakhi (Nor’wester) thunderstorms in April–May.',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    category: 'cities',
    x: 222,
    y: 416,
    hint: 'Artificial port city on the Coromandel Coast.',
    fact: 'Dry during June–Sept (leeward side), receives bulk of rainfall in Oct–Dec from NE Monsoon.',
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    category: 'cities',
    x: 186,
    y: 422,
    hint: 'Inland IT hub located on the southern Deccan / Karnataka plateau.',
    fact: 'Silicon Valley of India; moderate altitude keeps summer temperatures pleasant.',
  },
  {
    id: 'hirakud',
    name: 'Hirakud Dam',
    category: 'cities',
    x: 288,
    y: 266,
    hint: 'Multi-purpose project built across the Mahanadi river in Odisha.',
    fact: 'One of the longest earthen dams in the world; controls floods and provides HEP & irrigation.',
  },
];
