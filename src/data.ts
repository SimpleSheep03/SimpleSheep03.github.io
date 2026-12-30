// Everything on the site is driven from this file. Edit text here, not in the components.

export const profile = {
  name: "Sambhav Sinha",
  firstName: "Sambhav",
  role: "Backend Engineer",
  roles: ["Backend Engineer", "Java and Go", "Distributed systems", "Competitive programmer"],
  tagline:
    "I build backend systems that stay correct when partners time out, queues replay and traffic spikes. Close to a year at Meesho's logistics platform, in Java and Go.",
  location: "Bengaluru, India",
  email: "sambhavsinha38@gmail.com",
  status: "Open to SDE-1 and backend roles",
  resume: "/Sambhav_Sinha_Resume.pdf",
  links: {
    github: "https://github.com/SimpleSheep03",
    linkedin: "https://www.linkedin.com/in/sambhav-sinha-382301251/",
    codeforces: "https://codeforces.com/profile/simplesheep03",
    codechef: "https://www.codechef.com/users/simplesheep03",
    leetcode: "https://leetcode.com/u/SimpleSheep03",
  },
};

export const stats = [
  { value: "11", label: "microservices integrated end to end" },
  { value: "7,000+", label: "shipments in the first month of go-live" },
  { value: "1,196", label: "timed-out requests handled, zero duplicates" },
  { value: "2,000+", label: "routes covered by a new trip type" },
];

export const about = [
  "I am a 2026 B.Tech graduate from IIIT Allahabad and a backend engineer at Meesho, where I work on the logistics platform that assigns every order to a courier and tracks it to delivery.",
  "My work has been end to end: I owned the integration of a new courier partner across 11 microservices, from design docs and partner API negotiation through code in Java and Go, phased rollout, on-call and incident handling. The part I enjoy most is correctness under failure: idempotency, retries, ordering and compensating actions.",
  "Outside work I compete on Codeforces, CodeChef and LeetCode, taught data structures to 50+ students as a teaching assistant, and keep two side projects live for the competitive programming community.",
];

export type Experience = {
  company: string;
  role: string;
  team?: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: "Meesho",
    role: "Software Development Engineer 1",
    team: "Logistics, 3P Integrations",
    period: "Jul 2026 – Present",
    location: "Bengaluru",
    summary: "Owned the Shiprocket courier integration end to end across 11 microservices, and designed the auto-cancellation flow and two Go services around it.",
    bullets: [
      "Integrated Shiprocket, a third-party logistics partner, end to end across 11 microservices covering shipment creation, cancellation, live tracking and labels; authored 5 design docs and scaled it to 7,000+ shipments in its first month.",
      "Engineered an automatic cancellation flow that safely cleans up timed-out partner shipments instead of risking duplicates by retrying; handled 1,196 requests in a 24-hour partner slowdown with zero duplicates.",
      "Developed a Go service that automatically renews partner login tokens and shares them across 30 service pods through a lock-free Redis-backed cache, keeping 7,000+ daily API calls authenticated.",
      "Built a Go cron service that pre-fetches carrier tracking numbers (AWBs) from logistics partners for every forward and return shipment, replacing a retiring service; rolled out behind a feature flag for instant rollback.",
    ],
    tags: ["Java 17", "Spring Boot", "Go", "Kafka", "Redis", "ScyllaDB", "Kubernetes"],
  },
  {
    company: "Meesho",
    role: "Software Development Engineer Intern",
    team: "Logistics, Mid Mile",
    period: "Jan 2026 – Jun 2026",
    location: "Bengaluru",
    summary: "A new truck-trip type across 2,000+ routes, 141 lost shipment records recovered, a P0 security fix, and 10+ production tasks across 5 services.",
    bullets: [
      "Introduced a new truck-trip type for parcels moving from pickup hubs to sorting centres across 2,000+ routes, including validation rules, transport-company matching and admin-panel support across 3 services.",
      "Delivered 10+ production tasks across 5 logistics services: recovered 141 lost shipment records, fixed a high-priority security flaw, cut repeated service calls, and redesigned 7 event handlers with the Strategy pattern.",
    ],
    tags: ["Go", "MongoDB", "Java", "ScyllaDB", "React", "TypeScript"],
  },
  {
    company: "UnifyApps",
    role: "Product Engineering Intern",
    team: "Data Pipeline team",
    period: "May 2025 – Jul 2025",
    location: "Gurgaon",
    summary: "ETL pipelines with 5+ connectors, 20+ workflow actions and 5+ event triggers, tested with 50+ unit tests.",
    bullets: [
      "Developed ETL pipelines with 5+ connectors for SaaS apps and databases, with pagination and JSON conversion.",
      "Automated workflows with 20+ connector actions and 5+ event triggers; fixed 5+ critical bugs using logs and stack traces, and tested 10+ pipelines with 50+ unit tests.",
    ],
    tags: ["ETL", "REST APIs", "JSON", "Unit testing"],
  },
  {
    company: "CodePlus, IIIT Allahabad",
    role: "Teaching Assistant",
    period: "Jan 2025 – Dec 2025",
    location: "Prayagraj",
    summary: "Taught DSA and competitive programming to 50+ students and helped organise 2 practice contests.",
    bullets: ["Taught DSA and competitive programming to 50+ students and helped organise 2 practice contests."],
    tags: ["DSA", "C++", "Mentoring"],
  },
];

