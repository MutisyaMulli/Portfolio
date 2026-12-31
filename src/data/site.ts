export const site = {
  name: "Anthony Mutisya",
  role: "Documentation Engineer",
  title: "Anthony Mutisya | Documentation Engineer",
  description:
    "Anthony Mutisya, Documentation Engineer. Documentation and documentation systems for ERP, manufacturing execution and SaaS platforms.",
  url: "https://mutisyamulli.github.io/Portfolio/",
  // Create a free site at goatcounter.com, then put its code here (the part before .goatcounter.com).
  goatcounter: "anthonymulli",
};

export const nav = [
  { href: "writing/", label: "Writing" },
  { href: "projects/", label: "Tools and apps" },
  { href: "security/", label: "Security" },
  { href: "about/", label: "About" },
  { href: "contact/", label: "Contact" },
];

export const samples = [
  {
    id: "extension",
    company: "Browser extension: HTML previews in pull requests",
    url: "",
    caption:
      "The published extension, shown with demo data. The Preview HTML button on a pull request opens each changed HTML file with its styling and images, and links between pages work.",
    images: [
      { src: "images/extension-pr-button.png", alt: "A pull request Files tab listing three added files, with a Preview HTML button at the bottom right" },
      { src: "images/extension-preview-index.png", alt: "The extension's preview page, with a list of changed HTML files on the left and the rendered Getting Started page on the right" },
      { src: "images/extension-preview-linked-page.png", alt: "The preview following a cross-reference link to a second page from the same commit, without leaving the tab" },
    ],
  },
  {
    id: "help",
    company: "In-app help: request flow",
    url: "",
    caption:
      "A slide from my engineering overview for the in-app help change. It shows the seven steps from the Help button to the page, with the route code.",
    images: [
      { src: "images/request-flow-slide.png", alt: "A slide titled From the button to the page, listing seven request steps beside a server code excerpt that checks authentication, availability and security headers before serving static files" },
    ],
  },
  {
    id: "release",
    company: "Release documentation pipeline",
    url: "",
    caption:
      "Part of my internal documentation for the release pipeline. When a work item meets certain field conditions, a documentation pull request is created. One build step then publishes it.",
    images: [
      { src: "images/release-automation-overview.png", alt: "A documentation page with a flow diagram from work items through release note and product documentation creation to a build and publish step, above a table of automated actions" },
    ],
  },
  {
    id: "casemanager",
    company: "Chameleon Software, Case Manager",
    url: "https://learning.casemanager.biz/",
    caption:
      "The Case Manager Learning Site has release notes, video walkthroughs and help articles with screenshots.",
    images: [
      { src: "images/casemanager-home.png", alt: "Case Manager Learning Site homepage, showing release history and getting-started links" },
      { src: "images/casemanager-docs.png", alt: "A Case Manager help article on security groups and permissions, with sidebar navigation and an embedded walkthrough video" },
    ],
  },
];

export const experience = [
  {
    company: "Advantive",
    role: "Documentation Engineer",
    date: "Feb 2023 to present",
    summary:
      "I write documentation for ERP and manufacturing execution software as part of each release.",
    bullets: [
      "Set up MadCap Flare to produce several outputs from one source, with different content for different audiences",
      "Work with Product, Engineering, QA and Support to keep the documentation accurate",
      "Use AI to help review and organize documentation, and approve the changes myself",
    ],
  },
  {
    company: "Mondial Software, Inc.",
    role: "Technical Writer / Quality Assurance",
    date: "Feb 2021 to Oct 2022",
    summary:
      "Built help centers and structured content for enterprise software.",
    bullets: [
      "Tested features for QA while writing the documentation",
      "Organized content and wrote API documentation",
    ],
  },
  {
    company: "Chameleon Software Australia",
    role: "Contract Technical Writer",
    date: null,
    summary:
      "Documented medical software used in clinical work, where accuracy and compliance mattered.",
    bullets: [
      "Wrote API documentation and interface text for clinical workflows",
      "Used structured authoring and single-sourcing in a regulated setting",
    ],
  },
  {
    company: "AFS Software (United States)",
    role: "Contract Technical Writer",
    date: null,
    summary:
      "Documented medical ERP and SaaS products to healthcare compliance standards.",
    bullets: [
      "Organized content so it took less work to maintain and was easier to search",
    ],
  },
];

