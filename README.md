# Portfolio

Anthony Mutisya's personal portfolio site, built with [Astro](https://astro.build). The writing samples use [Starlight](https://starlight.astro.build).

Live site: https://mutisyamulli.github.io/Portfolio/

## Preview your changes

You need Node.js 22.12 or later.

```sh
npm install     # first time only
npm run dev
```

Open http://localhost:4321/Portfolio/. The page refreshes each time you save a file. Press Ctrl+C to stop.

## Where to find things

| To change | Edit |
| --- | --- |
| Menu items | `nav` in `src/data/site.ts` |
| Home: the three area cards and their lead pieces | `pillars` in `src/data/site.ts` |
| Home: the figures under your name | `highlights` in `src/data/site.ts` |
| Tools and apps: projects | `src/data/site.ts`, one block per project, such as `asset` or `previewer` |
| Tools and apps: "How I use AI" | `aiApproach` in `src/data/site.ts` |
| Writing: sample cards | `writingSamples` in `src/data/site.ts` |
| Writing: release notes and work item case studies | `caseStudies` in `src/data/site.ts` |
| Security: the work listed | `securityWork` in `src/data/site.ts` |
| About: experience, skills, education and certificates | `experience`, `capabilities`, `trackRecord`, `education`, `techCredentials` and `certifications` in `src/data/site.ts` |
| Screenshots and their captions | `samples` in `src/data/site.ts` |
| The writing samples themselves | `src/content/docs/docs/*.md` |
| Headings and introductions on each page | `src/pages/<page>/index.astro` (the home page is `src/pages/index.astro`) |
| Contact details | `src/pages/contact/index.astro` |
| Colours, spacing and fonts | `src/styles/global.css`, and `src/styles/docs.css` for the writing samples |

## Editing text

In `src/data/site.ts`, change only the text between quotation marks:

```ts
heading: "Asset intake and tracking system",
```

- To use a double quotation mark inside the text, put a backslash before it: `\"Preview HTML\"`.
- Keep the comma at the end of each line.
- In a list such as `[ "first", "second" ]`, the order in the file is the order on the page.

## Common tasks

### Add a project

1. In `src/data/site.ts`, copy an existing project block and give it a new name.
2. Change its values. `slug` becomes the page address, so it must be unique: use lowercase words with hyphens.
3. Add the name to one of the lists in `projectGroups`.

The card and the project page are created for you.

| Field | What it does |
| --- | --- |
| `theme` | Colour: `blue`, `teal`, `violet` or `amber` |
| `shots` | The `id` of a screenshot set in `samples`, or `null` for none |
| `tags` | Short labels |
| `metrics` | Up to three figures, each as `["value", "label"]` |
| `summary`, `problem`, `built`, `result` | The page text. `built` is a list of paragraphs |

### Add or replace screenshots

1. Put the image in `public/images/`.
2. In `samples`, add it to an existing set, or add a new set with its own `id`. Each image needs `src` and an `alt` description.
3. Set `shots` on the project or case study to that `id`.

Check every image for names, email addresses and internal information before you add it. This repository is public.

### Edit a writing sample

Open its file in `src/content/docs/docs/` and write in Markdown. The `title` and `description` at the top of the file are required.

### Add a writing sample

1. Create a `.md` file in `src/content/docs/docs/`.
2. Add it to the `sidebar` in `astro.config.mjs`.
3. Add a card for it in `writingSamples` in `src/data/site.ts`.
4. Add a row to the table in `src/content/docs/docs/index.md`.

### Rename or remove a page

Add the old address to `redirects` in `astro.config.mjs` so that existing links still work. Then search `src` for the old address and update it.

## Publish your changes

First check that the site builds:

```sh
npm run build
```

Then commit to a new branch and open a pull request:

```sh
git switch main
git pull
git switch -c content/short-description
git add -A
git commit -m "Describe the change"
git push -u origin content/short-description
```

Open the link that Git prints, create the pull request and merge it. Merging into `main` publishes the site in about a minute. If the old version still shows, press Ctrl+F5.

For a small wording fix, you can also edit the file on GitHub: open it, select the pencil icon, and choose to create a new branch and pull request.
