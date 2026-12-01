import projectDescriptors from "./project-descriptors.json" with { type: "json" };

const documentView = "/portfolio";
const email = "mailto:aayushkumar345@gmail.com";
const github = "https://github.com/aayushtiwari845";
const linkedin = "https://www.linkedin.com/in/aayushktiwari/";
const project = slug => "/projects/" + slug;
const rolecall = project("rolecall");
const slots = new Map();

function slot(id, text, href) {
  slots.set(id, { text, href });
}

// Duplicating a group creates one new set of editable layers for each copy.
function group(ids, rows) {
  rows.forEach((row, index) => ids.forEach((id, column) => {
    const value = row[column];
    const key = index ? id + "~" + index : id;
    if (Array.isArray(value)) slot(key, ...value);
    else slot(key, value);
  }));
}

slot("brand", "Aayush Tiwari", "/");
group(["nav0"], [
  [["Experience", "/#internships"]], [["Projects", "/#projects"]],
  [["Résumé", "/resume"]], [["Contact", "/#reach-me"]],
]);
slot("nav-btn-t", "Email me", email);
slot("h-title", "Backend systems.\nApplied AI.");
slot("h-lead", "I’m Aayush Tiwari, a software engineer in Mumbai. I build the services and data pipelines behind search, recommendations and AI products.");
slot("h-btn1-t", "View experience", "/#internships");
slot("h-btn2-t", "Read my résumé", "/resume");
slot("g-disp-t", "portfolio.experience()");
slot("g-disp-s", "Three internships across software and data");

const projects = [
  ["Rolecall", "rolecall", "Shows graduates which skills match an opening and where it asks for more experience."],
  ["TracePilot", "tracepilot", "Links likely causes to the logs, metrics and traces from each incident."],
  ["CONCLAVE", "conclave", "Compares decisions from multiple language models against a deterministic baseline."],
  ["Fraud detection", "real-time-fraud-detection", "Tests how a compact set of features performs when fraudulent transactions are rare."],
  ["CivicLens", "civiclens", "Archives civic issues and makes the records explorable in a public dashboard."],
  ["Indian IPO Analytics", "indian-ipo-analytics", "Examines NSE and BSE listings and groups offerings by risk using public market data."],
];
group(["w0-n", "w0-s"], [
  [["Barclays", "/portfolio#barclays-technology-developer"], "Technology intern"],
  [["Makeflow", "/portfolio#makeflow-backend-developer"], "Backend intern"],
  [["Segmentriq", "/portfolio#segmentriq-data-analytics"], "Analytics intern"],
  [["Projects ↗", "/#projects"], "Six case studies"],
]);
slot("g-stat", "Internships · 2024–2026");
slot("l-label", "Tools I build with");
group(["logo0"], ["Python", "FastAPI", "PostgreSQL", "Next.js", "pgvector"].map(name => [name]));
slot("f-title", "Selected engineering\nprojects.");
slot("f-lead", "Open a case study for the problem, the implementation and what the evaluation showed.");
group(["fc-title", "fc-type", "fc-body"], projects.map(([title, slug, summary]) => [
  [title, project(slug)], projectDescriptors[slug], summary,
]));
slot("c-title", "Inside Rolecall.");
slot("c-body", "A job can mention the right tools and still ask for three years of experience. Rolecall reads both signals and shows applicants why each opening appeared.");
slot("c-link", "Read the Rolecall case study ↗", rolecall);
slot("c-file", "Rolecall");
group(["st-n", "st-l"], [
  ["6", "engineering case studies"], ["3", "internships"],
  ["28", "profiles in the Rolecall evaluation"], ["909", "profile–role pairs graded for relevance"],
]);
slot("p-title", "From a job board\nto a recommendation.");
group(["ps-t", "ps-b"], [
  ["Collect", "Read company boards, extract requirements and group duplicate listings. Keep the original posting with the record."],
  ["Retrieve", "Search by exact terms and by meaning. Merge the two result lists and apply the applicant’s filters."],
  ["Explain", "Show the matched skills, location fit and experience gaps alongside a link to the opening."],
]);
slot("$-title", "Engineering\nexperience.");
slot("$-lead", "Three internships spanning screening infrastructure, conversational software and analytics.");
group(["pc-name", "pc-price", "pc-per", "pc-desc", "pc-f1", "pc-f2", "pc-f3", "pc-btn-t"], [
  ["Technology developer intern", "Barclays", "Jun – Aug 2026", "Built processing and monitoring tools for a sanctions-screening platform.", "Python and FastAPI", "Run isolation and access control", "Operational dashboards", ["Read experience", documentView + "#barclays-technology-developer"]],
  ["Backend developer intern", "Makeflow", "Sep – Nov 2025", "Refactored the backend for a conversational counselling product.", "Node.js and REST APIs", "Session state and routing", "Returning-user workflows", ["Read experience", documentView + "#makeflow-backend-developer"]],
  ["Data analytics intern", "Segmentriq", "Dec 2024 – Jan 2025", "Connected operational data to a SQL warehouse and Power BI reports.", "SQL and data warehousing", "Power BI and DAX", "Revenue and churn reporting", ["Read experience", documentView + "#segmentriq-data-analytics"]],
]);
slot("x-title", "Let’s work\ntogether.");
slot("x-lead", "I’m based in Mumbai and open to 2027 new-grad software engineering roles.");
slot("x-btn-t", "Email Aayush", email);
slot("linkedin-btn-t", "LinkedIn", linkedin);
slot("x-note", "Prefer a plain reading view? The full portfolio includes project decisions, evaluation notes and source links.", documentView);
slot("f-brand", "Aayush Tiwari", documentView);
slot("f-copy", "© 2026 Aayush Tiwari");
group(["fc-h", "fc-1", "fc-2", "fc-3"], [
  ["Portfolio", ["Experience", "/#internships"], ["Projects", "/#projects"], ["Résumé", "/resume"]],
  ["Rolecall", ["Case study", rolecall], ["Live app", "https://rolecall-gamma.vercel.app/"], ["Source", github + "/rolecall"]],
  ["Contact", ["Email", email], ["GitHub", github], ["LinkedIn", linkedin]],
]);

export function layerText(id, fallback) { return slots.get(id)?.text ?? fallback; }
export function layerHref(id) { return slots.get(id)?.href; }

export const chapterStarts = { "#internships": 772, "#projects": 1412, "#reach-me": 3280 };