export const capabilities = [
  {
    heading: "How I work",
    items: [
      "Writing once, publishing in many places",
      "Tags and show/hide rules for content",
      "Organizing content so it's easy to find",
      "Working inside the software release cycle",
      "Agile & Scrum",
      "Documentation that publishes automatically",
    ],
  },
  {
    heading: "Automation",
    items: [
      "Automatic publishing",
      "Custom command-line tools",
      "Style guide and rebrand updates",
      "Cleaning up old content",
      "Using AI to review and organize content",
    ],
  },
  {
    heading: "Code",
    items: ["JavaScript", "HTML and CSS", "PowerShell", "Google Apps Script", "Node.js tests"],
  },
  {
    heading: "Tools",
    items: [
      "MadCap Flare",
      "MkDocs Material",
      "Confluence",
      "Git & GitHub",
      "GitHub Actions",
      "Swagger",
    ],
    moreItems: [
      "GitBook",
      "Azure DevOps",
      "Markdown",
      "PowerShell",
      "Zendesk",
      "Salesforce",
      "SharePoint",
    ],
  },
];

export interface Project {
  slug: string;
  heading: string;
  theme: string;
  shots: string | null;
  tags: string[];
  metrics: string[][];
  summary: string;
  problem: string;
  built: string[];
  result: string;
  sourcingDiagram?: boolean;
  defenseDiagram?: boolean;
}

const asset: Project = {
  slug: "asset-tracker",
  heading: "Asset intake and tracking system",
  theme: "amber",
  shots: null,
  tags: ["Google Apps Script", "Google Sheets", "HTML and JavaScript"],
  metrics: [["3", "web pages: intake, checkout and maintenance"], ["~24", "form sections avoided"], ["0", "hosting cost"]],
  summary: "Web pages built with Google Apps Script for adding equipment, checking it out and back, and reporting faults.",
  problem: "New equipment needed an ID based on two choices, a prefix and then a category. Google Forms can't do that without a separate section for each combination, which meant about 24 sections to maintain by hand.",
  built: [
    "A web app with three pages: new asset intake, checkout and return, and maintenance reports. The intake page fills in the categories for the chosen prefix and shows the next asset ID.",
    "The ID is assigned on submit, under a script lock, so two people can't get the same one. Records are written by column name, so reordering the sheet doesn't break anything.",
    "Records live in Google Sheets and photos are filed in Drive. A script behind the sheet handles form triggers and keeps the equipment lists up to date.",
  ],
  result: "Equipment checkout and maintenance are recorded in one place, open only to named users and groups, with no server to look after.",
};

const writingTools: Project = {
  slug: "writing-tools",
  heading: "Tools for technical writers",
  theme: "violet",
  shots: null,
  tags: ["Python", "PowerShell", "MadCap Flare", "AI commands"],
  metrics: [["3", "source formats converted to Flare"], ["71", "commits to the shared repository since October 2025"], ["24", "shared writing commands committed"]],
  summary: "Scripts and commands that convert old content, check projects, write release notes and publish.",
  problem: "Writers repeat the same jobs: converting old files, checking tables of contents, drafting release notes and publishing. Done by hand, the steps vary from person to person.",
  built: [
    "Python scripts that turn PDF, Word and Markdown files into Flare topics, download source files and pull screenshots out of PDFs.",
    "Commands that scan a Flare project for its inventory, coverage, gaps and quality, and check a table of contents against the published site.",
    "Commands that draft release notes for defects, features and user stories, then review and compile them.",
    "Commands that build and publish Flare output, open pull requests, apply a rebrand and restore missing pages. A PowerShell script keeps local repositories in sync.",
  ],
  result: "The jobs are saved in a shared team repository and follow the same steps each time. I've written 16 dry-run tests for the newest commands but haven't run them on real projects yet.",
};

