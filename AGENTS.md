# Evergreen Landscaping

- Inspect Git status and relevant staged and unstaged diffs before editing. Preserve existing work and avoid unrelated formatting or line-ending changes.
- Keep the site usable by opening `index.html` directly. Use plain HTML, CSS and the existing inline navigation script.
- Keep the business clearly fictional. The contact section is a demo and collects no visitor data.
- Keep the 768px navigation breakpoint in `style.css` and `matchMedia` in `index.html` aligned. Preserve keyboard controls, focus visibility and access to links without JavaScript.
- For site changes, run the relevant checks in [README.md](README.md). Report browser, widths, results and anything left unverified. Review the final diff and run `git diff --check`.
- Ask before adding dependencies or external services, committing, pushing or deploying.
