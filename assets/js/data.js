/** @typedef {{title:string, category:string, year:string, description:string, tags:string[], video:string, poster:string}} Project */
/** @typedef {{name:string, id:string, idType:'place'|'universe', universeId?:string, creator:string, role:string, url:string, description:string, fallback:string, cachedImage?:string}} RobloxGame */
/** @typedef {{name:string, groupId:string, role:string, description:string, url:string, fallback:string, cachedImage?:string, cacheName?:string}} RobloxGroup */
/** @typedef {{name:string, description:string, url:string, cachedImage:string}} FreelanceProject */
/** @typedef {{name:string, description:string, url:string, favicon:string}} PublicWork */
/** @typedef {{name:string, role:string, description:string, inviteCode:string, url:string, fallback:string, cachedImage?:string, cacheName?:string, guildId?:string, iconHash?:string}} DiscordServer */
/** @typedef {{label:string, start:number}} Chapter */
/** @typedef {{id:string, title:string, video:string, poster:string, duration:string, chapters:Chapter[]}} Demo */
/** @typedef {{name:string, studio:string, studioUrl:string, role:string, genre:string, status:string, url:string, summary:string, image:string, icon:string, fallback:string, demo:Demo, highlights:{title:string, description:string, start:number}[]}} FeaturedGame */

/** @typedef {{name:string, role:string, description:string, tags:string[], url:string, linkLabel:string, logo:string, logoTone:'dark'|'light', lead?:boolean}} Venture */

/** @type {Venture[]} */
export const ventures = [
  {
    name: "DATAL Projects",
    role: "Chief Technology Officer",
    description: "A software and digital development company based in the Philippines. DATAL Projects designs and builds websites, custom software, APIs, backend systems, and games for businesses and teams, with scope agreed in writing, milestone delivery, and documented handover.",
    tags: ["Web development", "Custom software", "Backend & APIs", "Game development"],
    url: "https://datalprojects.com/",
    linkLabel: "Visit datalprojects.com",
    logo: "assets/cached-media/datal-projects.webp",
    logoTone: "dark",
    lead: true,
  },
  {
    name: "Cynex Services",
    role: "Founder, Discord server",
    description: "My Discord server for Roblox development: project inquiries, development updates, and direct technical discussion.",
    tags: ["Discord", "Roblox", "Community"],
    url: "https://discord.gg/Pnjjkc6FHY",
    linkLabel: "Join the server",
    logo: "images/cynex-services.webp",
    logoTone: "light",
  },
  {
    name: "Tenasa Games",
    role: "Founder",
    description: "A Roblox development group for original projects and collaborative production work.",
    tags: ["Roblox", "Original games"],
    url: "https://www.roblox.com/communities/34265738/Tenasa-Games",
    linkLabel: "View community",
    logo: "assets/cached-media/group-tenasa.webp",
    logoTone: "light",
  },
];

