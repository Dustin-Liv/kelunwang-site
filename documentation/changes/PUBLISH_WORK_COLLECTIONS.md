# Work collections: attribution, organization, and release

This release follows the local project-page work at `50f3761` and includes the
previously reviewed CSI, analytics, finance, valuation, and strategy articles.

## Final edits

- Bain Cup's public attribution is **Kelun Wang & Team** throughout the card,
  article, image descriptions, source notes, figure data, and figure script.
- Bain Cup and Qualcomm retain their metadata descriptions without displaying
  the identical subtitle twice in their article headers.
- Root-level historical review notes are now under `documentation/changes/`.
- The original resume input moved to `local/inputs/Kelun_Wang_Resume.pdf`.
  Its SHA-256 matches the approved public PDF under `files/`.
- The old AI plan moved to `local/plans/CODEX_WEBSITE_REFRESH_PLAN_v2.md`.
  Both inputs remain intact locally. The whole `local/` directory is ignored by
  Git; local inputs and maintenance documentation are excluded from site resources.
- README now describes the two project pages, 14 listed articles, 21 rendered
  pages, directory ownership, preview, reproduction, and Pages deployment.
- Public resume URLs remain unchanged. Website checks also reject accidental
  inclusion of the local/archive directories in the publish output.

## Release procedure

Build the complete site and check local resources. Review the changed Bain Cup
card, subtitle, and figure on desktop and phone layouts. Commit source changes
and the generated `docs/` together on `work-pages-business-local`; merge into
`main` with a merge commit and push both branches. Existing GitHub Pages hosting
uses `main:/docs` and `kelunwang.com`.

Verify the Pages build against the pushed merge commit, then check the live
homepage, both project collections, project links, corrected Bain Cup attribution,
and both resume URLs. Keep prior development branches and commits for comparison
and rollback. No history rewrite or force push is needed.

Older notes in this directory describe the status at their original checkpoints;
their statements about local-only work do not describe this later release.
