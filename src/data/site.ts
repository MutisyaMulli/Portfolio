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
  { href: "projects/", label: "Projects" },
  { href: "case-studies/", label: "Case studies" },
  { href: "ai-workflow/", label: "Using AI" },
  { href: "samples/", label: "Samples" },
  { href: "about/", label: "About" },
  { href: "contact/", label: "Contact" },
];

export const samples = [
  {
    company: "Browser extension: HTML previews in pull requests",
    url: "",
    caption:
      "Screenshots of the published extension, using demo data. A button on the pull request's Files tab opens a preview that renders each changed HTML file with its real styling and images, and follows links between pages.",
    images: [
      { src: "images/extension-pr-button.png", alt: "A pull request Files tab listing three added files, with a Preview HTML button at the bottom right" },
      { src: "images/extension-preview-index.png", alt: "The extension's preview page, with a list of changed HTML files on the left and the rendered Getting Started page on the right" },
      { src: "images/extension-preview-linked-page.png", alt: "The preview following a cross-reference link to a second page from the same commit, without leaving the tab" },
    ],
  },
  {
    company: "In-app help: request flow",
    url: "",
    caption:
      "A slide from the engineering overview I wrote for the in-app help change. It traces the seven steps from the Help button to the served page, with the route code.",
    images: [
      { src: "images/request-flow-slide.png", alt: "A slide titled From the button to the page, listing seven request steps beside a server code excerpt that checks authentication, availability and security headers before serving static files" },
    ],
  },
  {
    company: "Release documentation pipeline",
    url: "",
    caption:
      "An excerpt from the internal documentation I wrote on the release documentation pipeline. Work items that meet set field conditions generate a documentation pull request, and one build step publishes the result.",
    images: [
      { src: "images/release-automation-overview.png", alt: "A documentation page with a flow diagram from work items through release note and product documentation creation to a build and publish step, above a table of automated actions" },
    ],
  },
  {
    company: "Chameleon Software, Case Manager",
    url: "https://learning.casemanager.biz/",
    caption:
      "The Case Manager Learning Site: version release notes, video walkthroughs, and structured help articles with breadcrumbs, cross-references, and inline screenshots.",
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
      "Documentation for ERP and manufacturing execution platforms, built into the software release cycle.",
    bullets: [
      "Set up MadCap Flare so one source produces several outputs, with content that shows or hides for different audiences",
      "Work with Product, Engineering, QA and Support so the documentation matches product decisions",
      "Use AI to help review and organize documentation, with a person approving the result",
    ],
  },
  {
    company: "Mondial Software, Inc.",
    role: "Technical Writer / Quality Assurance",
    date: "Feb 2021 to Oct 2022",
    summary:
      "Built usability-driven help centers and structured content systems for enterprise software.",
    bullets: [
      "Supported QA through feature testing alongside documentation work",
      "Applied information architecture and API documentation to improve clarity",
    ],
  },
  {
    company: "Chameleon Software Australia",
    role: "Contract Technical Writer",
    date: null,
    summary:
      "Documented medical software for clinical workflows, with an emphasis on compliance and precision.",
    bullets: [
      "Produced API documentation and UX/UI content for clinical workflows",
      "Applied structured authoring and single-sourcing across a regulated environment",
    ],
  },
  {
    company: "AFS Software (United States)",
    role: "Contract Technical Writer",
    date: null,
    summary:
      "Documented medical ERP and SaaS platforms to meet healthcare compliance and clarity standards.",
    bullets: [
      "Designed content systems that cut maintenance overhead and improved discoverability",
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

export const principles = [
  {
    term: "Automate repeated work",
    body: "If I'm fixing the same problem twice, I write a script instead of doing it by hand a third time.",
  },
  {
    term: "Use simple tools",
    body: "Given the choice, I pick the tool a five-person team can actually keep running over the one with the longer feature list. Plain text files beat a heavy website framework when most of the team doesn't write code.",
  },
  {
    term: "Be exact",
    body: "In regulated software, such as clinical workflows and financial platforms, a confusing sentence is a compliance problem. I prefer to ship something plain and exact over something polished and ambiguous.",
  },
];

const projectData = [
  {
    heading: "ADO HTML Commit Previewer",
    slug: "html-commit-previewer",
    outcome:
      "Reviewers can read exported documentation in the pull request itself, with real styling and images. Live on Chrome, Edge and Firefox, with 45 automated tests covering the safety-critical cleaning code.",
    tags: ["Browser extension", "Published: Chrome · Edge · Firefox", "Security-first"],
    summary:
      "A Manifest V3 browser extension, published on the Chrome Web Store and Firefox Add-ons, that fixes Azure DevOps' broken HTML preview for commits and PRs. It shows real CSS and images, and it treats every previewed file as potentially unsafe.",
    paragraphs: [
      "Azure DevOps' built-in preview for HTML files in a commit or PR has no CSS and broken images, which makes reviewing exported documentation, such as MadCap Flare output, nearly impossible before merge. The extension adds a \"Preview HTML\" button to commit and PR pages that opens a tab listing every changed HTML file and renders each one with its real images, pulled from the same repo at the same commit. It uses the repository's own CSS when pages link to it, falls back to a built-in stylesheet, and tells you which one was used. Links between pages work too, so a reviewer can click through a whole documentation set.",
      "It needs no separate password or token. It uses the person's own signed-in Azure DevOps tab, so it asks for nothing extra, and it collects no data of its own.",
      "Any HTML file in a commit could have been written to cause harm, so every previewed page is cleaned before it's shown. Scripts and styles are removed. Outside images and links are blocked, so a committed file can't quietly signal that it was opened or by whom. The page is shown in a locked box that can't run code, as a last safety net in case the cleaning misses something.",
      "One set of code runs on Chrome, Edge and Firefox, even though they handle background tasks differently, and it passes Mozilla's own checking tool. 45 automated tests cover the safety-critical cleaning code. The extension is live on the Chrome Web Store and Firefox Add-ons, each with its own privacy policy.",
    ],
    defenseDiagram: true,
  },
  {
    heading: "From bug report to store update",
    slug: "issue-to-release",
    outcome:
      "A bug report goes from issue to store-ready update with two approval clicks and nothing else done by hand. It runs without a paid API key.",
    tags: ["Automation", "GitHub Actions"],
    summary:
      "A personal project that takes a bug report on GitHub and carries it all the way to an update waiting in the Chrome Web Store, with a person deciding at each important step.",
    paragraphs: [
      "When a new issue comes in, an AI reads it and sorts it: something to fix, a duplicate, a question, or spam. It emails me the result. If I approve, the AI makes a separate copy of the code, fixes the problem, and adds tests and a new version number.",
      "A second AI pass, which can only read, then checks the change against the original report before anything is merged. The pass that writes the fix never checks its own work. If the check passes, a pull request opens in Azure DevOps and is set to finish by itself. One more click builds the new version and uploads it to the Chrome Web Store for review.",
      "Anything people write in an issue is treated as possibly unsafe. If the reviewer isn't sure, the answer is no. Links and @-mentions are stripped from AI-written text before it's posted, and approval links only work once, on my own computer. Several people can use it safely: each report is claimed through a work item, and it stops if it can't actually reach the code.",
      "It runs as a scheduled task on Windows and uses GitHub's own email alerts. It needs no paid API key.",
    ],
  },
  {
    heading: "Moving a help system out of Flare",
    slug: "docs-as-code-migration",
    outcome:
      "A working pilot with version numbers kept in one place, content that shows or hides by audience, and reusable text blocks, plus a repeatable Word output. One guide explains how to add content.",
    tags: ["Content structure", "MkDocs Material", "Automatic publishing"],
    summary:
      "Moving a 591-topic help system out of MadCap Flare and into plain text files that are built into websites and a Word document. The pilot is built and running; the remaining work is moving the content over.",
    paragraphs: [
      "I led a migration of a legacy MadCap Flare help system (591 topics across five output targets, including HTML5 WebHelp and a Word-format client deliverable) to a setup where the content is plain text kept in Git, built by MkDocs Material, and published automatically with GitHub Actions.",
      "What's delivered: a pilot site with one consistent look, version numbers stored in one place, tags that show or hide content for different audiences, and reusable blocks of text. A guide explains how to add content, and I removed pilot leftovers that wouldn't be reused. The pilot has 14 sample documents, including five Word documents I converted to Markdown, a custom theme that matches the original look, and a build that passes in strict mode. I tested search, and the pilot includes an Azure Pipelines definition for the build.",
      "I compared MkDocs Material with Docusaurus and chose it because writing stays simple for a team of technical and non-technical writers: plain text files and one settings file, with nothing extra to maintain.",
      "The Word output was the hard part. This kind of tool doesn't export to Word on its own, so I built a small Pandoc-based process to cover it.",
      "What I learned: the reusable pieces (version numbers, show/hide tags, text blocks) have to exist before the bulk move, or every moved page needs reworking. Settling the look early also saved a second pass.",
    ],
    sourcingDiagram: true,
  },
  {
    heading: "Asset intake & tracking system",
    slug: "asset-tracker",
    outcome:
      "Checkout and maintenance are tracked in one system of record that runs with no backend and no hosting cost, with access limited to named users and groups.",
    tags: ["Google Apps Script", "Google Sheets", "No-code"],
    summary:
      "A browser-based asset tracking system for equipment checkout and maintenance, built entirely on Google Workspace, with no separate backend or hosting.",
    paragraphs: [
      "Built a system for tracking equipment checkout, maintenance, and supplies that runs entirely in the browser: Google Forms for intake, Apps Script behind it, and a small web app for checking items out and in and logging maintenance.",
      "Google Sheets holds all the records, using spreadsheet formulas instead of a separate database. Drive keeps a photo folder for each item, and there's an optional dashboard for admins.",
      "The pages are plain HTML, CSS and JavaScript on a Google Sites page that only chosen people and groups can open. There's no separate hosting to look after, which is most of why a small team can keep it running.",
    ],
  },
  {
    heading: "In-app help for an internal operations app",
    slug: "help-inside-an-app",
    tags: ["In-product help", "Node.js", "Testing"],
    summary:
      "I added a Help section to an internal operations app. The app serves a prebuilt documentation site from its own route, with no build or rendering work at request time.",
    outcome:
      "A Help route and navigation entry with test coverage that follows the existing suite, with the request flow and design documented for review.",
    paragraphs: [
      "The constraint was that documentation should add no load to the application. I compared ways of serving a generated documentation site and chose static delivery. The site is built ahead of time, and the app only serves the finished files from a dedicated route. Nothing is rendered or compiled at request time, and the content lives outside the application's codebase, so a documentation update does not need an application release.",
      "The Help button stays hidden until the status endpoint reports that help is enabled. The route requires an authenticated session, so a request without one returns 401. It returns 404 when the built site is not present, sets frame-ancestors and X-Frame-Options headers so the pages can only be framed by the app itself, and serves files from a directory set by an environment variable. The availability check runs on each request, so replacing the files needs no restart.",
      "The change touches 22 files, about 255 lines added and 15 removed. I kept it separate from the existing preview route, which is scoped to one product's build, instead of widening that route. A new 157-line spec covers the route and follows the structure of the existing tests.",
      "I documented the design for review: where the content is stored, how it is built and published, and what the production server needs configured. I also wrote the 12 user help pages that ship with it.",
    ],
  },
  {
    heading: "Publishing documentation by pull request",
    slug: "publishing-by-pull-request",
    tags: ["Publishing", "Azure DevOps", "Review"],
    summary:
      "Built documentation is published through a reviewed, branch-per-release flow into a publishing repository, with an explicit gate before a new product becomes publicly visible.",
    outcome:
      "Every publish is reviewed before release. One publish covered 169 files, and review of one build's diff caught two classes of broken links.",
    paragraphs: [
      "Each publish is a branch in the publishing repository, named for the product, with a pull request for review. For team documentation the pull request stays open for a human reviewer, and nothing completes automatically.",
      "Reviewing the diff of one pipeline build exposed two classes of defect. Hard-coded production URLs were converted to root-relative links so the output works in any environment, and links to retired folders were repaired across about 30 release-note files. The build changed 47 files, with 191 additions and 95 deletions.",
      "Onboarding a new product uses the same path: a publishing folder, a metadata file and a navigation entry, each reviewed as a pull request. A visibility gate keeps the product off the public landing page until it is explicitly approved.",
    ],
  },
  {
    heading: "Reusable commands for documentation work",
    slug: "documentation-commands",
    tags: ["Automation", "AI", "Reusable routines"],
    summary:
      "Recurring documentation operations are encoded as reusable commands in a shared team repository, so they run the same way every time.",
    outcome:
      "Four recent commands, plus a shared set of 24 technical writing commands that I committed. I have made 71 commits to the shared repository since October 2025.",
    paragraphs: [
      "Four commands are recent. One updates the tiles on a help project's home page. One registers a product with the documentation site. One audits a project's table of contents against its topics and against the published output. One repairs a document missing from the published site, which meant cherry-picking a 33-file branch and republishing.",
      "The shared set also covers release-note creation for defects, features and user stories, along with compilation, review and support for new work-item fields.",
      "Each command is documented in a README. A test plan of 16 dry-run scenarios is written but has not yet been run against real projects, so the commands are ready for trial rather than proven.",
    ],
  },
  {
    heading: "Setting up documentation for a new product",
    slug: "new-product-setup",
    tags: ["Process", "Templates", "Runbook"],
    summary:
      "A repeatable procedure for standing up documentation for a new product. It came from a real setup and was fed back into the templates and shared tooling, so the next one needs fewer manual steps.",
    outcome:
      "A runbook covering repository creation, the help project, the publishing folder, product registration and administrator hand-off. The setup also produced fixes to the template and the shared project, and three changes to the shared tooling.",
    paragraphs: [
      "Starting documentation for a new product meant six separate tasks across several systems: create the help project, create the repository, register the product in the operations tool, agree where the product sits in the suite with its decision owners, raise documentation gap cards with the product owner, and begin moving the existing content. I captured the request as one requirements card with those tasks and their dependencies, so the work and the open decisions were visible in one place.",
      "I ran the first setup myself and logged every step. The project was scaffolded from the standard template: a placeholder sweep so product names and references were correct throughout, an import of the existing help project, and a rename of the working branch to follow the branch convention. Working from a log meant the procedure came from what actually happened, including the steps that failed.",
      "The import exposed a defect. The template's home page referenced a snippet by a wrong path, which stopped the import with a missing-file error. I treated it as a root-cause problem. I fixed it in the template and checked the other pages for the same class of broken reference. I then checked the shared project for similar issues and fixed those in a second pull request. The import definition file stayed unchanged, since there was nothing to import.",
      "The runbook turns the log into a procedure: repository creation, help project setup, the publishing folder, product registration, and hand-off to an administrator. It includes the point where a person must approve that the product becomes visible on the public landing page.",
      "Manual steps that proved error-prone went back into the tooling as three stories, each with a pull request: the placeholder replacement, the publishing-folder step and the navigation visibility check. That way the shared commands perform those steps instead of relying on a manual checklist.",
    ],
  },
];

const projectOrder = [
  "html-commit-previewer",
  "help-inside-an-app",
  "issue-to-release",
  "asset-tracker",
  "documentation-commands",
  "publishing-by-pull-request",
  "docs-as-code-migration",
  "new-product-setup",
];

export const projects = projectOrder.map((slug) => projectData.find((p) => p.slug === slug)!);

export const caseStudies = [
  {
    title: "Portable references across many documentation projects",
    problem:
      "Several help projects import shared content from a common project. The common project was renamed, so the imports broke. Plain relative paths could not fix it, because the projects sit at different folder depths.",
    approach:
      "I wrote scripts to scan the projects and apply the change, and I tested three options in Flare. Plain relative paths failed. A mapped drive letter worked, and so did a path that climbs to the drive root and back down. I applied the fix one project at a time and reviewed each change before committing it.",
    result:
      "I found 45 local projects with links to the shared project. 35 needed changes, each on its own branch with a pull request linked to one story. One project had 45 link lines changed. Files already missing from the shared project went into a second story, so each one gets a decision to restore or remove.",
  },
  {
    title: "A repeatable release-notes process",
    problem:
      "Release notes were assembled by hand from lists of work items, so it was unclear what deserved a note, and notes were easy to publish with placeholders left in or missing from the table of contents.",
    approach:
      "Defined the rules: customer-facing changes and security fixes get notes; internal build and CI fixes and plain defects don't. Each release gets its own branch, a template with installer names and checksums filled in, and a check that every note appears in the table of contents before review, then publishing by pull request.",
    result:
      "Each patch release follows the same steps, from work-item list to merged pull request. Placeholders and missing table-of-contents entries are caught before review instead of after publishing. In one session I produced the notes for three releases, two patches and a maintenance release.",
  },
  {
    title: "Putting documentation inside an application",
    problem:
      "Help content lived in a separate system, so users left the application to read it and teams kept two places up to date. The application's performance couldn't suffer for it.",
    approach:
      "Built the help pages ahead of time, not each time someone asks for them, and kept the finished pages as plain files outside the application's own code. The application only hands those files over from one dedicated address, and the content is versioned with the product. I wrote the engineering notes first: where the content lives, how it's built, how it's published, and what the server needs.",
    result:
      "Help inside the application that costs almost nothing to serve, and a rollout plan engineers could review before anything touched the live product.",
  },
  {
    title: "Turning requests into work items",
    problem:
      "Requests arrived as emails and chat messages. The cards I wrote from them varied in layout and in how easy they were to test.",
    approach:
      "I use one template for every card: an opening line in the form \"As a ...\", background, summary, what is out of scope, acceptance criteria written as Given, When, Then, a plan, and links to related items. I compare each card with a reference card before it goes out.",
    result:
      "I have written about nine cards this way. They include a setup card with six tasks and their dependencies, and a card for a database differences report with a seven-step approach.",
  },
];

export const aiSkills = [
  {
    term: "Saved routines",
    body: "Jobs I do often, like checking that every page is in the table of contents, are written down once as a routine. The AI follows the same steps every time, so the result doesn't depend on how I word a request that day.",
  },
  {
    term: "Separate review",
    body: "One pass makes a change. A different pass only reads it and flags problems. I fix what it finds and repeat until nothing serious is left, or I step in myself.",
  },
  {
    term: "Checks before publishing",
    body: "Nothing goes out just because the AI said so. Before I publish, the work is checked for errors, security problems and missing tests, then read through. Anything that comes from outside the team, like a bug report, is treated as something that could be wrong or harmful. If the AI isn't sure, it stops.",
  },
  {
    term: "Guides from screen recordings",
    body: "I record the steps of a task with a free recorder, then turn the recorded steps into a how-to guide. I correct the terminology by hand and link the finished guide to the work item.",
  },
  {
    term: "My approval",
    body: "Merging, publishing, and anything that touches the live product waits for my approval. The AI prepares the work and the notes. I make the call.",
  },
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