/** @type {FeaturedGame} */
export const featured = {
  name: "Burgeran!",
  studio: "Cly Games",
  studioUrl: "https://www.roblox.com/communities/578746552/Cly-Games#!/about",
  role: "Lead developer & programmer",
  genre: "Restaurant simulation",
  status: "Live on Roblox",
  url: "https://www.roblox.com/games/78409188692335/Burgeran",
  summary: "A Filipino burger-stall restaurant sim where players run a street-side stand, take orders from NPC customers, and serve them as fast as they can. I led development and wrote the game's programming, from the core service loop through to live, versioned updates.",
  image: "assets/cached-media/burgeran.webp",
  icon: "assets/cached-media/burgeran-icon.webp",
  fallback: "assets/fallbacks/burgeran.svg",
  demo: {
    id: "burgeran",
    title: "Burgeran! systems demo",
    video: "videos/burgeran-demo.mp4",
    poster: "assets/posters/burgeran-demo.webp",
    duration: "1:36",
    // Start times (seconds) match the chapter cards in the recording.
    chapters: [
      { label: "Intro", start: 0 },
      { label: "Cooking", start: 6 },
      { label: "Orders", start: 17 },
      { label: "Customer NPCs", start: 25 },
      { label: "Progression", start: 36 },
      { label: "Inventory", start: 45 },
      { label: "Economy", start: 53.5 },
      { label: "Interface", start: 61.5 },
      { label: "Live events", start: 69.5 },
      { label: "Backend", start: 78.5 },
    ],
  },
  highlights: [
    { title: "Cooking architecture", start: 6, description: "A six-slot stove with independent item timers, and flip timing judged on the server clock." },
    { title: "Order fulfilment", start: 17, description: "Server-validated interactions that carry each order from preparation to tray to completion." },
    { title: "Customer NPCs", start: 25, description: "Customers that arrive at the stall, place orders, and drive the core service loop." },
    { title: "Upgrades & progression", start: 36, description: "Configurable upgrades and dynamic world state, such as seating that unlocks with stall level." },
    { title: "Inventory & stock", start: 45, description: "Data-driven world visualisation: shelves show stock as physical items, capped by shelf capacity." },
    { title: "Economy & leaderboards", start: 53.5, description: "Persistent progression with global boards for cash, donations, and orders served." },
    { title: "Interface engineering", start: 61.5, description: "State-driven interfaces, including code redemption and in-game menus." },
    { title: "Live events & admin tools", start: 69.5, description: "Configurable server events such as Cash Rush (double order cash) and Lucky Hour (rarer customers)." },
    { title: "Backend architecture", start: 78.5, description: "Modular Luau services with persistent, session-locked player profiles built on ProfileStore." },
  ],
};

/** @type {Project[]} */
export const projects = [
  {
    title: "Rock Stacking",
    category: "Gameplay architecture",
    year: "2024",
    description: "A competitive throw-and-rebuild loop with team state, hit validation, round flow, and responsive feedback tuned around accuracy and coordination.",
    tags: ["Luau", "Round state", "Team gameplay"],
    video: "videos/rockstacking.mp4",
    poster: "assets/thumbs/rockstacking.webp",
  },
  {
    title: "Map Voting",
    category: "Interface systems",
    year: "2024",
    description: "A complete voting flow that connects presentation, server-owned vote state, map selection, and clean handoff into the game loop.",
    tags: ["UI state", "Remote events", "Game loop"],
    video: "videos/map-voting-system.mp4",
    poster: "assets/thumbs/map-voting-system.webp",
  },
  {
    title: "Global Donation Board",
    category: "Persistent economy",
    year: "2024",
    description: "Cross-server donation data with shared ranking, consistency safeguards, and a presentation layer that remains responsive while values update.",
    tags: ["DataStore", "Cross-server", "Economy"],
    video: "videos/global-donation-board.mp4",
    poster: "assets/thumbs/global-donation-board.webp",
  },
  {
    title: "Enemy Nextbot",
    category: "NPC behaviour",
    year: "2024",
    description: "Configurable pursuit behaviour using PathfindingService, obstacle-aware route refreshes, and separation between navigation, targeting, and damage logic.",
    tags: ["Pathfinding", "NPC AI", "Configuration"],
    video: "videos/pathfinding.mp4",
    poster: "assets/thumbs/pathfinding.webp",
  },
  {
    title: "Interactive Main Menu",
    category: "Interface systems",
    year: "2024",
    description: "A modular menu with controlled camera states, animated transitions, and a layout designed to adapt across different game themes and screen sizes.",
    tags: ["UI/UX", "Camera", "Transitions"],
    video: "videos/interactive-main-menu.mp4",
    poster: "assets/thumbs/interactive-main-menu.webp",
  },
  {
    title: "Tycoon Framework",
    category: "Reusable framework",
    year: "2024",
    description: "A data-backed purchase framework with unlock dependencies, visual affordances, persistence, and a structure that scales beyond a single map.",
    tags: ["Framework", "Persistence", "Purchases"],
    video: "videos/tycoon-creation.mp4",
    poster: "assets/thumbs/tycoon-creation.webp",
  },
];