export type Project = {
  name: string;
  subtitle: string;
  description: string;
  bullets: string[];
  tags: string[];
  live?: string;
  code?: string;
  kind: "featured" | "work" | "other";
  metric?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    name: "CodeSync",
    subtitle: "Codeforces custom contest creator",
    description:
      "Creates Codeforces contests from problems a team has not solved yet, filtered by difficulty and tags, so practice sessions start in seconds instead of after an hour of searching.",
    bullets: [
      "Integrates the Codeforces REST API to fetch the problem set and every member's solve history, and verifies handle ownership by having users submit a deliberate compilation error on a chosen problem.",
      "Team contests for up to 3 members, Google login, notifications and 4 Plotly.js performance charts.",
    ],
    tags: ["Next.js", "Node.js", "MongoDB", "NextAuth", "Codeforces API", "Plotly.js"],
    live: "https://code-sync-sandy.vercel.app/",
    code: "https://github.com/SimpleSheep03/codeSync",
    kind: "featured",
    metric: "90+ users · 470+ contests · rated 4.59/5",
    image: "/projects/codesync.jpg",
  },
  {
    name: "Eureka",
    subtitle: "Community for competitive programming solutions",
    description:
      "A forum to share, vote on and discuss contest solutions from Codeforces, CodeChef and LeetCode, built for the people who want to learn from how others solved the same problem.",
    bullets: [
      "6 MongoDB models with 7 indexes, including compound indexes on votes and dates, for fast paginated feeds.",
      "Solutions compressed with lz-string to cut storage; shareable links with WhatsApp sharing.",
    ],
    tags: ["Next.js", "MongoDB", "Mongoose", "lz-string", "Vercel"],
    live: "https://eureka-omega.vercel.app/",
    code: "https://github.com/SimpleSheep03/Eureka",
    kind: "featured",
    image: "/projects/eureka.jpg",
  },
  {
    name: "Shiprocket courier integration",
    subtitle: "Meesho · Java, Go, Kafka",
    description:
      "A new third-party courier brought onto the logistics platform end to end: creation, cancellation, live tracking and labels across 11 microservices. Go carrier service owns the partner contract; the Java shipment service owns the order lifecycle and maps 14 partner statuses onto ours via ZooKeeper config.",
    bullets: [],
    tags: ["Java 17", "Spring Boot", "Go", "Gin", "Kafka", "ScyllaDB", "ZooKeeper"],
    kind: "work",
    metric: "7,000+ shipments in month one",
  },
  {
    name: "Auto-cancellation for timed-out partner calls",
    subtitle: "Meesho · event-driven compensation",
    description:
      "When a partner create call times out we cannot know whether the shipment exists. Instead of retrying, the service publishes a delayed event to a scheduler, moves the order to another courier immediately, and cancels by order reference after a minimum delay. Idempotent cancel, capped attempt counter, every outcome a metric.",
    bullets: [],
    tags: ["Kafka", "Event Scheduler", "Idempotency", "Spring Boot"],
    kind: "work",
    metric: "1,196 timeouts in 24 hours, 0 duplicates",
  },
  {
    name: "Token rotation and waybill pre-fetch",
    subtitle: "Meesho · Go cron deployable",
    description:
      "A single-replica Go cron that renews partner login tokens into Redis and serves 30 API pods through a lock-free atomic-pointer cache with a rate-limited force-refresh endpoint, plus a cron that pre-fetches carrier tracking numbers into Redis pools behind a per-carrier feature flag.",
    bullets: [],
    tags: ["Go", "Redis", "robfig/cron", "Kubernetes", "Prometheus"],
    kind: "work",
    metric: "52,771 calls, 15 transient 401s in one week",
  },
  {
    name: "AI Invoice Auditor",
    subtitle: "Capstone · agentic pipeline",
    description:
      "A LangGraph multi-agent pipeline that ingests PDF, DOCX and scanned invoices with an OCR fallback, translates non-English text, validates totals against a mock ERP, and exposes a RAG query layer with a human review dashboard. Six services on Docker Compose with a durable audit trail.",
    bullets: [],
    tags: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "Qdrant", "Redis", "Docker"],
    kind: "other",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Go", "C++", "C", "JavaScript", "TypeScript", "SQL", "Python"] },
  { group: "Backend", items: ["Spring Boot", "Gin", "REST APIs", "Microservices", "Event-driven architecture", "Distributed systems", "System design"] },
  { group: "Data and messaging", items: ["ScyllaDB", "MongoDB", "Redis", "MySQL", "PostgreSQL", "Kafka", "ZooKeeper"] },
  { group: "Infra and tooling", items: ["Docker", "Kubernetes", "Helm", "ArgoCD", "GCP", "CI/CD", "Prometheus", "Grafana", "Git", "Maven"] },
  { group: "Web", items: ["React", "Next.js", "Node.js", "Tailwind CSS"] },
  { group: "Testing", items: ["JUnit 5", "Mockito", "Go testing", "WireMock service tests"] },
];

export const achievements = [
  {
    platform: "Codeforces",
    title: "Expert",
    rating: "1762",
    detail: "Global rank 381 of 13,665 in Round 992 (Div. 2)",
    link: profile.links.codeforces,
  },
  {
    platform: "CodeChef",
    title: "5 Star",
    rating: "2061",
    detail: "Best global rank 54",
    link: profile.links.codechef,
  },
  {
    platform: "LeetCode",
    title: "Guardian",
    rating: "2162",
    detail: "Best global rank 679",
    link: profile.links.leetcode,
  },
];

export const education = [
  {
    school: "Indian Institute of Information Technology, Allahabad",
    degree: "B.Tech in Information Technology",
    period: "2022 – 2026",
    detail: "CGPA 8.36 · Coursework: DSA, OOP, Operating Systems, DBMS, Computer Networks",
  },
  {
    school: "DAV Public School, Godda",
    degree: "Senior Secondary (CBSE, Class XII)",
    period: "2020 – 2022",
    detail: "96.4%",
  },
];

export const nav = [
  { id: "intro", label: "Intro" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
