export type ProductCategory =
  | 'All'
  | 'Law & Civic'
  | 'Health & Fitness'
  | 'Finance & Credit'
  | 'Creators & Artists'
  | 'Business & GTM'
  | 'AI Education';

export const PORTFOLIO_CATEGORIES: ProductCategory[] = [
  'All',
  'Creators & Artists',
  'Health & Fitness',
  'AI Education',
  'Business & GTM',
  'Finance & Credit',
  'Law & Civic',
];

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
  artispreneurImage: '/src/assets/images/platform_artispreneur_stage.jpg',
  logoMark: '/assets/aistudio/logo-mark-light_4b5f19e6.png',
  logoLockup: '/assets/aistudio/logo-lockup-light_3943e7e8.png',
  heroImage: '/src/assets/images/hero_people_business_1797850022165.jpg',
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
  artSoxImage: '/src/assets/images/platform_artsox_wearable_1798274853597.jpg',
  stagePathImage: '/src/assets/images/platform_stagepath_venue_1798274854194.jpg',
  artistEpksImage: '/src/assets/images/platform_artistepks_presskit_1798274854795.jpg',
  enablyGtmImage: '/src/assets/images/platform_enably_gtm_1798274855737.jpg',
  submissionlyImage: '/src/assets/images/platform_submissionly_radio_1798274856634.jpg',
  skillCoImage: '/src/assets/images/platform_skillco_library_1798439400000.jpg',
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
    'Monarch Super Intelligent Holdings owns and operates vertical AI platforms that help everyday consumers, independent creators, and business teams across music and the arts, health, go-to-market, finance, and law. Each of our platforms caters to a specific need and is designed to help you master and navigate your own personal kingdom.',
  primaryMantra: 'Super Intelligence to Rule Your Kingdom',
  secondaryMantra: 'Be the King of Your Super Intelligence',
  calendlyUrl: 'https://calendly.com/diamitani',
  contactEmail: 'patrick.diamitani@gmail.com',
  overview:
    'Monarch Super Intelligent Holdings is a holding company owned and operated by Diamitani Industries, Inc. We own and operate a portfolio of vertical AI applications and directories spanning independent artists, wearable art, healthcare, AI education, business go-to-market, fitness, finance, government, civic life and law.',
  advocacy:
    'We advocate for people-first use of AI and technology to better and empower the human race as well as our super intelligent counterparts.',
};