const previewer: Project = {
  slug: "html-commit-previewer",
  heading: "ADO HTML Commit Previewer",
  theme: "blue",
  shots: "extension",
  tags: ["Browser extension", "Published: Chrome · Edge · Firefox", "Security"],
  metrics: [["3", "browsers it is live on"], ["45", "automated tests"], ["4", "layers of protection"]],
  summary: "A browser extension that fixes HTML previews in Azure DevOps commits and pull requests.",
  problem: "Azure DevOps previews HTML files without CSS or images, which makes exported documentation, such as MadCap Flare output, very hard to review.",
  built: [
    "A \"Preview HTML\" button on commit and pull request pages. It opens a tab that lists the changed HTML files and shows each one with images from the same commit. Links between pages work.",
    "A committed HTML file could be malicious, so the extension removes scripts and styles, blocks outside images and links, and shows the page in a sandbox that can't run code.",
    "It uses your signed-in Azure DevOps tab, so there's no extra password or token, and it collects no data.",
  ],
  result: "Reviewers can read exported documentation inside the pull request. The same code runs on Chrome, Edge and Firefox, and 45 automated tests cover the cleaning code.",
  defenseDiagram: true,
};

const help: Project = {
  slug: "help-inside-an-app",
  heading: "Help inside an internal app",
  theme: "teal",
  shots: "help",
  tags: ["In-product help", "Node.js", "Testing"],
  metrics: [["12", "help pages written"], ["22", "files changed"], ["157", "line test spec for the route"]],
  summary: "A Help section inside an operations app, serving a prebuilt documentation site.",
  problem: "Help was in a separate system, so users had to leave the app and teams updated two places. Moving it into the app couldn't slow the app down.",
  built: [
    "Help pages built ahead of time and kept outside the app's code, so updating them doesn't need an app release. The app only serves the files.",
    "A Help button that appears only when help is enabled, on a route that requires sign-in and stops other sites from framing the pages.",
    "Tests that follow the existing suite, design notes on storage, publishing and server setup, and the user help pages.",
  ],
  result: "A Help section that costs very little to serve, with a rollout plan for engineers to review before release.",
};

const issues: Project = {
  slug: "issue-to-release",
  heading: "From bug report to store update",
  theme: "violet",
  shots: null,
  tags: ["Automation", "GitHub Actions", "AI"],
  metrics: [["2", "approval clicks, issue to update"], ["2", "separate AI passes: fix and review"], ["0", "paid API keys"]],
  summary: "Takes a GitHub bug report through to an update waiting for Chrome Web Store review.",
  problem: "Fixing a reported bug in my extension meant many manual steps between the report and the store.",
  built: [
    "An AI reads each new issue, labels it and emails me. If I approve, it copies the code, fixes the problem, adds tests and raises the version number.",
    "A second, read-only pass checks the change against the report. If it passes, a pull request opens in Azure DevOps and completes automatically. One more click from me uploads the new version.",
    "Text in an issue is treated as untrusted. If the reviewing pass is unsure, it rejects the change. It runs as a scheduled task on Windows.",
  ],
  result: "I approve twice, and the rest of the path from bug report to store upload runs by itself.",
};

const publishing: Project = {
  slug: "publishing-by-pull-request",
  heading: "Publishing documentation by pull request",
  theme: "blue",
  shots: null,
  tags: ["Publishing", "Azure DevOps", "Review"],
  metrics: [["169", "files in one publish"], ["~30", "release-note files with links repaired"], ["2", "kinds of broken link caught"]],
  summary: "Each release publishes from its own branch, after review.",
  problem: "Built documentation needs checking before it goes public, and a new product shouldn't appear before it's ready.",
  built: [
    "Each publish is a branch named after the product, with a pull request. For team documentation, a person has to complete it.",
    "New products follow the same steps: a folder, a metadata file and a navigation entry. The product stays off the public page until it's approved.",
  ],
  result: "Reviewing one build showed hard-coded production URLs and links to retired folders. Both were fixed before release.",
};

const migration: Project = {
  slug: "docs-as-code-migration",
  heading: "Moving a help system out of Flare",
  theme: "amber",
  shots: null,
  tags: ["Content structure", "MkDocs Material", "Automatic publishing"],
  metrics: [["591", "topics in the legacy system"], ["5", "output targets before"], ["14", "sample documents in the pilot"]],
  summary: "A pilot that moves a 591-topic help system to plain text files in Git.",
  problem: "The old Flare system had 591 topics and five outputs, including WebHelp and a Word document for a client.",
  built: [
    "A pilot in MkDocs Material, published by GitHub Actions, with version numbers in one place, audience tags and shared text. I chose it over Docusaurus because writers only need text files and one settings file.",
    "A Pandoc process for the Word output, which MkDocs can't produce. This was the hardest part.",
  ],
  result: "The pilot is running and most content still has to move. Version numbers, tags, shared text and the theme need to be ready before the bulk move, or moved pages will need a second edit.",
  sourcingDiagram: true,
};

