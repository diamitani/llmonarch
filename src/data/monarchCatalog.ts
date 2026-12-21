export type ProductCategory =
  | 'All'
  | 'Flagship'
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
  externalUrl: string | null;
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
  accentTone: 'gold' | 'blue';
  starterPrompt: string;
}

export const BRAND_ASSETS = {
  logoMark: '/assets/aistudio/logo-mark-light_4b5f19e6.png',
  logoLockup: '/assets/aistudio/logo-lockup-light_3943e7e8.png',
  heroImage: '/src/assets/images/hero_monarch_sovereign_1797843891353.jpg',
  agentImage: '/src/assets/images/spotlight_monarch_agent_1797843891778.jpg',
  civicLawImage: '/src/assets/images/spotlight_civic_law_1797843892036.jpg',
  healthVitalityImage: '/src/assets/images/spotlight_health_vitality_1797843893107.jpg',
  financeLearningImage: '/src/assets/images/spotlight_finance_learning_1797843894293.jpg',
};

export const COMPANY_INFO = {
  name: 'Monarch Super Intelligent Holdings',
  shortName: 'Monarch',
  parentCompany: 'Diamitani Industries, Inc.',
  founderName: 'Patrick Diamitani',
  founderTitle: 'President and Founder',
  motto: 'AI for the people',
  primaryMantra: 'Super Intelligence to Rule Your Kingdom',
  secondaryMantra: 'Be the King of Your Super Intelligence',
  overview:
    'Monarch Super Intelligent Holdings is a holding company owned and operated by Diamitani Industries, Inc. We own and operate a portfolio of vertical AI applications for consumers—building agentic web apps across finance, health, government, law, fitness, and AI education to help everyday people make the most out of super intelligence.',
  advocacy:
    'We advocate for people-first use of AI and technology to better and empower the human race as well as our super intelligent counterparts.',
};

