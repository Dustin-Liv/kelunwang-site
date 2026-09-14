# Work organization and article review

Local branch: `work-sections-finance-local`, based on `7151211`.
No GitHub push or deployment is part of this update.

## Organization

- Personal projects: CSI first, Kellen Finance second. CSI remains described as a team research collaboration.
- Course projects: the other ten existing Work entries, in their previous relative order.
- Existing card artwork, colors, responsive behavior, and the rest of the site's UI are preserved. Personal cards occupy two columns on desktop.

## Finance source

The supplied URL pointed to this website. GitHub repository discovery found the matching personal-finance application at `Dustin-Liv/kellen-finance`; an optional clarification was sent. The article uses this matching repository as the working assumption.

Reviewed the full commit graph and both meaningful snapshots:

- `a79b0d3`: `main` and the only release tag, `v0.1.0`.
- `986e667`: `ui-filters-and-merchant-logos`, after feature commit `329ccda` and duplicate-file cleanup.

The article distinguishes the unmerged branch from the tagged baseline. It describes the implemented JSON cache, not the planned SQLite migration, and describes script availability rather than claiming CI or automated releases.

The three screenshots use the actual application built in an isolated temporary clone. `scripts/finance/capture.py` generates synthetic records and intercepts every API request. No personal statements, balances, tokens, or transaction cache are used. `scripts/finance/figures.py` generates the two theme variants of the architecture diagram. The application repository is not modified or pushed.

## Article findings

- **CSI:** reviewed framework, country profiles, business-case assumptions, source notes, and limited code excerpt. No edits needed.
- **S-Mobile:** reviewed reproduced sample sizes, discrimination, calibration, decile concentration, and intervention caveat. No edits needed.
- **FiTech:** reviewed grouped model, CLV accounting, offer optimization, and missing second-round data note. No edits needed.
- **Pentathlon:** reviewed two-stage predictions and policy-value limitations. No edits needed.
- **Creative Gaming:** corrected the fixed 25% targeting comparison. Notebook Part I used a cumulative top-quarter incremental-response count but scaled it by 30,000/9,000, and omitted ad cost. Part II consistently uses the whole rollout scale of 120,000/9,000, then subtracts targeted users × $1.50. Fixed-depth net projections are $32,065.48 for logistic propensity and $45,907.76 for logistic uplift, a $13,842.28 difference. Existing optimal-depth figures remain consistent. Added holdout-selection caveat.
- **Intuit:** separated projected profit from observed performance, clarified the raw-score threshold and absence of a no-mail control, and softened unsupported geographic inference.
- **Tuango:** replaced incorrect Polars/pyrsm response-model snippets with the pandas/statsmodels workflow found in the source notebook. Distinguished retrospective policy accounting from a separately randomized targeting rollout and clarified the assumed economic cost. Refit the source model and reproduced the 174,126-user selection and 887,423 RMB retrospective result. Also documented the selected-buyer order-size assumption behind the 810,139 RMB forecast; holding the overall buyer mean fixed instead gives 792,885 RMB. The source-specific forecast was reproduced separately.
- **A/B testing:** corrected percentage-point interpretation and clarified sampling/error-rate assumptions.
- **Minimum wage:** aligned the plot with stores observed in both waves, fixed time ordering, and extended its y-axis so the counterfactual and DiD arrow are visible. Explained why the wage-reporting restriction yields a different regression estimate. Clarified the untestable pre-trend assumption with one pre-policy wave.
- **Poisson:** separated the adjusted customer association from a causal claim and stated the model-based variance assumption.
- **MaxDiff:** identified the sequential best-then-worst specification, hypothetical choice shares, and limits of a single-chain uncertainty analysis.

The three older Python articles now reuse the existing scoped code-block styling for readability in both themes.

## Validation

- Rendered Work, the new finance article, all seven revised older articles, and regenerated the R analyses and corrected DiD figure successfully.
- Local resource check: 17 pages and 979 references, matching resume copies, CNAME, and `.nojekyll`.
- Browser review: all twelve Work articles and Work at desktop/mobile widths in light/dark themes; checked page overflow, images, JavaScript errors, and TOC anchors. The new collections contain 2 and 10 cards, with CSI and Finance first.
- Finance illustrations: all three application screenshots inspected using synthetic data; diagram theme variants and code blocks checked. Initial automated screenshot checks were adjusted to wait for lazy images to decode.
- No push or deployment. Preview served from `docs` on localhost port 4201.