/** @type {RobloxGame[]} */
export const games = [
  {
    name: "Grow and Ride a Pet",
    id: "77833159614484",
    idType: "place",
    universeId: "10773114263",
    creator: "Just Bored Productions",
    role: "Developer",
    url: "https://www.roblox.com/games/77833159614484/Grow-and-Ride-a-Pet",
    description: "Grab eggs from the wild, hatch pets, and grow them into mounts you can ride and fly across ten zones.",
    cachedImage: "assets/work/grow-and-ride-a-pet.webp",
    fallback: "assets/fallbacks/grow-your-pet.svg",
  },
  {
    name: "Tumbang Preso",
    id: "99070037871335",
    idType: "place",
    universeId: "10769134171",
    creator: "Disenyo",
    role: "Developer",
    url: "https://www.roblox.com/games/99070037871335/Tumbang-Preso",
    description: "The Filipino street game of slippers and a tin can, in beta on Roblox.",
    cachedImage: "assets/work/tumbang-preso.webp",
    fallback: "assets/fallbacks/burgeran.svg",
  },
  {
    name: "Burgeran!",
    id: "78409188692335",
    idType: "place",
    universeId: "10765172167",
    creator: "Cly Games",
    role: "Lead developer & programmer",
    url: "https://www.roblox.com/games/78409188692335/Burgeran",
    description: "Run a Filipino burger stall, take orders from NPC customers, and serve them fast enough to climb the leaderboards.",
    cachedImage: "assets/cached-media/burgeran.webp",
    fallback: "assets/fallbacks/burgeran.svg",
  },
  {
    name: "Grow Your Pet",
    id: "110811521450324",
    idType: "place",
    creator: "Skydda Concord Studio",
    role: "Programmer",
    url: "https://www.roblox.com/games/110811521450324/GROW-YOUR-PET",
    description: "Raise a pet through a progression-focused Roblox experience, expand its growth, and continue building toward larger milestones over time.",
    cachedImage: "assets/cached-media/grow-your-pet.webp",
    fallback: "assets/fallbacks/grow-your-pet.svg",
  },
  {
    name: "[CARRY] Soft Pink Tower",
    id: "95624995252294",
    idType: "place",
    universeId: "9333955742",
    creator: "Lazy Tower Studio",
    role: "Programmer",
    url: "https://www.roblox.com/games/95624995252294/Soft-Pink-Tower",
    description: "Climb a soft pink obstacle tower built around timing, movement, and repeat runs through progressively demanding stages.",
    cachedImage: "assets/cached-media/soft-pink-tower.webp",
    fallback: "assets/fallbacks/soft-pink-tower.svg",
  },
  {
    name: "Soft Pink Wallhop Tower",
    id: "101848404389998",
    idType: "place",
    universeId: "9397456825",
    creator: "Lazy Tower Studio",
    role: "Programmer",
    url: "https://www.roblox.com/games/101848404389998/Soft-Pink-Wallhop-Tower",
    description: "Climb a soft pink tower built around wallhop movement, precision platforming, and increasingly demanding obstacle sections.",
    cachedImage: "assets/cached-media/soft-pink-wallhop.webp",
    fallback: "assets/fallbacks/soft-pink-wallhop.svg",
  },
];

/** @type {FreelanceProject[]} */
export const freelanceProjects = [
  {
    name: "DevWorks",
    description: "Roblox community",
    url: "https://www.roblox.com/communities/281384301/D-evWorks#!/about",
    cachedImage: "assets/cached-media/freelance-devworks.webp",
  },
  {
    name: "Cly Games",
    description: "Roblox community",
    url: "https://www.roblox.com/communities/578746552/Cly-Games#!/about",
    cachedImage: "assets/cached-media/freelance-cly-games.webp",
  },
  {
    name: "Lazy Tower Studio",
    description: "Roblox community",
    url: "https://www.roblox.com/communities/493535382/Lazy-Tower-Studio#!/about",
    cachedImage: "assets/cached-media/freelance-lazy-tower-studio.webp",
  },
  {
    name: "EuphoriaStudios",
    description: "Roblox community",
    url: "https://www.roblox.com/communities/4931806/EuphoriaStudios#!/about",
    cachedImage: "assets/cached-media/freelance-euphoria-studios.webp",
  },
];

/** @type {PublicWork[]} */
export const publicWork = [
  {
    name: "Event Punks",
    description: "Public project website",
    url: "https://www.event-punks.com/",
    favicon: "assets/cached-media/event-punks-favicon.webp",
  },
  {
    name: "byten21",
    description: "Public studio website",
    url: "https://www.byten21.com/",
    favicon: "assets/cached-media/byten21-favicon.png",
  },
];

