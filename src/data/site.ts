// All of the site's content lives in this file.
// Edit the text here; the components in src/components only handle layout and animation.

// Set by next.config.ts. Empty unless the site is served from a sub-path.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  name: "Arif Khan",
  shortName: "Arif Khan",
  role: "Flutter Developer",
  location: "Mumbai, India",
  intro:
    "Cross-platform mobile apps, from the first screen to the store listing, backed by Node.js and Firebase.",
  email: "Khanarifak07@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohd-arif-khan-3509b4206",
  github: "https://github.com/khanarifak07",
  resume: `${base}/Mohd-Arif-Khan-Resume.pdf`,
};

// Lines printed by the "flutter run" console in the hero.
export const consoleLines = [
  "3 apps in production",
  "Shipping on Android and iOS",
  "Flutter · Dart · Node.js · Firebase",
];

export const about = [
  "I'm a developer currently building SheerDrive Pro, a cross-platform vehicle auction app, at Sheerdrive. I work across the stack: Flutter and Dart on the client, Node.js, Firebase and REST APIs behind it, and Android and iOS releases from build to store listing.",
  "Before that I spent just over three years at Capgemini, starting in SharePoint Online support and moving into mobile development. I hold a BSc in Information Technology from the University of Mumbai, with a CGPA of 9.47/10.",
];

export const skills = [
  {
    title: "mobile",
    items: ["Flutter", "Dart", "Bloc", "Provider", "Riverpod"],
  },
  {
    title: "backend",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "FastAPI",
      "RESTful APIs",
      "JavaScript",
      "Python",
    ],
  },
  { title: "payments", items: ["Razorpay", "Cashfree"] },
  {
    title: "data_and_cloud",
    items: ["Firebase (Firestore)", "MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    title: "tools",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Apidog",
      "Microsoft Clarity",
      "Visual Studio Code",
      "Microsoft SharePoint",
    ],
  },
] as const;

export type Project = {
  name: string;
  slug: string;
  short: string; // two letters shown on the app icon
  role: string;
  status?: string;
  problem: string;
  solution: string;
  highlights: string[]; // short, keyword-rich points shown as a list
  tools: string[];
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    name: "SheerDrive Pro",
    slug: "sheerdrive",
    short: "SD",
    role: "Full-stack Developer",
    status: "In production",
    problem:
      "Vehicle dealers need one mobile app to join live auctions, place bids in real time and manage the vehicles they buy.",
    solution:
      "A cross-platform vehicle auction app for Android and iOS, built with Flutter and Dart on top of REST APIs and Firebase services.",
    highlights: [
      "Live bidding workflows with real-time auction updates.",
      "Secure authentication and user management for dealer accounts.",
      "Payment gateway integration: Razorpay first, later migrated to Cashfree.",
      "Algolia Search for vehicle search and Microsoft Clarity for user analytics.",
      "Android and iOS production releases, from store submission to version updates.",
    ],
    tools: ["Flutter", "Dart", "REST APIs", "Firebase", "Razorpay", "Cashfree", "Algolia Search", "Microsoft Clarity"],
    // TODO: this is a Play Store search link from the resume; replace with the direct app listing URL.
    link: {
      label: "Play Store",
      href: "https://play.google.com/store/search?q=sheerdrive%20pro&c=apps&hl=en_IN",
    },
  },
  {
    name: "Finmoto",
    slug: "finmoto",
    short: "Fm",
    role: "Full-stack Developer",
    status: "In production",
    problem:
      "Buying a second-hand bike means finding the right vehicle and arranging a loan, usually in two separate places.",
    solution:
      "A second-hand bike marketplace app built with Flutter and Firebase that puts listings and financing in the same flow.",
    highlights: [
      "Loan eligibility checks and financing workflows for buyers.",
      "Admin-driven demand listing system that matches inventory to what buyers are looking for.",
      "In production on the Google Play Store.",
    ],
    tools: ["Flutter", "Firebase"],
    link: {
      label: "Play Store",
      href: "https://play.google.com/store/apps/details?id=com.exceptions.fasheo&pcampaignid=web_share",
    },
  },
  {
    name: "Ghar Tak",
    slug: "ghar-tak",
    short: "GT",
    role: "Support Developer",
    status: "In production",
    problem:
      "A food delivery service needed a customer mobile app built from the ground up.",
    solution:
      "A food delivery app developed from scratch in Flutter with a Firebase backend.",
    highlights: [
      "Designed the database architecture for the app.",
      "Integrated the core business logic for the food delivery flow.",
      "Coordinated development within a team of four developers.",
      "In production on the Google Play Store.",
    ],
    tools: ["Flutter", "Firebase"],
    link: {
      label: "Play Store",
      href: "https://play.google.com/store/apps/details?id=com.theghartak.customer",
    },
  },
  {
    name: "Amazon Clone",
    slug: "amazon-clone",
    short: "AC",
    role: "Lead Developer",
    problem:
      "Build a complete e-commerce app end to end: mobile client, backend API, database and image handling.",
    solution:
      "A full-stack e-commerce application with a Flutter client and a Node.js backend.",
    highlights: [
      "Designed the REST APIs that power the app.",
      "MongoDB for data management.",
      "Product image uploads with Multer and Cloudinary.",
    ],
    tools: ["Flutter", "Node.js", "REST APIs", "MongoDB", "Multer", "Cloudinary"],
    // TODO: no link in the resume. Add the repo, e.g.
    // link: { label: "GitHub", href: "https://github.com/khanarifak07/REPO-NAME" },
  },
];

export const timeline = [
  {
    when: "Jul 2024 – Present",
    title: "Developer",
    place: "Sheerdrive Private Limited, Mumbai",
    points: [
      "Build and maintain SheerDrive Pro, a cross-platform vehicle auction app, in Flutter and Dart.",
      "Design and integrate the REST APIs that connect the app to its backend, along with authentication and user management.",
      "Own Android and iOS releases end to end: release management, store submissions and version updates.",
      "Integrated Razorpay payments, then migrated the app to the Cashfree payment gateway.",
      "Integrated Algolia Search, Microsoft Clarity and Firebase services for search, analytics and performance.",
    ],
  },
  {
    when: "Oct 2022 – Jun 2024",
    title: "Software Engineer",
    place: "Capgemini Technology Services India Limited, Mumbai",
    points: [
      "Built and maintained cross-platform mobile apps with Flutter, Node.js, Express.js, Firebase and MongoDB.",
      "Designed REST APIs, optimised database structures and implemented secure authentication.",
      "Worked directly with clients and cross-functional teams to gather requirements and resolve issues.",
    ],
  },
  {
    when: "Apr 2021 – Sep 2022",
    title: "Software Associate",
    place: "Capgemini Technology Services India Limited, Mumbai",
    points: [
      "Resolved incident, problem and service request tickets for SharePoint Online through Freshservice and Jira.",
      "Configured SharePoint Online sites, lists and libraries, and ran migrations with ShareGate.",
      "Earned Microsoft Azure Fundamentals (AZ-900) and Power Platform Fundamentals (PL-900).",
    ],
  },
  {
    when: "Graduated Oct 2020",
    title: "BSc in Information Technology",
    place: "University of Mumbai",
    points: ["CGPA 9.47 / 10"],
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
