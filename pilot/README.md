# Loving Longmont • isolated pilot

This branch adds offline tools only. No deployment or workflow is enabled. Run from the repo root in a private checkout with a recent Node version supporting structuredClone. Keep inputs and generated directories out of Git and hosting.

1. Prepare a local JSON array of the five approved active Loving Longmont publications specified in build.mjs. Each entry has business_id and content containing only the listed public fields. Never export complete records. Check publication scope and approval before creating this input.
2. Run node pilot/test.mjs /private/path/input.json and node pilot/build.mjs /private/path/input.json. The output directory contains five pages intended to be tested alongside site assets in a disposable copy. Do not deploy it. Tests create temporary local copies of the input.
3. Run node pilot/audit.mjs /private/path/directory.json with active site rows containing business_id, route, directory, active, sites, site_placements, spotlight_pages and public_content limited to name and categories. This compares the existing directory grouping to exact static links and sitemap entries.

## Readiness
The build uses the existing profile renderer with a minimal server-side element adapter. It preserves surrounding custom markup. It does not reproduce JS event listeners or guarantee image fallback, dynamic events, visitor analytics, lightboxes, or navigation. Browser comparisons are pending. Existing descriptions and titles are retained where present and need refresh rules. Review all custom overrides before extending scope. An active-only feed cannot signal removal of seeded records. Require an explicit reviewed unpublish event.

## Release and recovery
Keep main untouched. Verify independent backups and perform a restore rehearsal before integration. For future automation, compare a normalized allowlisted public snapshot with the last successful snapshot, validate all affected profiles, directory links and sitemap as one staged release, then promote together only after approval. Missing input or a partial response must fail closed. Preserve the previous release. If problems appear, stop publishing, revert the release commit on a recovery branch, verify the prior HTML and assets, then use the normal reviewed publishing path. Do not rewind the database for a website-only failure.