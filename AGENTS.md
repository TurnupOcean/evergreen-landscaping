# Evergreen Landscaping

- Inspect Git status and relevant staged and unstaged diffs before editing. Preserve existing work and avoid unrelated formatting or line-ending changes.
- Keep the site usable by opening `index.html` directly. Use plain HTML, CSS and the existing inline navigation script.
- Keep the business clearly fictional. The contact section is a demo and collects no visitor data.
- Use only fictional data in quote tests. Preserve the local-only button, no-script fallback and submission safeguards. Never log entries or include real contact information in test traces.
- Keep the 768px navigation breakpoint in `style.css` and `matchMedia` in `index.html` aligned. Preserve keyboard controls, focus visibility and access to links without JavaScript.
- For site changes, run `npm test` and the relevant manual checks in [README.md](README.md). Report browser, widths, results and anything left unverified. Distinguish CSS viewport tests from actual browser zoom. Review the final diff and run `git diff --check`.
- Keep Playwright development-only. Use the project lockfile and managed Chromium. Keep regression tests under `tests/` and leave generated traces, screenshots and reports out of Git.
- Ask before adding dependencies or external services, committing, pushing or deploying.