/** @type {{title:string, description:string}[]} */
export const process = [
  { title: "Scope", description: "Define the player flow, technical ownership, saved data, edge cases, success criteria, and exact production requirements." },
  { title: "Build", description: "Create a working end-to-end version early, then organize the feature into clear client, server, UI, and data responsibilities." },
  { title: "Test", description: "Check validation, exploits, respawns, disconnects, persistence failures, mobile layouts, performance, and interaction edge cases." },
  { title: "Deliver", description: "Clean the code, document configuration and extension points, verify the final build, and hand over a maintainable system." },
];

/** @type {RobloxGroup[]} */
export const robloxGroups = [
  { name: "SOL Co.", groupId: "153339776", role: "Main developer", description: "Creative Roblox community with development and systems contributions.", url: "https://www.roblox.com/communities/153339776/SOL-Co", cachedImage: "assets/cached-media/group-sol.webp", fallback: "assets/fallbacks/group-sol.svg", cacheName: "group-sol.webp" },
  { name: "Just Bored Productions", groupId: "34860998", role: "Developer", description: "The Roblox studio behind Grow and Ride a Pet.", url: "https://www.roblox.com/communities/34860998", fallback: "assets/fallbacks/group-skydda.svg" },
  { name: "Skydda Concord Studio", groupId: "81081641", role: "Developer", description: "Independent Roblox studio behind collaborative experience development.", url: "https://www.roblox.com/communities/81081641/Skydda-Concord-Studio", cachedImage: "assets/cached-media/group-skydda.webp", fallback: "assets/fallbacks/group-skydda.svg", cacheName: "group-skydda.webp" },
  { name: "Corebound Games", groupId: "312003009", role: "Admin", description: "Roblox game studio focused on building and organizing new projects.", url: "https://www.roblox.com/communities/312003009/Corebound-Games", cachedImage: "assets/cached-media/group-corebound.webp", fallback: "assets/fallbacks/group-corebound.svg", cacheName: "group-corebound.webp" },
];

/** @type {DiscordServer[]} */
export const discordServers = [
  { name: "Disenyo", role: "Developer", description: "The studio behind Tumbang Preso.", inviteCode: "U2WGwysbN", url: "https://discord.gg/U2WGwysbN", fallback: "assets/fallbacks/discord-summit.svg", cachedImage: "assets/cached-media/discord-disenyo.webp", cacheName: "discord-disenyo.webp" },
  { name: "Summit Developers", role: "Pioneer", description: "A Discord community of Roblox developers for collaboration, feedback, and technical discussion.", inviteCode: "UXsEATcmaa", url: "https://discord.gg/UXsEATcmaa", guildId: "1442736803843932223", iconHash: "51d3509cc16f090db3234db14dd33cf8", fallback: "assets/fallbacks/discord-summit.svg", cachedImage: "assets/cached-media/discord-summit.webp", cacheName: "discord-summit.webp" },
];

