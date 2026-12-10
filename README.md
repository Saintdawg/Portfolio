# Demos

Each finished training lives in its own folder here, for example `public/demos/scheduling-simulation/`.

1. Unzip the SCORM package (or the standalone build) into that folder so `index.html` is at the top.
2. In `src/content.js`, find the matching entry in `FEATURED` and set `status: "live"`. The `slug` must match the folder name.
3. Commit and push. Vercel deploys it, and the "Try the demo" button opens it in a full-screen viewer.

Packages need to run without an LMS. If a package looks for a SCORM API and cannot find one, it should keep working in standalone mode.