export const MONARCH_PRODUCTS: MonarchProduct[] = [
  {
    id: 'monarch-agent',
    index: '01',
    name: 'Monarch Agent',
    role: 'Agent & Lifestyle Dashboard',
    category: 'Flagship',
    platformType: 'Flagship Personal Agent',
    statusLabel: 'Live on Monarch',
    externalUrl: null,
    displayDomain: 'Live Workspace',
    headline: 'Your personal command layer across every Monarch vertical.',
    shortSummary:
      'Our flagship personal agent and lifestyle dashboard—connecting everyday decisions across law, healthcare, city agencies, civic life, fitness, credit, trading research, and AI training.',
    editorialWriteup: [
      'Monarch Agent & Lifestyle Dashboard is the first product of Monarch Super Intelligent Holdings and the connective tissue across the entire portfolio. Instead of forcing everyday people to hunt through disconnected directories, dense government PDFs, or fragmented software subscriptions, Monarch Agent brings personal super intelligence into a single calm starting point.',
      'Whether you need help locating a verified free clinic on Healthie, checking who represents your district on Civic Pie, preparing pro se case organization in Legalus, or planning your next training week with Train Lola, Monarch Agent interprets your plain-language request and routes you directly to the right vertical platform with clear context.',
      'Built around our core belief—“Be the King of Your Super Intelligence”—Monarch Agent puts the individual in command. You stay in control of your decisions, your life logistics, and how intelligent tools serve your household.',
    ],
    capabilities: [
      {
        title: 'Cross-Portfolio Routing',
        detail:
          'Translates everyday questions in plain English into clear next steps and direct links to the right Monarch application.',
      },
      {
        title: 'Lifestyle Command Context',
        detail:
          'Bridges healthcare, civic services, legal preparation, personal fitness, credit repair, market research, and AI learning in one conversation.',
      },
      {
        title: 'People-First Guidance',
        detail:
          'Explains complex institutional systems clearly without corporate jargon, paywalls, or black-box assumptions.',
      },
      {
        title: 'Live Interactive Access',
        detail:
          'Available right here on the Monarch website—ask a question and stream grounded answers immediately.',
      },
    ],
    everydayScenarios: [
      'You are facing an unfamiliar civic, healthcare, or financial hurdle and want to know which Monarch tool solves it fastest.',
      'You want a unified orientation to Monarch Super Intelligent Holdings, Diamitani Industries, Inc., and how our vertical agents fit together.',
      'You want immediate practical guidance before jumping into Healthie, Legalus, GovServe, Civic Pie, Train Lola, Credit Fixer, Sentinel, or LetsVibeAI.',
    ],
    specs: [
      { label: 'Vertical', value: 'Flagship & Lifestyle' },
      { label: 'Access', value: 'Built-in Live Agent' },
      { label: 'Primary Role', value: 'Routing & Personal Intelligence' },
      { label: 'Operator', value: 'Monarch Super Intelligent Holdings' },
    ],
    imageUrl: BRAND_ASSETS.agentImage,
    imageAlt: 'Precision dark navy and brushed gold sovereign dial representing Monarch Agent',
    accentTone: 'gold',
    starterPrompt:
      'Give me a quick tour of the Monarch portfolio and how Monarch Agent helps everyday people.',
  },
  {
    id: 'legalus',
    index: '02',
    name: 'Legalus',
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
      'Millions of people enter civil, housing, family, and small-claims courts each year without legal counsel—often navigating unfamiliar procedural terminology, strict deadlines, and intimidating filing rules alone. Legalus was created to bring accessible, structured intelligence directly to self-represented (pro se) litigants.',
      'Operating at lex.longlivemonarch.com, Legalus acts as an organized case companion: helping users break down complex legal situations into chronological timelines, clarify filing stages, review document checklists, and structure factual narratives clearly before stepping into a courthouse or consulting legal aid.',
      'Legalus embodies Monarch’s “AI for the people” principle where stakes are highest—removing unnecessary friction and informational asymmetry so everyday citizens can stand informed and prepared.',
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
      'Legalus provides legal information and pro se case organization tools; it does not constitute formal legal advice or attorney representation.',
    imageUrl: BRAND_ASSETS.civicLawImage,
    imageAlt: 'Monumental limestone and deep navy steel colonnade representing Legalus',
    accentTone: 'gold',
    starterPrompt:
      'How can Legalus help someone representing themselves pro se organize a case?',
  },
  {
    id: 'healthie',
    index: '03',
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
    imageUrl: BRAND_ASSETS.healthVitalityImage,
    imageAlt: 'Serene modern glass and slate wellness pavilion at twilight representing Healthie',
    accentTone: 'blue',
    starterPrompt:
      'What kinds of clinics and hospital charity care options can I find on Healthie?',
  },
  {
    id: 'govserve',
    index: '04',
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
    imageUrl: BRAND_ASSETS.civicLawImage,
    imageAlt: 'Architectural civic colonnade arches at dusk representing GovServe',
    accentTone: 'blue',
    starterPrompt:
      'How does GovServe help me find local city and government agencies?',
  },
  {
    id: 'civic-pie',
    index: '05',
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
    imageUrl: BRAND_ASSETS.heroImage,
    imageAlt: 'Modern civic architectural atrium at twilight representing Civic Pie',
    accentTone: 'gold',
    starterPrompt:
      'What local district information and elected official details can I look up on Civic Pie?',
  },
  {
    id: 'train-lola',
    index: '06',
    name: 'Train Lola',
    role: 'Personal Fitness Agent',
    category: 'Health & Fitness',
    platformType: 'Vertical AI Agent',
    statusLabel: 'Live Platform',
    externalUrl: 'https://www.trainlola.com',
    displayDomain: 'www.trainlola.com',
    headline: 'Personalized AI workout planning built around real accountability.',
    shortSummary:
      'An AI-powered personal fitness platform delivering custom weekly workout plans, structured progress tracking, and calendar-synced social training with friends or partners.',
    editorialWriteup: [
      'Consistency is the hardest part of personal fitness—not because people lack ambition, but because generic workout templates rarely fit real schedules, recovery needs, or daily life. Train Lola brings adaptive personal coaching into an intuitive, human-centered fitness agent.',
      'Available at www.trainlola.com, Lola builds customized weekly workout plans tailored to your goals and tracks measurable progress session by session, removing the friction of figuring out what to train each day.',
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
      { label: 'Live URL', value: 'www.trainlola.com' },
      { label: 'Platform Type', value: 'Personal Fitness Agent' },
      { label: 'Highlight', value: 'Custom Weekly Plans & Partner Sync' },
    ],
    imageUrl: BRAND_ASSETS.healthVitalityImage,
    imageAlt: 'Architectural wellness pavilion reflecting calm evening light representing Train Lola',
    accentTone: 'gold',
    starterPrompt:
      'How does Train Lola build weekly workout plans and social accountability?',
  },
  {
    id: 'credit-fixer',
    index: '07',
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
    imageUrl: BRAND_ASSETS.financeLearningImage,
    imageAlt: 'Dark sapphire glass prisms and brushed gold structural inlays representing Credit Fixer',
    accentTone: 'blue',
    starterPrompt:
      'How does Credit Fixer help everyday people audit reports and plan credit repair?',
  },
  {
    id: 'sentinel',
    index: '08',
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
    imageUrl: BRAND_ASSETS.financeLearningImage,
    imageAlt: 'Precision navy prisms and gold plates representing Sentinel Trading market research',
    accentTone: 'gold',
    starterPrompt:
      'How does Sentinel Trading approach AI market research with cited sources?',
  },
  {
    id: 'letsvibeai',
    index: '09',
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
    imageUrl: BRAND_ASSETS.agentImage,
    imageAlt: 'Precision architectural hardware dial representing LetsVibeAI craft and training',
    accentTone: 'blue',
    starterPrompt:
      'What does the free 10-module curriculum on LetsVibeAI teach non-coders?',
  },
];