export const reviews = [
  { name: "eventpunks", location: "Austria", repeatClient: true, rating: 5, age: "1 year ago", price: "$600-$800", duration: "2 months", platform: "Fiverr", platformUrl: "https://www.fiverr.com/nathmad54", quote: "Everything as usual really great." },
  { name: "misterclubs", location: "United States", repeatClient: false, rating: 5, age: "1 year ago", price: "$50-$100", duration: "3 months", platform: "Fiverr", platformUrl: "https://www.fiverr.com/nathmad54", quote: "Awesome results, turned out great!" },
  { name: "eventpunks", location: "Austria", repeatClient: true, rating: 5, age: "1 year ago", price: "$200-$400", duration: "2 weeks", platform: "Fiverr", platformUrl: "https://www.fiverr.com/nathmad54", quote: "Everything fine." },
  { name: "lotteryshot", location: "United States", repeatClient: false, rating: 5, age: "1 year ago", price: "$100-$200", duration: "10 days", platform: "Fiverr", platformUrl: "https://www.fiverr.com/nathmad54", quote: "Went beyond and helped with extra work, excellent and fair." },
  { name: "hafizrenal", location: "Indonesia", repeatClient: false, rating: 5, age: "1 year ago", price: "Up to $50", duration: "1 day", platform: "Fiverr", platformUrl: "https://www.fiverr.com/nathmad54", quote: "Great working with Nath. They were professional, responsive, and delivered outstanding results. Highly recommend!" },
  { name: "skyebsu", location: "United Kingdom", repeatClient: true, featured: true, rating: 5, age: "2 years ago", price: "$50-$100", duration: "3 weeks", platform: "Fiverr", platformUrl: "https://www.fiverr.com/nathmad54", quote: "Pays keen attention to detail, extremely good at scripting, very quick to respond!" },
  { name: "eventpunks", location: "Austria", repeatClient: true, rating: 5, age: "2 years ago", price: "Up to $50", duration: "2 days", platform: "Fiverr", platformUrl: "https://www.fiverr.com/nathmad54", quote: "Everything fine and everything done as discussed and given to him as the order. I really appreciate his willingness to do quality work." },
  { name: "togodumnus", location: "United Kingdom", repeatClient: true, rating: 5, age: "2 years ago", price: "Up to $50", duration: "1 day", platform: "Fiverr", platformUrl: "https://www.fiverr.com/nathmad54", quote: "I am very pleased Nathaniel was able to solve a problem for me that I had for a while. I am very pleased with the service provided." },
  { name: "loaf_bread", location: "Philippines", repeatClient: false, rating: 5, age: "2 years ago", price: "Up to $50", duration: "6 days", platform: "Fiverr", platformUrl: "https://www.fiverr.com/nathmad54", quote: "Thank you so much, sir! It has been a pleasure working with you. He was able to fulfill all of my requests and even provided valuable ideas. Any minor issues were promptly resolved. I highly recommend his services." },
];

/** @typedef {{name:string, kind:string, client:string, role:string, year:string, stack:string[], summary:string, points:string[], image?:string, imageAlt?:string, links:{label:string, url:string}[], note?:string}} CaseStudy */