export const MONARCH_PRODUCTS: MonarchProduct[] = [
  {
    id: 'artispreneur',
    index: '01',
    name: 'Artispreneur',
    role: 'AI Manager for Independent Artists',
    category: 'Creators & Artists',
    platformType: 'Label Workspace',
    statusLabel: 'Featured Company',
    externalUrl: 'https://www.artispreneur.com',
    displayDomain: 'artispreneur.com',
    headline: 'Artispreneur empowers artists to become entrepreneurs.',
    shortSummary:
      'An AI agent manager and label workspace for running your music business: E.I.N. and P.R.O. setup, contracts, press kits and an industry directory.',
    editorialWriteup: [
      'Artispreneur empowers artists to become entrepreneurs. It gives independent artists an AI agent manager and a label workspace to manage their music business.',
      'Catalogue, splits, contracts, releases, the industry directory, the Academy and Artie, the AI manager, sit in one place.',
      'Art means business. It is free to start, with no card needed.',
    ],
    capabilities: [
      { title: 'Ask Artie', detail: 'An AI manager that drafts the work while you approve it.' },
      { title: 'Business Setup', detail: 'Guidance for your E.I.N. and P.R.O. registration.' },
      { title: 'Contracts & Splits', detail: 'Keep splits and agreements with your catalogue.' },
      { title: 'Press Kit, Directory & Academy', detail: 'Build your artist page, find industry contacts and learn the business.' },
    ],
    everydayScenarios: [
      'Setting up the business behind your music before a release.',
      'Preparing contracts and splits with collaborators.',
      'Putting your music, booking details and press kit in one link.',
    ],
    specs: [
      { label: 'Vertical', value: 'Music Business' },
      { label: 'Live URL', value: 'artispreneur.com' },
      { label: 'Platform Type', value: 'Label Workspace' },
      { label: 'Best For', value: 'Independent artists' },
    ],
    imageUrl: BRAND_ASSETS.artispreneurImage,
    imageAlt: 'Singer, bassist and guitarist in silhouette on a gold-lit stage beside a turntable and mixing desk',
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
    id: 'stage-path',
    index: '03',
    name: 'Stage Path',
    role: 'National Stage & Open Mic Directory',
    category: 'Creators & Artists',
    platformType: 'Performer Directory',
    statusLabel: 'Live Platform',
    externalUrl: 'https://stagepath.live',
    displayDomain: 'stagepath.live',
    headline: 'Every stage. One directory. Built to get working performers booked.',
    shortSummary:
      'Powered by Artispreneur, Stage Path indexes 6,669 live US venues and 3,319 weekly open mics across 1,345 cities in all 50 states and D.C., with personal stage roadmaps and direct Gmail & Outlook pitching.',
    editorialWriteup: [
      'Getting on stage as an independent musician, comedian, or live performer usually means combing through outdated Facebook events, dead venue links, and scattered spreadsheets city by city. Stage Path by Artispreneur replaces that guesswork with one national directory built specifically for working performers.',
      'At stagepath.live, artists can explore 6,669 live US venues and 3,319 weekly open mics spanning 1,345 cities across all 50 states and Washington, D.C. By choosing their state, craft, and stage goal, performers generate a Personal Stage Roadmap that maps local open mics, target rooms, and structured booking steps.',
      'Performers can also build an artist membership profile, save target rooms, download the complete US venue list for $19.99, or send direct booking pitches straight from their own Gmail or Outlook inbox—keeping full ownership of every relationship.',
    ],
    capabilities: [
      {
        title: '6,669 US Live Venues & 3,319 Open Mics',
        detail:
          'Searchable national database covering 1,345 cities across all 50 US states and Washington, D.C.',
      },
      {
        title: 'Personal Stage Roadmap',
        detail:
          'Select your state, craft, and stage goal to generate a tailored map of local open mics and bookable rooms.',
      },
      {
        title: 'Direct Inbox Booking Pitches',
        detail:
          'Reach venues directly from your own Gmail or Outlook inbox while saving and tracking target rooms in one workspace.',
      },
      {
        title: 'Artist Profiles & Full List Download',
        detail:
          'Create an artist membership profile or download the complete US venue directory ($19.99) for tour routing.',
      },
    ],
    everydayScenarios: [
      'Routing an independent regional tour by filtering live venues across Austin, Nashville, New York, Los Angeles, or any of the 50 states.',
      'Finding verified weekly open mics in a new city to test fresh material and build local stage presence.',
      'Pitching club talent buyers directly from Gmail or Outlook without paying booking-agency commissions.',
    ],
    specs: [
      { label: 'Vertical', value: 'Live Performance & Touring' },
      { label: 'Live URL', value: 'stagepath.live' },
      { label: 'Coverage', value: '6,669 Venues · 3,319 Open Mics' },
      { label: 'Reach', value: '1,345 Cities · 50 States & DC' },
    ],
    imageUrl: BRAND_ASSETS.stagePathImage,
    imageAlt: 'Intimate live music club stage illuminated by a warm golden spotlight beam onto a classic microphone stand',
  },
  {
    id: 'artistepks',
    index: '04',
    name: 'ArtistEPKs',
    role: 'AI Electronic Press Kit Builder',
    category: 'Creators & Artists',
    platformType: 'Vertical AI Agent',
    statusLabel: 'Live Platform',
    externalUrl: 'https://artistepks.com',
    displayDomain: 'artistepks.com',
    headline: 'Your music deserves a better introduction—built in minutes through conversation.',
    shortSummary:
      'Powered by Artispreneur, ArtistEPKs guides independent musicians through a free AI chat to turn their story, music, and milestones into a hosted Electronic Press Kit for bookers, labels, festivals, and press.',
    editorialWriteup: [
      'An Electronic Press Kit (EPK) is the industry-standard resume for independent artists—the single link sent to festival talent buyers, booking agents, record labels, brands, and journalists. Yet most working musicians either spend weeks wrestling with page builders or send scattered links that get overlooked.',
      'At artistepks.com, ArtistEPKs by Artispreneur simplifies the entire process into a guided conversation. Artists start chatting with the EPK agent for free—with no account and no design skills required—bringing their bio details, tracks, and career milestones together naturally.',
      'Once ready to publish, creators choose a simple one-time unlock ($19.99 for a clean One-Sheet or $29 for the Full EPK Package covering 5 EPK types) to generate a polished, hosted live link ready to share with bookers, media, and collaborators.',
    ],
    capabilities: [
      {
        title: 'Conversational EPK Agent',
        detail:
          'Chat for free with no upfront account to organize your biography, music links, press quotes, and booking milestones.',
      },
      {
        title: '5 Industry-Ready EPK Types',
        detail:
          'Tailored formats built for venue bookers, festival talent buyers, record labels, brand partners, and music journalists.',
      },
      {
        title: 'Hosted Live Share Link',
        detail:
          'Publishes a clean, mobile-ready digital portfolio page you can paste straight into booking pitches and submissions.',
      },
      {
        title: 'Simple One-Time Pricing',
        detail:
          'No recurring monthly website tax—unlock a One-Sheet for $19.99 or the Full EPK Package for $29 one-time.',
      },
    ],
    everydayScenarios: [
      'Turning raw career notes and streaming links into a booker-ready hosted EPK before pitching a festival lineup.',
      'Sending one crisp, professional introduction link to club promoters, press outlets, and potential collaborators.',
      'Launching a clean music press kit in minutes without hiring a web designer or paying ongoing monthly SaaS fees.',
    ],
    specs: [
      { label: 'Vertical', value: 'Artist Marketing & Press Kits' },
      { label: 'Live URL', value: 'artistepks.com' },
      { label: 'Platform Type', value: 'Conversational AI EPK Builder' },
      { label: 'Pricing', value: '$19.99 One-Sheet · $29 Full EPK' },
    ],
    imageUrl: BRAND_ASSETS.artistEpksImage,
    imageAlt: 'Independent musician studio desk at blue hour with a brass condenser microphone, navy folio, vinyl record, and warm desk lamp',
  },
  {
    id: 'submissionly',
    index: '05',
    name: 'Submissionly',
    role: 'Curated Music Submission Directory',
    category: 'Creators & Artists',
    platformType: 'Curated Industry Directory',
    statusLabel: 'Live Platform',
    externalUrl: 'https://www.submissionly.com',
    displayDomain: 'submissionly.com',
    headline: 'Find the right radio, playlist, blog, venue, or label for your next release.',
    shortSummary:
      'Powered by Artispreneur, Submissionly is an independent music submission directory indexing 24,751 curated outlets—spanning 11,257 radio stations, 6,930 venues, 2,864 blogs, and 1,878 playlists—with route checks and a submission tracker.',
    editorialWriteup: [
      'Releasing independent music is only half the work; getting tracks heard by the right curators, DJs, writers, and talent buyers often means navigating pay-to-play middlemen or dead submission forms. Submissionly by Artispreneur gives independent artists and their teams direct, curated access to outlets that actually take submissions.',
      'At submissionly.com, artists can browse 24,751 outlet listings alongside 18,271 public artist profiles across every major release channel—including 11,257 radio stations, 6,930 venues, 2,864 music blogs, and 1,878 playlists, plus podcasts, newspapers, and record labels across the USA, UK, Los Angeles, NYC, London, Chicago, and global markets.',
      'To save artists hours of wasted outreach, Submissionly pairs channel, genre, and location filters with Link Status route checks (showing when an outlet URL was last verified live) and a built-in Submission Tracker so every release campaign stays organized from first pitch to placement.',
    ],
    capabilities: [
      {
        title: '24,751 Curated Music Outlets',
        detail:
          'Indexes 11,257 radio stations, 6,930 venues, 2,864 music blogs, 1,878 playlists, podcasts, labels, and press in one directory.',
      },
      {
        title: 'Channel, Genre & Location Filters',
        detail:
          'Zero in on targeted US, UK, and international markets—including LA, NYC, London, and Chicago—by exact format and genre.',
      },
      {
        title: 'Live Link Status Route Checks',
        detail:
          'Displays last-checked link status on listings so artists verify active submission routes before spending time pitching.',
      },
      {
        title: 'Submission Tracker & Artist Profiles',
        detail:
          'Manage active release outreach with a built-in tracker alongside a network of 18,271 public artist profiles.',
      },
    ],
    everydayScenarios: [
      'Building a targeted radio, blog, and playlist outreach list ahead of a single or album release across the US and UK.',
      'Checking live outlet link status before crafting tailored press pitches to avoid dead submission forms.',
      'Tracking sent pitches and curator responses in one organized release campaign dashboard.',
    ],
    specs: [
      { label: 'Vertical', value: 'Music PR, Radio & Playlist Outreach' },
      { label: 'Live URL', value: 'submissionly.com' },
      { label: 'Directory Scale', value: '24,751 Outlets · 18,271 Profiles' },
      { label: 'Key Tools', value: 'Route Link Checks & Submission Tracker' },
    ],
    imageUrl: BRAND_ASSETS.submissionlyImage,
    imageAlt: 'Independent radio curator adjusting an analog broadcast console bathed in warm amber light inside a twilight navy studio',
  },
  {
    id: 'artsox',
    index: '06',
    name: 'ArtSox',
    role: 'AI Custom ArtWear Studio',
    category: 'Creators & Artists',
    platformType: 'AI Design Studio & Shop',
    statusLabel: 'Live Platform',
    externalUrl: 'https://artsox.shop',
    displayDomain: 'artsox.shop',
    headline: 'ArtWear — chat your idea or upload any image into custom art socks.',
    shortSummary:
      'An AI-powered custom ArtWear studio that turns any photo, drawing, or chat prompt into cuff-to-toe art socks—restyle like Van Gogh, Monet, Picasso, or Dali, preview real mockups free, or sell your own artist designs.',
    editorialWriteup: [
      'ArtSox brings fine art off museum walls and puts everyday creativity onto wearable pieces anyone can design in minutes. Whether it is a favorite pet photo, a child’s drawing, a sunset over a lake, or an original prompt typed directly into the design chat, ArtSox transforms personal imagery into edge-to-edge printed socks and ArtWear.',
      'Hosted at artsox.shop, the platform lets visitors experiment for free with no account required—reimagining uploaded art in classic painterly styles like Van Gogh, Monet, Picasso, Dali, or comic panels, then fine-tuning full-wrap, mirrored, repeat, or single-piece layouts and inspecting a realistic print mockup before buying. Ready-made collections span Crew socks ($19.99), Dress socks ($19.99), Leggings ($54.99), and Art prints (from $69) with free US shipping.',
      'ArtSox also doubles as a frictionless creator storefront: independent artists can save and submit original designs to launch their own ArtSox artist page while the platform handles made-to-order printing and doorstep fulfillment.',
    ],
    capabilities: [
      {
        title: 'Conversational Art Design Chat',
        detail:
          'Upload any photo or drawing—or describe a concept in plain language—and restyle it in painterly movements like Van Gogh, Monet, Picasso, or Dali.',
      },
      {
        title: 'Live Print Mockup & Layout Tuning',
        detail:
          'Adjust full-wrap, mirrored, repeat, or focal placement, sizing, and sock color, then inspect a realistic print mockup before ordering.',
      },
      {
        title: 'Ready-Made ArtWear Collections',
        detail:
          'Browse curated photography and painting pairs across Crew socks ($19.99), Dress socks ($19.99), Leggings ($54.99), and Art prints.',
      },
      {
        title: 'Artist Storefronts & Fulfillment',
        detail:
          'Creators submit original pairs to get a dedicated artist page while ArtSox handles on-demand printing and free US shipping.',
      },
    ],
    everydayScenarios: [
      'Turning a personal photograph or child’s sketch into a one-of-a-kind Van Gogh–styled gift pair in minutes with zero design software.',
      'Previewing full-wrap custom sock mockups for free without creating an account before committing to a print.',
      'Launching an independent artist collection on ArtSox without holding inventory or managing fulfillment.',
    ],
    specs: [
      { label: 'Vertical', value: 'Custom ArtWear & Creator Commerce' },
      { label: 'Live URL', value: 'artsox.shop' },
      { label: 'Pricing', value: '$19.99 Pairs · Free US Shipping' },
      { label: 'Access', value: 'Free Design Preview · No Account Needed' },
    ],
    notice:
      'Design chat and realistic print previews are live and free to use at artsox.shop; made-to-order checkout opens soon.',
    imageUrl: BRAND_ASSETS.artSoxImage,
    imageAlt: 'Vibrant painterly fine-art knitted crew socks displayed on obsidian-navy slate beside woven textile swatches and brass shears',
  },
  {
    id: 'letsvibeai',
    index: '07',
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
  {
    id: 'skillco',
    index: '08',
    name: 'SkillCo',
    role: 'Agent Skills Library',
    category: 'AI Education',
    platformType: 'AI Agent Skills Library',
    statusLabel: 'Live Platform',
    externalUrl: 'https://skillco.work',
    displayDomain: 'skillco.work',
    headline: 'Ready-to-install skills for your AI agent.',
    shortSummary:
      'A library of ready-to-install skills for your AI agent. Find the skill that does the job, download it, and drop it into Claude, Codex, or any agent that reads a SKILL.md.',
    editorialWriteup: [
      'An AI agent is only as good as what you teach it, and writing every skill from scratch takes time. SkillCo gives you a library of skills that are ready to install.',
      'At skillco.work, say what you need, find the skill that does it, and download it.',
      'Drop the skill into Claude, Codex, or any agent that reads a SKILL.md, then edit it to make it yours.',
    ],
    capabilities: [
      { title: 'Skill Library', detail: 'Browse skills and find the one that fits the job.' },
      { title: 'Download and Install', detail: 'Add a skill to Claude, Codex, or any agent that reads a SKILL.md.' },
      { title: 'Yours to Edit', detail: 'Skills are plain files you can change to match how you work.' },
    ],
    everydayScenarios: [
      'Giving your agent a new skill without writing it from scratch.',
      'Adapting a downloaded skill to the way you or your team works.',
    ],
    specs: [
      { label: 'Vertical', value: 'AI Agent Skills' },
      { label: 'Live URL', value: 'skillco.work' },
      { label: 'Works With', value: 'Claude, Codex & SKILL.md Agents' },
      { label: 'Format', value: 'Downloadable Skills' },
    ],
    imageUrl: BRAND_ASSETS.skillCoImage,
    imageAlt: 'A builder choosing a card from a wooden library catalog in a twilight navy-and-gold studio',
  },
  {
    id: 'enably',
    index: '09',
    name: 'Enably',
    role: 'Business Go-To-Market AI',
    category: 'Business & GTM',
    platformType: 'Business AI Agent',
    statusLabel: 'Live Platform',
    externalUrl: 'https://enablygtm.com',
    displayDomain: 'enablygtm.com',
    headline: 'Your business go-to-market plan, written from your own website in minutes.',
    shortSummary:
      'Built by Salesgency for sales leaders, founders, and GTM teams—Enably reads your website to draft your Ideal Customer Profile, lean tech stack, outbound sequences, and 30-60-90 playbook with human approval on every action.',
    editorialWriteup: [
      'Enably extends Monarch’s vertical intelligence into the business arena—built by Salesgency specifically for sales leaders, founders, and go-to-market teams who need a working revenue plan without months of consulting overhead or runaway software spend.',
      'At enablygtm.com, teams can paste their website URL for a free, no-sign-up Instant GTM Blueprint generated in under a minute. Enably reads your homepage and key pages directly to draft your Ideal Customer Profile (ICP), positioning messaging, recommended lean starter tech stack (such as HubSpot Starter, Apollo.io, and Gmail/Resend under $70/month), outbound plays, and a structured 30-60-90 day plan across Outbound Pipeline, Product Launch, Enterprise Expansion, Inbound & Content, or Partnerships.',
      'Designed around human-in-the-loop control and installable Skill Packs, Enably guarantees that you review and approve every outbound email and CRM change before anything ever reaches a prospect.',
    ],
    capabilities: [
      {
        title: 'Instant Website-to-GTM Blueprint',
        detail:
          'Paste any business URL for a free preview—no sign-up needed—drafting your ICP, messaging, and 30-60-90 plan solely from what your site says.',
      },
      {
        title: 'Lean Starter Tech Stack Mapping',
        detail:
          'Recommends practical, cost-conscious CRM, buyer-finding, and email tools tailored to your team’s actual stage and budget.',
      },
      {
        title: 'Installable GTM Skill Packs',
        detail:
          'Modular sales playbooks and agent skills across Outbound Pipeline, Product Launch, Enterprise Expansion, Inbound, and Partnerships.',
      },
      {
        title: 'Approval-First CRM & Outreach Safety',
        detail:
          'Human-in-the-loop governance ensures sales leaders review and approve every message and CRM update before execution.',
      },
    ],
    everydayScenarios: [
      'Generating a grounded ICP, outbound sequence, and 30-60-90 sales roadmap from a startup’s live website in under a minute.',
      'Auditing and assembling a lean sub-$70/month sales stack before hiring or scaling an outbound motion.',
      'Equipping founders and small GTM teams with approval-gated outbound plays without risking rogue AI emails to prospects.',
    ],
    specs: [
      { label: 'Vertical', value: 'Business Sales & Go-To-Market' },
      { label: 'Live URL', value: 'enablygtm.com' },
      { label: 'Built For', value: 'Sales Leaders, Founders & GTM Teams' },
      { label: 'Safeguard', value: 'Human Approval Before Send / CRM Sync' },
    ],
    imageUrl: BRAND_ASSETS.enablyGtmImage,
    imageAlt: 'Two business leaders reviewing a go-to-market strategy across a walnut conference table in a twilight navy-and-gold glass studio',
  },
  {
    id: 'train-lola',
    index: '10',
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
    index: '11',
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
    index: '12',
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
    id: 'govserve',
    index: '13',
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
    index: '14',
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
    id: 'lex',
    index: '15',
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
    title: 'Creators & Independent Artists',
    category: 'Creators & Artists',
    platformsLabel: 'Artispreneur · Stage Path · ArtistEPKs · Submissionly · ArtSox',
    summary:
      'An AI manager and label workspace, wearable AI art creation, 6,669 US live venues and open mics, conversational EPK building, and 24,751 curated music submission outlets.',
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
    title: 'AI Craft & Literacy',
    category: 'AI Education',
    platformsLabel: 'LetsVibeAI · SkillCo',
    summary:
      'Free hands-on curriculum and builder workshops taking everyday creators from an initial idea to a real shipped product using modern AI agents.',
  },
  {
    index: '04',
    title: 'Business & Go-To-Market',
    category: 'Business & GTM',
    platformsLabel: 'Enably',
    summary:
      'Instant website-to-GTM blueprints, ideal customer profiling, lean starter stacks, and approval-gated outbound playbooks for founders and sales teams.',
  },
  {
    index: '05',
    title: 'Personal Finance & Credit',
    category: 'Finance & Credit',
    platformsLabel: 'Credit Fixer · Sentinel',
    summary:
      'Consumer-first credit report stewardship alongside cited-source AI market research designed for calm, independent financial decisions.',
  },
  {
    index: '06',
    title: 'Law & Civic Access',
    category: 'Law & Civic',
    platformsLabel: 'GovServe · Civic Pie · Lex',
    summary:
      'Unified government agency lookup, nonpartisan hyperlocal district tracking, and pro se legal organization built directly on public clarity.',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'People-First Super Intelligence',
    body: 'Frontier AI should not stay locked behind enterprise budgets or insider institutions. Every Monarch platform translates complex systems—music booking, medicine, go-to-market, credit, municipal bureaucracy, and law—into clear tools built for everyday people and builders.',
  },
  {
    index: '02',
    title: 'Personal Sovereignty & Agency',
    body: 'Our mantra—“Be the King of Your Super Intelligence”—means technology amplifies your judgment rather than replacing it. You keep control over your decisions, backed by cited research, public records, and approval-first workflows.',
  },
  {
    index: '03',
    title: 'Vertical Depth Over Generic Noise',
    body: 'Instead of one vague wrapper, Monarch Super Intelligent Holdings builds focused vertical applications engineered around real-world domains: independent artist tooling, custom ArtWear, 50-state clinics, AI training, business GTM, fitness, credit, market research, civic records, and pro se legal prep.',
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
      'Monarch Super Intelligent Holdings is a holding company owned and operated by Diamitani Industries, Inc., led by President and Founder Patrick Diamitani. We own and operate a portfolio of 15 vertical AI applications and directories spanning independent artists, wearable art, healthcare, AI training, business go-to-market, fitness, credit, market research, government, civic life and law.',
  },
  {
    question: 'How do I access each Monarch platform?',
    answer:
      'Each vertical platform runs as its own dedicated web application. Click any platform in our platforms slider, the Platforms directory, or the Compare matrix to read our complete writeup and follow the direct external link straight to the live site.',
  },
  {
    question: 'Are directories like Healthie, Civic Pie, and creator tools accessible without steep subscriptions?',
    answer:
      'Yes. Healthie is a free 50-state + DC clinic directory, Civic Pie is a free nonpartisan civic lookup with no account required, LetsVibeAI offers its 10-module core curriculum free, ArtSox and Enably provide free no-sign-up previews, and Artispreneur platforms like ArtistEPKs and Stage Path offer transparent one-time pricing options.',
  },
  {
    question: 'Does Sentinel provide investment advice or does Lex replace an attorney?',
    answer:
      'No. Sentinel Trading is an educational AI market research tool built around cited sources—it does not offer personalized investment advice. Likewise, Lex is a pro se legal information and case organization agent designed to help self-represented individuals stay prepared, not formal legal representation by a licensed attorney.',
  },
  {
    question: 'How can partners, press, or organizations connect with Diamitani Industries, Inc.?',
    answer:
      'Book time directly via calendly.com/diamitani or send an email to patrick.diamitani@gmail.com regarding partnerships, media coverage, community health or civic rollouts, artist ecosystem partnerships, Enably business GTM inquiries, or LetsVibeAI team workshops.',
  },
];

export function getProductById(id: string): MonarchProduct | undefined {
  const normalized = id === 'legalus' ? 'lex' : id;
  return MONARCH_PRODUCTS.find((product) => product.id === normalized);
}
