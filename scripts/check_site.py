"""Check the rendered site's local resources and public resume before deployment."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.references = []
        self.ids = set()
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        for attribute in ("href", "src", "data", "poster"):
            if attribute in attrs:
                self.references.append(attrs[attribute])


root = Path(__file__).resolve().parents[1]
docs = root / "docs"
pages = {p.resolve(): Page(p.read_text()) for p in docs.rglob("*.html")}
errors = []
references = 0

if not pages:
    errors.append("No HTML pages found; run quarto render first.")

for local_only in ("local", "_design", "documentation", "CODEX_WEBSITE_REFRESH_PLAN_v2.md"):
    if (docs / local_only).exists():
        errors.append(f"Non-site material included in publish output: {local_only}")

for source, page in pages.items():
    for reference in page.references:
        url = urlsplit(reference)
        if url.scheme or url.netloc or reference.startswith("#") and not url.fragment:
            continue
        if url.path.startswith("/"):
            target = docs / unquote(url.path.lstrip("/"))
        else:
            target = source.parent / unquote(url.path) if url.path else source
        if target.is_dir():
            target /= "index.html"
        target = target.resolve()
        references += 1
        if not target.exists():
            errors.append(f"{source.relative_to(docs)}: missing {reference}")
        elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
            errors.append(f"{source.relative_to(docs)}: missing anchor {reference}")

canonical = root / "files/Kelun_Wang_Resume.pdf"
if not canonical.is_file() or not canonical.read_bytes().startswith(b"%PDF-"):
    errors.append("Canonical resume is missing or is not a PDF.")
else:
    for path in (root / "files/resume.pdf", docs / "files/resume.pdf", docs / "files/Kelun_Wang_Resume.pdf"):
        if not path.is_file() or path.read_bytes() != canonical.read_bytes():
            errors.append(f"Resume mismatch: {path.relative_to(root)}")

for directory in (root, docs):
    cname = directory / "CNAME"
    if not cname.exists() or cname.read_text().strip() != "kelunwang.com":
        errors.append(f"Missing or incorrect CNAME: {directory}")
    if not (directory / ".nojekyll").exists():
        errors.append(f"Missing .nojekyll: {directory}")

if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)
print(f"PASS: {len(pages)} pages, {references} local references, matching resume copies, CNAME and .nojekyll.")