const references: Project = {
  slug: "portable-references",
  heading: "Fixing links across many help projects",
  theme: "blue",
  shots: null,
  tags: ["MadCap Flare", "Scripts"],
  metrics: [["45", "projects with shared links found"], ["35", "projects fixed, one branch each"], ["3", "path options tested"]],
  summary: "Scripts that repaired shared imports after a common project was renamed.",
  problem: "Several help projects import content from a shared project. When it was renamed, the imports broke. Relative paths didn't work because the projects sit at different folder depths.",
  built: [
    "I tried three options in Flare. Relative paths failed, while a mapped drive letter and a path going up to the drive root both worked.",
    "I wrote scripts to find and change the links, then applied and reviewed them one project at a time.",
  ],
  result: "Of 45 projects with links to the shared one, 35 needed changes. Each got its own branch and pull request. Files that were already missing went into a second story, to be restored or removed.",
};

const newProduct: Project = {
  slug: "new-product-setup",
  heading: "Setting up documentation for a new product",
  theme: "teal",
  shots: null,
  tags: ["Process", "Templates", "Runbook"],
  metrics: [["6", "tasks captured in one card"], ["3", "stories fed back into tooling"]],
  summary: "A runbook for new product documentation, based on a real setup.",
  problem: "A new product needed six tasks across several systems, with open decisions about where it sat in the product suite.",
  built: [
    "I did the first setup and logged each step, including the ones that failed. An import failed on a wrong path in the template, so I fixed the template and the same problem in the shared project.",
    "Three error-prone steps became stories with their own pull requests: replacing placeholders, creating the publishing folder and checking navigation visibility.",
  ],
  result: "A runbook from repository creation to hand-off, including the point where someone approves the product before it goes public.",
};

export const projectGroups = [
  { heading: "Apps and extensions", projects: [asset, previewer, help, issues] },
  { heading: "Writing tools and automation", projects: [writingTools, publishing, references, migration, newProduct] },
];

export const projects: Project[] = projectGroups.flatMap((group) => group.projects);

export const caseStudies = [
  {
    title: "A repeatable release-notes process",
    id: "release-notes",
    theme: "amber",
    shots: "release",
    metrics: [["3", "releases documented in one session"]],
    problem: "Release notes were put together by hand from work item lists. It wasn't clear which items needed a note, and notes sometimes went out with placeholders or were missing from the table of contents.",
    approach: "I set the rule: customer-facing changes and security fixes get a note, while internal build fixes and ordinary defects don't. Each release has a branch and a template with installer names and checksums. Before review, I check that every note is in the table of contents.",
    result: "Patch releases now follow the same steps, and placeholders and missing entries are caught before publishing. I once wrote the notes for two patches and a maintenance release in one session.",
  },
  {
    title: "Turning requests into work items",
    id: "work-items",
    theme: "violet",
    shots: null,
    metrics: [["~9", "cards written from one template"], ["6", "tasks in the largest setup card"]],
    problem: "Requests came by email and chat, and the cards I wrote from them varied in layout and were sometimes hard to test.",
    approach: "I now use one template: an \"As a ...\" line, background, summary, out of scope, Given/When/Then acceptance criteria, a plan and related links. I compare each card with a reference card before sending it.",
    result: "I've written about nine cards this way, including a setup card with six tasks and a database differences report card with a seven-step approach.",
  },
];

export const writingSamples = [
  { group: "For readers who don't write code", theme: "blue", items: [
    { title: "Review a documentation pull request", type: "How-to", href: "docs/review-a-pull-request/" },
    { title: "Troubleshoot a disconnected account", type: "Troubleshooting", href: "docs/account-not-connected/" },
  ] },
  { group: "For developers", theme: "violet", items: [
    { title: "Settings API reference", type: "API reference", href: "docs/api-settings/" },
    { title: "Serve a help site from inside an app", type: "Design explanation", href: "docs/serve-help-in-app/" },
  ] },
];

