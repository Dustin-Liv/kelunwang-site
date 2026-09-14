# Separate project pages and new business cases

Local branch: `work-pages-business-local`, based on `a184a9a`.
This update has not been pushed or deployed.

## Navigation and presentation

- `business-projects.qmd`: CSI, Kellen Finance Dashboard, Qualcomm valuation, and Bain Cup / Pagoda, in that order.
- `data-analysis.qmd`: the ten existing analytics cases, preserving their relative order.
- Both use the existing card grid, illustration treatment, colors, and responsive behavior.
- Every listed card and article now pairs a narrative title with a smaller, explicit project subtitle. Card-top keyword rows are removed; bottom project metadata remains.
- Homepage and resume links, navbar entries, and article return links point to the new collections.
- `portfolio.html` remains as a compatibility redirect to the business collection, with fallback links to both pages.
- Existing article bodies, contact design, and homepage imagery remain intact. The local-government-debt article remains accessible but is not added to either collection.

## Sources and new content

Qualcomm: [original PDF](https://drive.google.com/file/d/10aM0Ka0NJz0HbJdcmThrIY8Qivmyj3f8/view), a 12-page team valuation study dated 16 November 2023. Read all pages. The article reconstructs the cash-flow and valuation bridges, explains reinvestment, and adds a separately labeled sensitivity illustration.

The report contains inconsistencies in forecast-year prose, operating-value labeling, and capital definitions. The article follows reconciling numerical tables and explains the remaining issue: $51.040B and $29.459B are total assets and total liabilities, not equity and financial debt. These labels were checked against [Qualcomm's FY2023 Form 10-K](https://www.sec.gov/Archives/edgar/data/804328/000080432823000055/qcom-20230924.htm). The report's $151.52-per-share result is presented as historical arithmetic, not as a validated or updated target. No underlying valuation workbook was supplied.

Bain Cup: [original presentation](https://docs.google.com/presentation/d/1yOPgsSEROXOUlwdcXOq_1ZTB3JNww-16/edit), Team Lotso's 19-slide 2021 Pagoda growth-strategy submission. Read all slides. The article covers market context, the Fresh/Fashion/Fun framework, two store concepts, city selection, sourcing, membership, and pilot economics. Historical forecasts and proposed openings are distinguished from observed results. Pilot evaluation criteria are identified as retrospective additions.

Original PDF/PPTX files were downloaded and inspected outside the repository. The site includes redrawn SVG figures, source links, figure data, and an explanatory Python script. Code blocks in the two new articles are explicitly website reconstructions or extensions, not claims of original project code.

## Reproduction and validation

Generate the five charts in light and dark variants with:

```sh
python3 scripts/business/figures.py
quarto render
python3 scripts/check_site.py
```

Figure generation requires NumPy and Matplotlib. Source values and reconciliation assertions are included in the script.

Completed checks:

- Full Quarto build: 21 pages.
- Site checker: 1,215 local references, resume copies, CNAME, and `.nojekyll` passed.
- Browser checks at widths 390, 834, and 1440; light and dark themes at phone and desktop widths.
- Verified 4 business cards and 10 analytics cards, matching subtitles, removal of card keyword rows, collection links, homepage shortcuts, TOC anchors, images, and old Work redirect.
- No browser JavaScript errors, broken images, page overflow, or MathJax errors in the checked pages.
- Visually reviewed new figures and collection/homepage layouts.

## Local preview

The existing static preview serves the rendered `docs` directory at `http://127.0.0.1:4201`.

- `/business-projects.html`
- `/data-analysis.html`
- `/projects/qualcomm-valuation/index.html`
- `/projects/bain-cup-pagoda/index.html`

If the server has stopped, restart from the repository root:

```sh
python3 -m http.server 4201 --directory docs
```
