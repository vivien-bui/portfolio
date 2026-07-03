// Case study content. Copy for Doritos Coriander is drawn from the written
// award entries and from text embedded in the campaign imagery itself
// (OOH headlines, press clippings, results slides).

const BASE = import.meta.env.BASE_URL

export const caseStudies = [
  {
    id: 'sharkbeauty-cryoglow',
    no: '01',
    title: 'SharkBeauty CryoGlow',
    tagline: 'A medical device, made covetable',
    category: '360° Launch',
    year: 'Feb–Jul 2026',
    accent: '#e8a7c4',
    card: `${BASE}images/shark-card.webp`,
    cardAlt: 'Grid of phones playing CryoGlow LED mask creator content',
    hero: `${BASE}images/shark-light.webp`,
    heroAlt: 'Light Therapy content series by Shark CryoGlow on two phones',
    insight:
      '18 months of social listening showed beauty audiences drifting from hype to expertise. A clinical LED mask could win the crowded skincare market — if the person holding it was someone they already trusted.',
    play:
      'We built the launch around Chloe Morello — credible, loved, underpriced by the market — and wrapped a 360° campaign around her voice: premium series, always-on social, micro-influencers, OOH and events.',
    execution: [
      'Creator partnership with Chloe Morello anchors the launch in trust',
      "Bespoke content series — 'Light Therapy' — turns clinical claims into watchable ritual",
      '100+ pieces of always-on social keep the algorithm fed for weeks',
      'Micro-influencer and event program drives trial across AU + NZ',
    ],
    stats: [
      { value: 12.5, suffix: 'M', decimals: 1, label: 'Total reach AU + NZ' },
      { value: 18.8, suffix: '×', decimals: 1, label: 'Creative ROI' },
      { value: 850, label: 'Week-one units — target was 300' },
      { value: 100, suffix: '+', label: 'Pieces of social content' },
    ],
    deliverables: ['Launch strategy', 'Creator partnership', 'Content series', 'OOH & events'],
    marquee: '18.8× creative ROI — CryoGlow',
  },
  {
    id: 'australian-fashion-week',
    no: '02',
    title: 'Australian Fashion Week',
    tagline: 'TikTok energy on a polished runway',
    category: 'Event Sponsorship',
    year: 'May 2026',
    accent: '#8e6fd0',
    card: null, // imagery under embargo — rendered as a typographic panel
    cardAlt: 'Australian Fashion Week — typographic panel',
    hero: null,
    heroAlt: '',
    insight:
      "Fashion Week is built for Instagram perfection — and younger audiences scroll straight past perfection. The prestige was real; the energy wasn't translating.",
    play:
      'We flipped the coverage model: instead of polished post-produced films, we ran TikTok-first — raw backstage moments, vox pops, live reactions and giveaways captured and posted while the runway was still warm.',
    execution: [
      'Influencer network mobilised across every show',
      'Behind-the-scenes and front-row reactions captured in real time',
      'On-the-ground vox pops bring the audience onto the runway',
      'Integrated giveaways convert spectacle into participation',
    ],
    stats: [
      { value: 3, suffix: 'M', label: 'Total views' },
      { value: 270, label: 'Posts & stories' },
      { value: 4.34, prefix: '+', suffix: '%', decimals: 2, label: 'Engagement rate' },
    ],
    deliverables: ['Event strategy', 'Real-time content ops', 'Influencer activation', 'Giveaway mechanics'],
    marquee: 'Fashion Week, posted before the encore',
  },
  {
    id: 'cruiser-brat-summer',
    no: '03',
    title: 'Cruiser × Brat Summer',
    tagline: 'When the culture went brat, Cruiser was already cold',
    category: 'Product Launch',
    year: '2024',
    accent: '#9dc93b',
    card: `${BASE}images/cruiser-card.webp`,
    cardAlt: 'Vodka Cruiser Summer Apple four-pack against a lime green backdrop',
    hero: `${BASE}images/cruiser-billboard.webp`,
    heroAlt: "Roadside billboards reading 'ur so… drinkin' that?' in brat green",
    insight:
      "Vodka Cruiser carried the memory of someone else's youth. Gen Z wasn't going to be argued into the brand — but they could meet it inside their own cultural moment, if we moved at the speed of the feed.",
    play:
      "Charli XCX turned the world lime green and we answered in kind: a Summer Apple release with brat-coded OOH ('drinkin' that? ur so…') timed to the exact cultural second, from Laneway Festival to the group chat.",
    execution: [
      'Summer Apple flavour drop, brat-coded from pack to platform',
      "Lowercase billboards speak fluent brat — 'dyeing your hair green for a festival?'",
      'Laneway Festival activation puts the bottle in the culture, not just the ad break',
      'Social-first content built for velocity over polish',
    ],
    stats: [
      { value: 757, suffix: 'K', label: 'Users reached' },
      { value: 1, suffix: ' summer', label: 'Owned, start to finish' },
    ],
    deliverables: ['Cultural timing strategy', 'OOH', 'Festival activation', 'Social campaign'],
    marquee: "ur so… drinkin' that?",
  },
  {
    id: 'twisties-election',
    no: '04',
    title: 'The Twisties Election',
    tagline: 'The flavour feud that fired up a nation',
    category: 'Brand Activation',
    year: '2024–25',
    accent: '#e8b33a',
    card: `${BASE}images/twisties-card.webp`,
    cardAlt: 'Vandalised VOTE posters for Twisties Chicken vs Cheese in a bus shelter',
    hero: `${BASE}images/twisties-stage.webp`,
    heroAlt: 'Chicken vs Cheese election night broadcast with Twisties mascots on stage',
    insight:
      "Despite being one of Australia's most iconic snack rivalries, 75-year-old Twisties faced declining passion for Chicken and Cheese. The universal truth we leaned on: you don't know what you've got 'til it's gone — or until you think it's gone.",
    play:
      "We fabricated a crisis. 'Chickeese' — an unholy hybrid of the two flavours — leaked on Reddit and spiralled into a national news story. Then, with passions at fever pitch, we called an election to settle the debate once and for all: Australia's Official Twistie.",
    execution: [
      "'Chickeese' leaks on Reddit; Chicken and Cheese fans go into meltdown",
      'A full-page apology cancels Chickeese amid escalating outcry',
      'A snap election is called, with celebrity candidates for both parties',
      "Vandalised OOH and transit become lightning rods — 'CHICKEN RULES' sprayed over VOTE CHEESE",
      'Viral influencer dance remix headlines the campaign spot as voting explodes',
      'Chicken is crowned; Cheese fans demand a recount',
    ],
    stats: [
      { value: 702, suffix: 'M', label: 'Earned impressions' },
      { value: 579, label: 'Earned media pieces' },
      { value: 800, prefix: '+', suffix: '%', label: 'YoY social engagement' },
      { value: 14.6, prefix: '+', suffix: '%', decimals: 1, label: 'Unit sales' },
    ],
    clippings: [
      {
        quote: 'More than just a snack attack: Sydney light rail and trams vandalized.',
        source: 'Breaking news coverage',
      },
      {
        quote: "Democracy has never been more ridiculous — or more effective.",
        source: 'Campaign results film',
      },
    ],
    award: 'TikTok Award — Best Social Media Campaign 2025',
    deliverables: ['PR stunt architecture', 'OOH & transit', 'Social content suite', 'Election-night activation'],
    marquee: 'Chicken vs Cheese — 702M impressions',
  },
  {
    id: 'doritos-coriander',
    no: '05',
    title: 'Doritos “Wash Your Mouth Out”',
    tagline: '1 in 5 Australians taste soap. We made them a chip anyway.',
    category: 'PR · Limited Product',
    year: '2024',
    accent: '#3f9c52',
    card: `${BASE}images/coriander-card.webp`,
    cardAlt: 'Doritos Coriander Instagram story surrounded by divided consumer comments',
    hero: `${BASE}images/coriander-board.webp`,
    heroAlt: 'Wash Your Mouth Out campaign case board with pack shot, press and results',
    insight:
      '1 in 5 Australians possess olfactory genes that make coriander taste like soap. In a country already at war over food, that genetic fault line was a national debate waiting for a spark — and a brand bold enough to take a side.',
    play:
      'We launched an ultra-limited run of 500 coriander-flavoured packs, without warning, and put the OOH next to soap retailers Aesop and Lush — styling the chips as aromatic soap. The backlash became the media plan.',
    execution: [
      '500 packs drop unannounced; OOH runs beside Aesop & Lush styled as soap product',
      'Seeded mailers to earned influencers, filled with real consumer comments and reactions',
      "Stoked the fire in the 'I Hate Coriander' Facebook page as UGC flooded in",
      'Earned television, print and online coverage drove national saturation',
      'The final pack went to an unplanned eBay auction — and the country kept bidding',
    ],
    stats: [
      { value: 450, suffix: 'M+', label: 'Earned reach — target beaten by 441M' },
      { value: 430, label: 'Pieces of earned media' },
      { value: 95.7, suffix: '%', decimals: 1, label: 'Brand mention in headlines' },
      { value: 400, suffix: '×', label: 'Final-pack auction bid vs pack price' },
    ],
    clippings: [
      { quote: 'A soap tasting chip? Not a fable.', source: 'OOH — Aesop-adjacent site' },
      { quote: 'Boldly fragrant & indulgently soapy chips? Delush.', source: 'OOH — Lush-adjacent site' },
      { quote: 'The most controversial chip in history…', source: 'Press — taste.com.au' },
      { quote: "Doritos' new flavour that'll divide the nation.", source: 'Press — KIIS 1065' },
    ],
    gallery: [
      { src: `${BASE}images/coriander-team.webp`, alt: 'Creators filming first-taste reactions to Coriander Doritos' },
      { src: `${BASE}images/coriander-press.webp`, alt: 'Collage of 430 pieces of earned media coverage' },
    ],
    deliverables: ['Product & pack strategy', 'Soap-adjacent OOH', 'Tactical PR & seeding', 'Reactive social'],
    marquee: 'A soap tasting chip? Not a fable.',
  },
]

export const totals = {
  impressions: '1.2B+',
  campaigns: '5',
  award: 'TikTok Award 2025',
}