export const aiApproach = [
  ["Saved commands", "I write down jobs I do often, so the AI follows the same steps each time."],
  ["Separate review", "One pass makes a change and a second, read-only pass looks for problems."],
  ["Checks first", "Before publishing, I check for errors, security problems and missing tests."],
  ["Screen recordings", "I turn recorded steps into how-to guides and correct the terms by hand."],
  ["My approval", "I approve every merge, publish and change to the live product."],
];

export const pillars = [
  {
    term: "Writing",
    theme: "blue",
    body: "Six years writing for ERP, manufacturing, sales and medical software: how-to guides, API documentation and release notes.",
    lead: { title: "Review a documentation pull request", text: "A walkthrough for reviewers who don't write code.", href: "docs/review-a-pull-request/" },
    href: "writing/",
    link: "All writing",
  },
  {
    term: "Tools and apps",
    theme: "violet",
    body: "Conversion scripts, publishing tools, a browser extension and Google Apps Script apps.",
    lead: { title: "Asset intake and tracking system", text: "Three web pages that replaced forms that couldn't do the job.", href: "projects/asset-tracker/" },
    href: "projects/",
    link: "All tools and apps",
  },
  {
    term: "Security",
    theme: "teal",
    body: "I'm moving into cybersecurity, and I hold Google cybersecurity certificates.",
    lead: { title: "Showing untrusted HTML safely", text: "How my browser extension handles files that could be malicious.", href: "projects/html-commit-previewer/" },
    href: "security/",
    link: "All security work",
  },
];

export const securityWork = [
  {
    term: "Showing untrusted HTML safely",
    theme: "teal",
    project: "html-commit-previewer",
    threat: "Anyone who can commit a file can put a script or a tracking image in it.",
    controls: [
      "Removes scripts, styles, embeds and redirects before a page is shown",
      "Blocks outside images and links, including javascript: links",
      "Shows the page in a sandbox that can't run scripts, with a content security policy",
      "Asks for access to one site only and collects no data",
      "Has automated tests for the cleaning and path handling",
    ],
  },
  {
    term: "Letting AI act on public bug reports",
    theme: "violet",
    project: "issue-to-release",
    threat: "A public issue can carry instructions meant to steer the AI that reads it.",
    controls: [
      "The pass that reads the issue first has no tools",
      "A separate read-only pass reviews the fix and runs a security scan",
      "Anything short of a clear pass blocks the merge, including a scan that didn't run",
      "Links, markup and @-mentions are stripped from AI-written replies",
      "The listener checks repository access before it starts",
    ],
  },
  {
    term: "Serving help inside a signed-in app",
    theme: "blue",
    project: "help-inside-an-app",
    threat: "A new file route can expose pages to people who aren't signed in, or files outside its folder.",
    controls: [
      "Requires a signed-in session",
      "Stops other sites from framing the pages",
      "Tests path traversal attempts",
    ],
  },
];

export const highlights = [
  ["6", "years in documentation", "blue"],
  ["7,600+", "freelance hours logged", "teal"],
  ["15", "freelance projects completed", "violet"],
  ["100%", "Upwork job success", "amber"],
];

export const trackRecord = [
  ["Job success", "100%"],
  ["Rating", "5.0 (10 reviews)"],
  ["Status", "Top Rated Plus"],
  ["Projects completed", "15"],
  ["Hours logged", "7,600+"],
];

export const education = [
  { title: "Bachelor of Arts, Community Development", source: "Kisii University", year: "2016 to 2020" },
];

export const techCredentials = [
  { title: "Software Engineering", source: "Moringa School", year: "June 2025" },
  { title: "Foundations of Cybersecurity", source: "Google", year: "November 2025" },
  { title: "Play It Safe: Manage Security Risks", source: "Google", year: "November 2025" },
];

export const certifications = [
  {
    title: "Financial Analysis and Accounting (8 courses)",
    source: "Corporate Finance Institute",
    year: "2022",
  },
  { title: "Fundamentals of Digital Marketing", source: "Google", year: "2021" },
];