/** @type {CaseStudy[]} */
export const caseStudies = [
  {
    name: "Eco-Green Construction",
    kind: "Company website",
    client: "Eco-Green Construction & Renewable Energy, Philippines",
    role: "Design, development and launch, through DATAL Projects",
    year: "2026",
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare Workers", "SMTP"],
    summary: "The public website of a turnkey builder of solar-powered, passively cooled homes, led by a German master builder with more than 120 finished projects.",
    points: [
      "A quote form on the opening screen that emails the team and sends the client a branded confirmation.",
      "Custom domain on Cloudflare, with the company mailboxes kept on the existing host through MX, SPF and DKIM records.",
      "Security headers, sitemap, a custom 404 page and compressed photography for fast loads on mobile data.",
    ],
    image: "assets/work/eco-green.webp",
    imageAlt: "The Eco-Green homepage: a dark photo of a solar building with the headline and a free estimate form",
    links: [{ label: "Visit eco-green.asia", url: "https://eco-green.asia/" }],
  },
  {
    name: "Faber & Fortis Construction Co.",
    kind: "Homepage redesign",
    client: "Faber & Fortis Construction Co., Spokane, WA and North Idaho",
    role: "Design and development, through DATAL Projects",
    year: "2026",
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare Workers", "Schema.org"],
    summary: "A new homepage for a deck, outdoor living and remodeling contractor that turns job photos into the main sales tool.",
    points: [
      "Full-screen slideshow of finished jobs, a project gallery with a photo viewer, and a service-area map.",
      "Frequently asked questions with topic filters, and a fixed call, email and estimate bar on phones.",
      "GeneralContractor structured data and link previews so the business reads well in search and when shared.",
    ],
    image: "assets/work/faber-fortis.webp?v=2026-12-10j",
    imageAlt: "The Faber & Fortis homepage: a covered cedar pergola at dusk with the headline Builder for Spokane and North Idaho",
    links: [{ label: "View the live preview", url: "https://faber-fortis.datalprojects.workers.dev/" }],
  },
  {
    name: "FESCA Remote Reception",
    kind: "Real-time hotel system",
    client: "FESCA",
    role: "Architecture and full-stack development, through DATAL Projects",
    year: "2026",
    stack: ["Cloudflare Workers", "Durable Objects", "WebRTC", "WebSockets", "Installable web apps"],
    summary: "A tablet at an unstaffed front desk with two buttons, Japanese and international assistance. One press rings every free staff member for that language, and the first to answer takes a live video call.",
    points: [
      "Calls run browser to browser over encrypted WebRTC, with no phone lines, voice provider or app store.",
      "Unanswered calls forward to backup staff after 30 seconds, and every call is logged with its outcome.",
      "Version 2 adds several hotels, self check-in with a video ID check, door PINs for smart locks, express checkout, housekeeping and luggage lockers.",
    ],
    image: "assets/work/fesca.webp",
    imageAlt: "Illustration of the FESCA reception tablet with Japanese and International Assistance buttons, ringing a staff phone with an incoming video call",
    links: [],
    note: "Private client system, shown as an illustration. A walkthrough is available on request.",
  },
  {
    name: "DPLocker",
    kind: "Desktop security software",
    client: "DATAL Projects product, open source",
    role: "Sole developer",
    year: "2026",
    stack: ["Go", "AES-256-GCM", "scrypt", "TOTP", "NSIS installer"],
    summary: "Turns a USB stick into a private file locker. Documents stay encrypted on the drive and open only with a password and a six-digit authenticator code.",
    points: [
      "File contents and names are encrypted, so an imaged drive shows only random data.",
      "Strips author, company and edit history from Office and PDF files before they leave the drive.",
      "Refuses to run from an internal disk, verifies updates against release checksums and wipes its cache on exit.",
    ],
    image: "assets/work/dplocker.webp",
    imageAlt: "The DPLocker window: a dark file browser listing encrypted documents on a USB drive",
    links: [{ label: "Source and downloads on GitHub", url: "https://github.com/nathmadgam/DPLocker" }],
  },
  {
    name: "BetterGov LGU portals",
    kind: "Civic technology, volunteer",
    client: "BetterGov.ph community",
    role: "Maintainer of nine municipal and city portals",
    year: "2026",
    stack: ["TypeScript", "Vite", "Markdown content", "GitHub Pages"],
    summary: "Community-run transparency portals that put officials, offices, services and public information for a town in one place, listed in the BetterLGU directory.",
    points: [
      "Content lives in Markdown and YAML so residents can correct a page without touching code.",
      "Every fact about officials, offices and fees is tied to a public source, and corrections come in through GitHub issues.",
    ],
    image: "assets/work/bettergov.webp",
    imageAlt: "The Better Paombong portal: a blue header with the town name and a list of services",
    links: [
      { label: "BetterLGU directory", url: "https://lgu.bettergov.ph/" },
      { label: "Better Paombong", url: "https://nathmadgam.github.io/betterpaombong/" },
    ],
    note: "These portals are community-run and are not official government websites.",
  },
  {
    name: "Burgeran!",
    kind: "Roblox game",
    client: "Cly Games",
    role: "Lead developer and programmer",
    year: "2026",
    stack: ["Luau", "ProfileStore", "Roblox DataStores"],
    summary: "A Filipino burger-stall restaurant game: run a street-side stand, take orders from NPC customers and serve them fast enough to climb the leaderboards.",
    points: [
      "A six-slot stove with independent timers, and orders validated on the server from preparation to tray.",
      "Session-locked player profiles, global leaderboards for cash, donations and orders served.",
      "Configurable live events such as Cash Rush and Lucky Hour, run from admin tools.",
    ],
    image: "assets/cached-media/burgeran.webp",
    imageAlt: "Burgeran! key art: a Filipino burger stall on Roblox",
    video: "videos/burgeran-demo.mp4",
    links: [{ label: "Play on Roblox", url: "https://www.roblox.com/games/78409188692335/Burgeran" }],
  },
  {
    name: "Grow and Ride a Pet",
    kind: "Roblox game",
    client: "Just Bored Productions",
    role: "Developer",
    year: "2026",
    stack: ["Luau", "Roblox Studio"],
    summary: "A pet simulator where players grab eggs from the wild, outrun their guardians, then hatch, feed and grow their pets into mounts they can ride across ten zones or fly through the skies.",
    points: [
      "Egg runs with chasing guardians and rising walls, a pet collection that grows on the player's plot and keeps earning while they are away.",
      "A trading lobby and market for pets and Gems, wild events with rare mutations, and built in Auto Rejoin and Auto Train.",
      "Launched in October 2026, with more than 80,000 visits.",
    ],
    image: "assets/work/grow-and-ride-a-pet.webp",
    imageAlt: "Grow and Ride a Pet key art: a Roblox player riding a white and gold winged pet above floating islands",
    links: [{ label: "Play on Roblox", url: "https://www.roblox.com/games/77833159614484/Grow-and-Ride-a-Pet" }],
  },
  {
    name: "Tumbang Preso",
    kind: "Roblox game, beta",
    client: "Disenyo",
    role: "Developer",
    year: "2026",
    stack: ["Luau", "Roblox Studio"],
    summary: "The classic Filipino street game on Roblox: throw your slipper, knock down the can, and race back behind the line before the taya tags you.",
    points: [
      "One player guards the can as the taya; anyone tagged on the field while the can stands becomes the next taya.",
      "Live in beta since October 2026, with more than 10,000 visits.",
    ],
    image: "assets/work/tumbang-preso.webp",
    imageAlt: "Tumbang Preso key art: Roblox characters throwing slippers at a tin can on a street",
    links: [
      { label: "Play on Roblox", url: "https://www.roblox.com/games/99070037871335/Tumbang-Preso" },
      { label: "Disenyo on Discord", url: "https://discord.gg/U2WGwysbN" },
    ],
  },
  {
    name: "Nature UI",
    kind: "Roblox UI framework",
    client: "Open source",
    role: "Author",
    year: "2026",
    stack: ["Luau", "Roblox Studio"],
    summary: "A UI framework for Roblox tools and game menus with automatic layouts, modular components, live theming and animation behind a short, readable API.",
    points: [
      "Components lay themselves out, so a full settings window takes a few lines instead of hand-placed frames.",
      "Themes switch at runtime without rebuilding the interface.",
    ],
    image: "assets/work/nature-ui.webp",
    imageAlt: "Illustration of a Nature UI settings window with tabs, toggles, sliders and theme colours over a Roblox scene",
    links: [{ label: "Source on GitHub", url: "https://github.com/nathmadgam/nature-ui" }],
  },
];

