# Loving Longmont — technical project map

Public website: https://lovinglongmont.com/
Repository: `MKTvisibility/LovingLongmont` · default branch: `main`.

Community guide for independent businesses, local stories, events, resources and Longmont history.

## Key paths (not exhaustive)

- `index.html`: homepage; `businesses.html`, `directory.html` and individual root HTML pages: directory and profiles.
- `events.html`, `blog.html`, `history.html`: editorial and local information.
- `search.html`, `sitemap.html`, `sitemap.xml`: discovery.
- `assets/`, `Images/`: styles and media (case-sensitive paths); `archive/`: archived content.
- `.github/workflows/`: external link enforcement and targeted layout synchronization/checks.
- `CNAME`: custom domain; preserve unless explicitly changing hosting.
- `.github/workflows/external-link-policy.yml`: existing external-link enforcement; check relevant workflow triggers before changes.
- Root `AGENTS.md`: instructions; `DECISIONS.md`, `TODO.md`, `HANDOFF.md`, `CHANGELOG.md`: public-safe technical project memory.

## Working with the site

This is a static HTML/CSS/JavaScript website. Start from the actual current source; paths and workflows can evolve. Verify case-sensitive paths, internal and external links, metadata, responsive layout and affected behavior. Review relevant site workflows before deploying. Do not assume build or preview commands without checking the current repo. Update this map only when verified changes make it stale.

Last verified structure: 2026-12-19.
