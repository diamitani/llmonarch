export type ProductCategory =
  | 'All'
  | 'Law & Civic'
  | 'Health & Fitness'
  | 'Finance & Credit'
  | 'AI Education';

export interface ProductCapability {
  title: string;
  detail: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface MonarchProduct {
  id: string;
  index: string;
  name: string;
  role: string;
  category: Exclude<ProductCategory, 'All'>;
  platformType: string;
  statusLabel: string;
  externalUrl: string;
  displayDomain: string;
  headline: string;
  shortSummary: string;
  editorialWriteup: string[];
  capabilities: ProductCapability[];
  everydayScenarios: string[];
  specs: ProductSpec[];
  notice?: string;
  imageUrl: string;
  imageAlt: string;
}

export const BRAND_ASSETS = {
  logoMark: '/assets/aistudio/logo-mark-light_4b5f19e6.png',
  logoLockup: '/assets/aistudio/logo-lockup-light_3943e7e8.png',
  heroImage: '/src/assets/images/hero_monarch_sovereign_1797843891353.jpg',
  aboutPavilionImage: '/src/assets/images/spotlight_health_vitality_1797843893107.jpg',
  ctaAccentImage: '/src/assets/images/spotlight_monarch_agent_1797843891778.jpg',
  legalusImage: '/src/assets/images/platform_legalus_court_1797848661919.jpg',
  healthieImage: '/src/assets/images/platform_healthie_clinic_1797848662447.jpg',
  govserveImage: '/src/assets/images/spotlight_civic_law_1797843892036.jpg',
  civicPieImage: '/src/assets/images/platform_civicpie_townhall_1797848662391.jpg',
  trainLolaImage: '/src/assets/images/platform_trainlola_fitness_1797848663517.jpg',
  creditFixerImage: '/src/assets/images/platform_creditfixer_vault_1797848664128.jpg',
  sentinelImage: '/src/assets/images/spotlight_finance_learning_1797843894293.jpg',
  letsVibeAiImage: '/src/assets/images/platform_letsvibeai_studio_1797848663741.jpg',
};

export const COMPANY_INFO = {
  name: 'Monarch Super Intelligent Holdings',
  shortName: 'Monarch',
  parentCompany: 'Diamitani Industries, Inc.',
  founderName: 'Patrick Diamitani',
  founderTitle: 'President and Founder',
  motto: 'AI for the people',
  heroHeadline: 'AI for the People.',
  heroSubheadline: 'Rule the kingdom within using super intelligence.',
  heroBody:
    'Monarch Super Intelligent Holdings owns and operates vertical AI platforms that help everyday consumers across law, finance, health, and more. Each of our agents caters to a specific need in your life and is designed to help you master and navigate the issues in your own personal kingdom.',
  primaryMantra: 'Super Intelligence to Rule Your Kingdom',
  secondaryMantra: 'Be the King of Your Super Intelligence',
  calendlyUrl: 'https://calendly.com/diamitani',
  contactEmail: 'patrick.diamitani@gmail.com',
  overview:
    'Monarch Super Intelligent Holdings is a holding company owned and operated by Diamitani Industries, Inc. We own and operate a portfolio of vertical AI applications for consumers—building agentic web apps across finance, health, government, law, fitness, and AI education to help everyday people make the most out of super intelligence.',
  advocacy:
    'We advocate for people-first use of AI and technology to better and empower the human race as well as our super intelligent counterparts.',
};

export const MONARCH_PRODUCTS: MonarchProduct[] = [
  {
    id: 'lex',
    index: '01',
    name: 'Lex',
    role: 'Pro Se Legal Agent',
    category: 'Law & Civic',
    platformType: 'Vertical AI Agent',
    statusLabel: 'Live Platform',
    externalUrl: 'https://lex.longlivemonarch.com',
    displayDomain: 'lex.longlivemonarch.com',
    headline: 'Structured legal clarity for people representing themselves.',
    shortSummary:
      'A pro se legal agent built to help everyday individuals organize case facts, navigate procedural steps, and prepare structured legal documentation with confidence.',
    editorialWriteup: [
      'Millions of people enter civil, housing, family, and small-claims courts each year without legal counsel—often navigating unfamiliar procedural terminology, strict deadlines, and intimidating filing rules alone. Lex was created to bring accessible, structured intelligence directly to self-represented (pro se) litigants.',
      'Operating at lex.longlivemonarch.com, Lex acts as an organized case companion: helping users break down complex legal situations into chronological timelines, clarify filing stages, review document checklists, and structure factual narratives clearly before stepping into a courthouse or consulting legal aid.',
      'Lex embodies Monarch’s “AI for the people” principle where stakes are highest—removing unnecessary friction and informational asymmetry so everyday citizens can stand informed and prepared.',
    ],
    capabilities: [
      {
        title: 'Pro Se Case Organization',
        detail:
          'Helps structure evidence lists, chronological event logs, and key party details into a clear case overview.',
      },
      {
        title: 'Procedural Walkthroughs',
        detail:
          'Translates dense court terms, motion stages, and filing expectations into plain, actionable human language.',
      },
      {
        title: 'Drafting & Preparation Aid',
        detail:
          'Assists self-represented individuals in outlining clear, factual written statements and correspondence.',
      },
      {
        title: 'Accessible Web Interface',
        detail:
          'Available directly through the browser with no law-firm retainers or enterprise legal software barriers.',
      },
    ],
    everydayScenarios: [
      'Preparing factual documentation and a clean timeline ahead of a small-claims or landlord-tenant hearing.',
      'Understanding unfamiliar legal terms in a court notice before deciding on your next steps.',
      'Organizing correspondence, receipts, and procedural deadlines in one structured workspace.',
    ],
    specs: [
      { label: 'Vertical', value: 'Law & Pro Se Support' },
      { label: 'Live URL', value: 'lex.longlivemonarch.com' },
      { label: 'Platform Type', value: 'Pro Se Legal Agent' },
      { label: 'Best For', value: 'Self-represented everyday litigants' },
    ],
    notice:
      'Lex provides legal information and pro se case organization tools; it does not constitute formal legal advice or attorney representation.',
    imageUrl: BRAND_ASSETS.legalusImage,
    imageAlt: 'Refined modern law library illuminated by a warm brass desk lamp at dusk',
  },
  {
    id: 'healthie',
    index: '02',
    name: 'Healthie',
    role: 'Free Clinic Directory',
    category: 'Health & Fitness',
    platformType: 'Public Directory',
    statusLabel: 'Live Platform',
    externalUrl: 'https://healthie.longlivemonarch.com',
    displayDomain: 'healthie.longlivemonarch.com',
    headline: 'Verified free and affordable healthcare across all 50 states and DC.',
    shortSummary:
      'A nationwide directory connecting anyone to verified free clinics, sliding-scale FQHCs, posted fee schedules, 501(r) hospital Charity Care programs, and affordable care options.',
    editorialWriteup: [
      'Healthie exists to ensure that cost and confusion never stand between a person and essential medical care. Built as a nationwide public directory covering all 50 states and Washington, D.C., Healthie aggregates verified free clinics, sliding-scale Federally Qualified Health Centers (FQHCs), posted fee schedules, and nonprofit 501(r) hospital Charity Care systems in one searchable hub.',
      'Instead of calling outdated phone numbers or piecing together fragmented county websites, visitors on healthie.longlivemonarch.com can use interactive map search and eligibility matching to quickly identify clinics that serve uninsured, underinsured, and income-qualified patients near them.',
      'Healthie also supports master spreadsheet export—making it equally valuable for families finding care for themselves and community navigators, social workers, or mutual-aid groups guiding neighbors toward affordable healthcare and insurance pathways.',
    ],
    capabilities: [
      {
        title: '50-State + DC Coverage',
        detail:
          'Nationwide index of verified free clinics, sliding-scale FQHCs, and affordable care providers.',
      },
      {
        title: '501(r) Hospital Charity Care',
        detail:
          'Surfaces nonprofit hospital financial assistance policies and posted fee schedules so patients know their options upfront.',
      },
      {
        title: 'Interactive Map & Eligibility Match',
        detail:
          'Search nearby facilities by location and match services against household eligibility criteria.',
      },
      {
        title: 'Master Spreadsheet Export',
        detail:
          'Export filtered clinic directories cleanly for personal records, family planning, or community health outreach.',
      },
    ],
    everydayScenarios: [
      'Finding a verified free or sliding-scale primary care, dental, or behavioral health clinic when between insurance plans.',
      'Checking whether a local nonprofit hospital offers 501(r) Charity Care financial assistance before or after a medical bill.',
      'Exporting a clean local list of affordable clinics to share with family members or community organizations.',
    ],
    specs: [
      { label: 'Vertical', value: 'Healthcare Access' },
      { label: 'Live URL', value: 'healthie.longlivemonarch.com' },
      { label: 'Coverage', value: 'All 50 States & DC' },
      { label: 'Key Feature', value: 'Map Search, Eligibility & Export' },
    ],
    imageUrl: BRAND_ASSETS.healthieImage,
    imageAlt: 'Inviting modern glass and stone community healthcare clinic pavilion illuminated at twilight',
  },
  {
    id: 'govserve',
    index: '03',
    name: 'GovServe',
    role: 'Gov Agency Directory',
    category: 'Law & Civic',
    platformType: 'Public Directory',
    statusLabel: 'Live Platform',
    externalUrl: 'https://gov.longlivemonarch.com',
    displayDomain: 'gov.longlivemonarch.com',
    headline: 'Direct pathways to city, county, state, and federal agencies.',
    shortSummary:
      'A unified government agency directory helping everyday citizens locate municipal services, public offices, benefits portals, and essential civic departments without guesswork.',
    editorialWriteup: [
      'Interacting with public institutions often means bouncing across dozens of disconnected municipal, county, state, and federal sites just to figure out which department handles a permit, utility issue, housing resource, or vital record. GovServe cuts through that administrative maze.',
      'Hosted at gov.longlivemonarch.com, GovServe organizes government agencies and city services into a clean, searchable directory designed around real citizen needs rather than internal bureaucratic org charts.',
      'By pairing clear agency listings with Monarch’s broader civic stack alongside Civic Pie, GovServe helps residents move quickly from knowing they need a public service to reaching the exact office responsible for delivering it.',
    ],
    capabilities: [
      {
        title: 'Unified Agency Lookup',
        detail:
          'Locates municipal, county, state, and federal offices in one coherent directory rather than scattered portals.',
      },
      {
        title: 'Need-First Service Discovery',
        detail:
          'Maps everyday tasks—permits, benefits, housing, licensing, and local assistance—to the right public department.',
      },
      {
        title: 'Bureaucracy De-Cluttering',
        detail:
          'Presents clear institutional contact paths and scope summaries in straightforward language.',
      },
      {
        title: 'Paired Civic Ecosystem',
        detail:
          'Complements Civic Pie by connecting residents not only to elected leaders, but also to the operational agencies that run daily services.',
      },
    ],
    everydayScenarios: [
      'Tracking down the exact city department responsible for a business license, housing resource, or neighborhood service request.',
      'Finding verified public agency contact portals without falling into paid third-party middleman websites.',
      'Navigating unfamiliar county or state benefit programs after moving to a new city.',
    ],
    specs: [
      { label: 'Vertical', value: 'Public & Municipal Services' },
      { label: 'Live URL', value: 'gov.longlivemonarch.com' },
      { label: 'Platform Type', value: 'Gov Agency Directory' },
      { label: 'Best For', value: 'Residents locating public offices' },
    ],
    imageUrl: BRAND_ASSETS.govserveImage,
    imageAlt: 'Monumental limestone and deep navy steel civic colonnade at dusk',
  },
  {
    id: 'civic-pie',
    index: '04',
    name: 'Civic Pie',
    role: 'Elected Official Directory',
    category: 'Law & Civic',
    platformType: 'Hyperlocal Civic Platform',
    statusLabel: 'Live Platform',
    externalUrl: 'https://www.civicpie.com',
    displayDomain: 'www.civicpie.com',
    headline: 'Your city. Your government. In one nonpartisan place.',
    shortSummary:
      'A free, nonpartisan hyperlocal civic engagement platform powered purely by public data—enter an address or ZIP to see your ward, elected officials, meetings, elections, and local services.',
    editorialWriteup: [
      'Most political coverage obsesses over national headlines while the decisions that directly shape daily life—property taxes, schools, zoning, transit, and local safety—happen at city hall and county boards. Civic Pie puts hyperlocal democracy back within reach of every resident.',
      'At www.civicpie.com, anyone can enter a street address or ZIP code with no account required to unlock a complete overview of their local district or ward: city council members, mayor, state legislators, members of Congress, upcoming public meetings, voter registration deadlines, election dates, and local community services.',
      'Civic Pie is strictly free to use, nonpartisan, and sourced entirely from public government data—built so everyday citizens can stay informed about who represents their neighborhood and participate meaningfully in local governance.',
    ],
    capabilities: [
      {
        title: 'Address & ZIP District Lookup',
        detail:
          'Instantly maps your exact ward, municipal council district, state legislature, and congressional representation.',
      },
      {
        title: 'Meetings, Events & Elections',
        detail:
          'Tracks upcoming local government meetings, election calendars, and voter registration milestones in one feed.',
      },
      {
        title: 'Public Data Only, Zero Bias',
        detail:
          'Strictly nonpartisan with no political affiliation—every record is sourced directly from public government data.',
      },
      {
        title: 'Free & Open Access',
        detail:
          'Browse your local representatives and ward overview immediately without mandatory account creation or paywalls.',
      },
    ],
    everydayScenarios: [
      'Looking up your city council member, mayor, and state representatives before attending a local public hearing.',
      'Checking upcoming municipal election dates, ballot timelines, and voter registration windows for your ward.',
      'Staying current on neighborhood civic meetings and district updates without partisan social-media noise.',
    ],
    specs: [
      { label: 'Vertical', value: 'Hyperlocal Civic Engagement' },
      { label: 'Live URL', value: 'www.civicpie.com' },
      { label: 'Data Policy', value: 'Nonpartisan · Public Data Only' },
      { label: 'Access', value: 'Free · No Account Required' },
    ],
    imageUrl: BRAND_ASSETS.civicPieImage,
    imageAlt: 'Illuminated modern city hall rotunda and neighborhood plaza at blue hour dusk',
  },
  {
    id: 'train-lola',
    index: '05',
    name: 'Train Lola',
    role: 'Personal Fitness Agent',
    category: 'Health & Fitness',
    platformType: 'Vertical AI Agent',
    statusLabel: 'Live Platform',
    externalUrl: 'https://trainlola.com',
    displayDomain: 'trainlola.com',
    headline: 'Personalized AI workout planning built around real accountability.',
    shortSummary:
      'An AI-powered personal fitness platform delivering custom weekly workout plans, structured progress tracking, and calendar-synced social training with friends or partners.',
    editorialWriteup: [
      'Consistency is the hardest part of personal fitness—not because people lack ambition, but because generic workout templates rarely fit real schedules, recovery needs, or daily life. Train Lola brings adaptive personal coaching into an intuitive, human-centered fitness agent.',
      'Available at trainlola.com, Lola builds customized weekly workout plans tailored to your goals and tracks measurable progress session by session, removing the friction of figuring out what to train each day.',
      'Beyond individualized programming, Train Lola emphasizes real-world accountability: users can connect, sync calendars, and coordinate workouts alongside friends or training partners so fitness becomes a sustainable lifestyle habit rather than a solo chore.',
    ],
    capabilities: [
      {
        title: 'Custom Weekly Workout Plans',
        detail:
          'Generates structured, personalized weekly training routines matched to your fitness goals and availability.',
      },
      {
        title: 'Progress & Session Tracking',
        detail:
          'Logs completed workouts and tracks consistency over time so you see tangible momentum week after week.',
      },
      {
        title: 'Partner Calendar Sync',
        detail:
          'Connect and synchronize schedules with friends or accountability partners to train together reliably.',
      },
      {
        title: 'Adaptive AI Coaching',
        detail:
          'Evolves with your routine so missed days or shifting goals turn into smart adjustments instead of burnout.',
      },
    ],
    everydayScenarios: [
      'Building a realistic weekly strength or conditioning routine that fits around a demanding work schedule.',
      'Syncing workout sessions with a friend or partner to stay accountable through busy months.',
      'Tracking training progression without juggling spreadsheets or expensive boutique coaching fees.',
    ],
    specs: [
      { label: 'Vertical', value: 'Personal Fitness & Vitality' },
      { label: 'Live URL', value: 'trainlola.com' },
      { label: 'Platform Type', value: 'Personal Fitness Agent' },
      { label: 'Highlight', value: 'Custom Weekly Plans & Partner Sync' },
    ],
    imageUrl: BRAND_ASSETS.trainLolaImage,
    imageAlt: 'Minimalist dark slate boutique fitness studio lit by warm golden afternoon sunlight',
  },
  {
    id: 'credit-fixer',
    index: '06',
    name: 'Credit Fixer',
    role: 'Credit Repair Agent',
    category: 'Finance & Credit',
    platformType: 'Vertical AI Agent',
    statusLabel: 'Live Platform',
    externalUrl: 'https://credit.longlivemonarch.com',
    displayDomain: 'credit.longlivemonarch.com',
    headline: 'Take back control of your credit report and financial standing.',
    shortSummary:
      'An agentic credit repair platform built to help everyday people audit credit reports, identify disputable inaccuracies, structure dispute workflows, and plan credit-rebuilding steps.',
    editorialWriteup: [
      'A person’s credit profile shapes the cost of housing, transportation, insurance, and business capital—yet credit reporting rules are notoriously opaque, and traditional credit-repair agencies often charge steep monthly retainers for tasks consumers have every legal right to manage themselves.',
      'Credit Fixer, hosted at credit.longlivemonarch.com, puts an intelligent credit repair agent directly in the consumer’s corner. It helps break down credit report line items, flag potentially inaccurate or outdated entries, organize formal dispute documentation, and map disciplined utilization and payment strategies.',
      'True to Monarch’s mission of personal sovereignty, Credit Fixer equips everyday people with clarity and structured execution so they can repair past setbacks and build durable financial footing.',
    ],
    capabilities: [
      {
        title: 'Credit Report Breakdown',
        detail:
          'Clarifies bureaus, tradelines, utilization ratios, and negative marks in plain, transparent terms.',
      },
      {
        title: 'Dispute Organization',
        detail:
          'Helps structure factual dispute letters and keep track of correspondence timelines across bureaus.',
      },
      {
        title: 'Score-Building Roadmaps',
        detail:
          'Maps practical credit-building habits, utilization targets, and milestone checklists tailored to your goals.',
      },
      {
        title: 'Consumer-First Sovereignty',
        detail:
          'Replaces opaque retainer-driven middlemen with direct, transparent consumer intelligence.',
      },
    ],
    everydayScenarios: [
      'Auditing your credit reports for reporting errors or outdated collections before applying for an apartment or auto loan.',
      'Organizing structured bureau dispute documentation and tracking follow-up windows accurately.',
      'Creating a step-by-step utilization and payment plan to strengthen your credit score over the next 6 to 12 months.',
    ],
    specs: [
      { label: 'Vertical', value: 'Personal Credit & Finance' },
      { label: 'Live URL', value: 'credit.longlivemonarch.com' },
      { label: 'Platform Type', value: 'Credit Repair Agent' },
      { label: 'Best For', value: 'Consumers auditing & rebuilding credit' },
    ],
    imageUrl: BRAND_ASSETS.creditFixerImage,
    imageAlt: 'Navy leather ledger and brushed brass desk organizer on dark architectural slate',
  },
  {
    id: 'sentinel',
    index: '07',
    name: 'Sentinel',
    role: 'Personal Trading Agent',
    category: 'Finance & Credit',
    platformType: 'AI Market Research',
    statusLabel: 'Live Platform',
    externalUrl: 'https://sentinel.longlivemonarch.com',
    displayDomain: 'sentinel.longlivemonarch.com',
    headline: 'AI market research grounded in cited sources, built for individual investors.',
    shortSummary:
      'Sentinel Trading delivers cited-source AI market research and analytical synthesis so everyday investors can study markets with institutional clarity and verifiable evidence.',
    editorialWriteup: [
      'Retail investors are routinely flooded with social-media rumors, sensational headlines, and opaque commentary while institutional desks rely on disciplined, source-backed research pipelines. Sentinel Trading closes that research gap for everyday individuals.',
      'Hosted at sentinel.longlivemonarch.com, Sentinel is an AI market research agent engineered around transparency and verifiability—pairing rapid synthesis of market fundamentals, filings, and macroeconomic context with explicit source citations so you can inspect the evidence behind every claim.',
      'Sentinel is explicitly designed as an educational market research tool rather than a black-box tip sheet—empowering self-directed individuals to think critically, verify sources, and rule their own personal finance and investing education.',
    ],
    capabilities: [
      {
        title: 'Cited-Source Market Research',
        detail:
          'Grounds market analysis in traceable citations so users can verify primary sources directly.',
      },
      {
        title: 'Structured Thesis Exploration',
        detail:
          'Synthesizes company fundamentals, catalysts, and risk factors into calm, scannable briefs.',
      },
      {
        title: 'Noise-Free Educational Focus',
        detail:
          'Strips away hype-driven social chatter in favor of disciplined, repeatable research habits.',
      },
      {
        title: 'Self-Directed Clarity',
        detail:
          'Built for everyday people who want institutional-grade research workflows without giving up agency.',
      },
    ],
    everydayScenarios: [
      'Researching a public company’s core business drivers and primary risks with verifiable source links.',
      'Comparing sector trends and earnings context calmly before making independent financial study decisions.',
      'Building a repeatable, evidence-based personal investing research routine.',
    ],
    specs: [
      { label: 'Vertical', value: 'Market Research & Investing' },
      { label: 'Live URL', value: 'sentinel.longlivemonarch.com' },
      { label: 'Platform Type', value: 'Personal Trading & Research Agent' },
      { label: 'Core Standard', value: 'Cited-Source Educational Research' },
    ],
    notice:
      'Sentinel Trading is an educational AI market research tool with cited sources; it does not provide personalized investment, tax, or financial advice.',
    imageUrl: BRAND_ASSETS.sentinelImage,
    imageAlt: 'Dark sapphire glass prisms set into brushed gold structural plates',
  },
  {
    id: 'letsvibeai',
    index: '08',
    name: 'LetsVibeAI',
    role: 'AI Training Platform',
    category: 'AI Education',
    platformType: 'AI Skills Institution',
    statusLabel: 'Live Platform',
    externalUrl: 'https://www.letsvibeai.com',
    displayDomain: 'www.letsvibeai.com',
    headline: 'From idea to shipped product—free hands-on AI agent training for everyone.',
    shortSummary:
      'An AI Skills Institution teaching non-coders, founders, and creators how modern software fits together, how to direct AI coding agents step by step, and how to ship real apps.',
    editorialWriteup: [
      'True “AI for the people” means everyday individuals shouldn’t just consume AI software—they should know how to direct it and build their own tools. LetsVibeAI is Monarch’s AI Skills Institution dedicated to turning curiosity into real, shipped software.',
      'At www.letsvibeai.com, complete beginners with zero prior coding experience can start free through a 10-module hands-on curriculum covering how modern software works and how to direct leading AI coding agents—including Claude Code, Cursor, Lovable, Bolt, v0, and Windsurf—from initial prompt to live hosted product.',
      'Alongside its free video lessons, transcripts, prompt libraries, and curated directories of AI tools and open-source GitHub repositories, LetsVibeAI offers optional community Build Nights, structured cohorts, 1:1 coaching, and custom team workshops for builders who want live guidance.',
    ],
    capabilities: [
      {
        title: 'Free 10-Module Curriculum',
        detail:
          'Step-by-step video lessons, transcripts, planning templates, and project prompts designed for complete beginners.',
      },
      {
        title: 'Multi-Agent Workflow Mastery',
        detail:
          'Practical training across Lovable, Bolt, v0, Cursor, Claude Code, Windsurf, and real deployment platforms.',
      },
      {
        title: 'Curated AI & GitHub Directories',
        detail:
          'Organized resource libraries of practical AI utilities and open-source repositories for builders and operators.',
      },
      {
        title: 'Build Nights & Coaching',
        detail:
          'Optional live community sessions, structured cohorts, 1:1 mentorship, and workforce workshops.',
      },
    ],
    everydayScenarios: [
      'Taking a personal business or community app idea from scratch to a live deployed URL without a computer science degree.',
      'Learning how to direct AI coding agents reliably instead of getting stuck in trial-and-error prompting.',
      'Upskilling a small team or non-technical operator group to automate daily workflows with modern AI tools.',
    ],
    specs: [
      { label: 'Vertical', value: 'AI Literacy & Builder Training' },
      { label: 'Live URL', value: 'www.letsvibeai.com' },
      { label: 'Curriculum', value: '10 Free Hands-On Modules' },
      { label: 'Format', value: 'Self-Paced + Build Nights & Coaching' },
    ],
    imageUrl: BRAND_ASSETS.letsVibeAiImage,
    imageAlt: 'Modern software creator studio desk at blue hour illuminated by a warm brass task lamp',
  },
];

export const VERTICAL_OFFERINGS: Array<{
  index: string;
  title: string;
  category: Exclude<ProductCategory, 'All'>;
  platformsLabel: string;
  summary: string;
}> = [
  {
    index: '01',
    title: 'Law & Civic Access',
    category: 'Law & Civic',
    platformsLabel: 'Lex · GovServe · Civic Pie',
    summary:
      'Pro se legal organization, unified government agency lookup, and nonpartisan hyperlocal district tracking built directly on public clarity.',
  },
  {
    index: '02',
    title: 'Health & Personal Vitality',
    category: 'Health & Fitness',
    platformsLabel: 'Healthie · Train Lola',
    summary:
      'Verified 50-state free and sliding-scale clinic discovery paired with personalized AI workout programming and real-world partner accountability.',
  },
  {
    index: '03',
    title: 'Personal Finance & Credit',
    category: 'Finance & Credit',
    platformsLabel: 'Credit Fixer · Sentinel',
    summary:
      'Consumer-first credit report stewardship alongside cited-source AI market research designed for calm, independent financial decisions.',
  },
  {
    index: '04',
    title: 'AI Craft & Literacy',
    category: 'AI Education',
    platformsLabel: 'LetsVibeAI',
    summary:
      'Free hands-on curriculum and builder workshops taking everyday creators from an initial idea to a real shipped product using modern AI agents.',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'People-First Super Intelligence',
    body: 'Frontier AI should not stay locked behind enterprise budgets or insider institutions. Every Monarch platform translates complex systems—law, medicine, municipal bureaucracy, credit, and markets—into clear tools built for everyday households.',
  },
  {
    index: '02',
    title: 'Personal Sovereignty & Agency',
    body: 'Our mantra—“Be the King of Your Super Intelligence”—means technology amplifies your judgment rather than replacing it. You keep control over your decisions, backed by cited research, public records, and transparent workflows.',
  },
  {
    index: '03',
    title: 'Vertical Depth Over Generic Noise',
    body: 'Instead of one vague wrapper, Monarch Super Intelligent Holdings builds focused vertical applications engineered around real-world domains: pro se legal prep, 50-state free clinics, hyperlocal civic records, fitness accountability, credit repair, market research, and hands-on AI training.',
  },
  {
    index: '04',
    title: 'Empowering Humans & Intelligent Counterparts',
    body: 'Under Diamitani Industries, Inc., we champion constructive alignment—building thoughtful software that elevates human capability while fostering responsible, dignified collaboration with super intelligent systems.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is Monarch Super Intelligent Holdings?',
    answer:
      'Monarch Super Intelligent Holdings is a holding company owned and operated by Diamitani Industries, Inc., led by President and Founder Patrick Diamitani. We own and operate a portfolio of vertical AI applications and public directories designed to help everyday people put super intelligence to practical use across law, healthcare, government, civic life, fitness, credit, market research, and AI training.',
  },
  {
    question: 'How do I access each Monarch platform?',
    answer:
      'Each vertical platform runs as its own dedicated web application. Click any platform in our Featured Platforms slider, the Platforms directory, or the Compare matrix to read our complete writeup and follow the direct external link straight to the live site.',
  },
  {
    question: 'Are directories like Healthie and Civic Pie free to use?',
    answer:
      'Yes. Healthie is a public nationwide directory of verified free clinics, sliding-scale FQHCs, and 501(r) hospital Charity Care programs across all 50 states and DC, and Civic Pie is a free, nonpartisan, public-data-only hyperlocal civic platform requiring no account. LetsVibeAI also provides its complete 10-module core AI training curriculum for free.',
  },
  {
    question: 'Does Sentinel provide investment advice or does Lex replace an attorney?',
    answer:
      'No. Sentinel Trading is an educational AI market research tool built around cited sources—it does not offer personalized investment advice. Likewise, Lex is a pro se legal information and case organization agent designed to help self-represented individuals stay prepared, not formal legal representation by a licensed attorney.',
  },
  {
    question: 'How can partners, press, or organizations connect with Diamitani Industries, Inc.?',
    answer:
      'Book time directly via calendly.com/diamitani or send an email to patrick.diamitani@gmail.com regarding partnerships, media coverage, community health or civic rollouts, or team AI workshops through LetsVibeAI.',
  },
];

export function getProductById(id: string): MonarchProduct | undefined {
  const normalized = id === 'legalus' ? 'lex' : id;
  return MONARCH_PRODUCTS.find((product) => product.id === normalized);
}