export const SLIDER_PRODUCTS = MONARCH_PRODUCTS.filter((p) => p.id !== 'monarch-agent');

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
    question: 'How do I access each Monarch product?',
    answer:
      'Each vertical platform runs as its own dedicated web application. Click any product in the Tools & Platforms slider or Portfolio directory to read our full writeup and click its direct external link to launch the live site. You can also talk to Monarch Agent directly on this site for instant routing.',
  },
  {
    question: 'What is the Monarch Agent & Lifestyle Dashboard?',
    answer:
      'Monarch Agent is our flagship personal assistant and command hub connecting the entire Monarch ecosystem. Right here on the website, you can chat live with Monarch Agent to ask questions about any platform, get oriented on everyday challenges, and jump directly to the tool that fits your situation.',
  },
  {
    question: 'Are Monarch’s directories like Healthie and Civic Pie free to use?',
    answer:
      'Yes. Healthie is a public nationwide directory of verified free clinics, sliding-scale FQHCs, and 501(r) hospital Charity Care programs across all 50 states and DC, and Civic Pie is a free, nonpartisan, public-data-only hyperlocal civic platform requiring no account. LetsVibeAI also provides its complete 10-module core AI training curriculum for free.',
  },
  {
    question: 'Does Sentinel provide investment advice or does Legalus replace an attorney?',
    answer:
      'No. Sentinel Trading is an educational AI market research tool built around cited sources—it does not offer personalized investment advice. Likewise, Legalus is a pro se legal information and case organization agent designed to help self-represented individuals stay prepared, not formal legal representation by a licensed attorney.',
  },
  {
    question: 'How can partners, press, or builders connect with Diamitani Industries, Inc.?',
    answer:
      'Use the Contact section on this site to send an inquiry regarding partnerships, media, enterprise AI workshops through LetsVibeAI, or Monarch Super Intelligent Holdings initiatives.',
  },
];

export function getProductById(id: string): MonarchProduct | undefined {
  return MONARCH_PRODUCTS.find((product) => product.id === id);
}

export function findMentionedProducts(text: string): MonarchProduct[] {
  const lower = text.toLowerCase();
  const matchers: Array<{ id: string; terms: string[] }> = [
    { id: 'legalus', terms: ['legalus', 'lex.longlivemonarch.com', 'pro se'] },
    { id: 'healthie', terms: ['healthie', 'healthie.longlivemonarch.com', 'free clinic'] },
    { id: 'govserve', terms: ['govserve', 'gov serve', 'gov.longlivemonarch.com'] },
    { id: 'civic-pie', terms: ['civic pie', 'civicpie', 'civicpie.com'] },
    { id: 'train-lola', terms: ['train lola', 'trainlola', 'lola'] },
    { id: 'credit-fixer', terms: ['credit fixer', 'credit.longlivemonarch.com', 'credit repair'] },
    { id: 'sentinel', terms: ['sentinel', 'sentinel.longlivemonarch.com'] },
    { id: 'letsvibeai', terms: ['letsvibeai', 'lets vibe ai', 'letsvibeai.com', 'vibe coding'] },
  ];

  const found: MonarchProduct[] = [];
  for (const matcher of matchers) {
    if (matcher.terms.some((t) => lower.includes(t))) {
      const product = getProductById(matcher.id);
      if (product) found.push(product);
    }
  }
  return found.slice(0, 3);
}