/** @type {{year:string, name:string, kind:string, role:string, url?:string}[]} */
export const projectIndex = [
  { year: "2026", name: "Eco-Green Construction", kind: "Company website", role: "Design and development", url: "https://eco-green.asia/" },
  { year: "2026", name: "FESCA Remote Reception", kind: "Real-time hotel system", role: "Full-stack development" },
  { year: "2026", name: "Faber & Fortis Construction Co.", kind: "Homepage redesign", role: "Design and development", url: "https://faber-fortis.datalprojects.workers.dev/" },
  { year: "2026", name: "BetterGov LGU portals", kind: "Civic technology", role: "Maintainer", url: "https://lgu.bettergov.ph/" },
  { year: "2026", name: "DPLocker", kind: "Desktop software", role: "Sole developer", url: "https://github.com/nathmadgam/DPLocker" },
  { year: "2026", name: "Nature UI", kind: "Roblox UI framework", role: "Author", url: "https://github.com/nathmadgam/nature-ui" },
  { year: "2026", name: "Burgeran!", kind: "Roblox game, Cly Games", role: "Lead developer", url: "https://www.roblox.com/games/78409188692335/Burgeran" },
  { year: "2026", name: "Grow and Ride a Pet", kind: "Roblox game, Just Bored Productions", role: "Developer", url: "https://www.roblox.com/games/77833159614484/Grow-and-Ride-a-Pet" },
  { year: "2026", name: "Tumbang Preso", kind: "Roblox game, Disenyo", role: "Developer", url: "https://www.roblox.com/games/99070037871335/Tumbang-Preso" },
  { year: "2024", name: "Roblox system demos", kind: "Game systems", role: "Programmer", url: "#work" },
];
