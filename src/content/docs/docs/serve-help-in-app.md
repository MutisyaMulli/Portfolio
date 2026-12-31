---
title: Serve a help site from inside an app
description: Design notes for serving prebuilt documentation from an Express route behind sign-in.
---

This design serves a prebuilt static documentation site from inside a web app, using the
app's existing sign-in. The app, Orchard, is made up for the sample.

## Goals

- Users open help without leaving the app or signing in again.
- Writers publish a change without an app release.
- The app does no documentation processing at request time.

## Architecture

```text
docs repository (Markdown)
  -> static site build (strict mode: broken links fail the build)
  -> HELP_SITE_DIR, a folder outside the deployment directory
  -> GET /help/*, served by the app behind sign-in
```

Keep the folder outside the deployment directory. A deployment that mirrors the build output
deletes files it doesn't recognise, including your help site.

## The route

```js
const fs = require("node:fs");
const path = require("node:path");

const helpDir = process.env.HELP_SITE_DIR && path.resolve(process.env.HELP_SITE_DIR);
const helpAvailable = () =>
  Boolean(helpDir) && fs.existsSync(path.join(helpDir, "index.html"));

if (helpDir) {
  app.use(
    "/help",
    requireAuth,
    (req, res, next) => {
      if (!helpAvailable()) return res.status(404).json({ error: "Help is not installed" });
      res.setHeader("X-Frame-Options", "SAMEORIGIN");
      next();
    },
    express.static(helpDir),
  );
}
```

The availability check runs on each request, so you can replace the files without a restart.
Changing `HELP_SITE_DIR` needs a restart, because the app reads it at startup.

## Alternatives considered

| Option | Why not |
| --- | --- |
| Separate documentation host | More infrastructure and a second sign-in |
| Bundle the site into the app build | Ties documentation releases to app releases |
| Store pages in a database | The team would own a renderer, search and navigation |

## Security

Pages in the folder run on the app's origin with the signed-in user's session. Treat the
folder as code: limit write access to the people who can deploy the app.

## Tests

| Case | Expected result |
| --- | --- |
| Request without a session | `401` |
| Signed in, site installed | `200` |
| Signed in, `index.html` missing | `404` |
| Path traversal, such as `/help/..%2fserver.js` | Refused |

## Rollout

1. Release the app with `HELP_SITE_DIR` unset. The route doesn't exist yet.
2. Copy the built site into the folder.
3. Set `HELP_SITE_DIR` and restart the app.

To roll back, unset the variable and restart.
