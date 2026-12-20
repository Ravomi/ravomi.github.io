"""Render the GitHub Pages documentation with Python-Markdown."""
from html import escape
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent
SECTIONS = {
    "Overview": {
        "index": "Documentation",
        "start": "Mio UI Engine",
        "new-project": "RavomIO CLI",
    },
    "Guides": {
        "installation": "Installation",
        "simulation-and-deploy": "Preview, Sim & Deploy",
    },
    "Reference": {
        "cli": "CLI Reference",
        "contribute": "Contributing",
    },
}


def render(name, label):
    text = (ROOT / "content" / f"{name}.md").read_text()
    engine = markdown.Markdown(extensions=["fenced_code", "tables", "toc"])
    body = engine.convert(text)
    nav = []
    for heading, links in SECTIONS.items():
        items = []
        for slug, title in links.items():
            current = ' aria-current="page"' if slug == name else ""
            items.append(f'<li><a href="{slug}.html"{current}>{escape(title)}</a></li>')
        nav.append(f"<h2>{escape(heading)}</h2><ul>{''.join(items)}</ul>")
    output = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(label)} · Ravomi</title>
<link rel="icon" href="../icon.png">
<link rel="stylesheet" href="../style.css?v=10">
<script src="../theme.js?v=4" defer></script>
</head>
<body>
<header class="docs-page-header">
  <a href="../" class="brand"><img src="../icon.png" width="26" height="26" alt="">Ravomi</a>
  <nav aria-label="Main navigation">
    <a href="index.html" aria-current="true">Docs</a>
    <a href="../#budgets">Budgets</a>
    <a href="../#architecture">Architecture</a>
    <a href="../#start">CLI Score</a>
    <a href="https://github.com/Ravomi/Mio">Mio</a>
    <a href="https://github.com/Ravomi/RavomIO">RavomIO</a>
    <button id="theme" type="button" hidden><svg class="ui-icon" aria-hidden="true" focusable="false"><use href="../icons.svg?v=1#moon"></use></svg><span>Ink dark</span></button>
  </nav>
</header>
<div class="docs-staff-bar" aria-hidden="true"></div>
<main class="docs-layout">
  <aside><nav class="docs-nav" aria-label="Documentation">{''.join(nav)}</nav></aside>
  <article class="docs-content">{body}</article>
</main>
<footer>
  <nav class="footer-links" aria-label="Footer navigation">
    <a href="../">Ravomi</a>
    <a href="index.html">Docs</a>
    <a href="start.html">Mio Engine</a>
    <a href="new-project.html">RavomIO CLI</a>
    <a href="cli.html">CLI Reference</a>
    <a href="https://github.com/Ravomi">GitHub</a>
  </nav>
  <p class="footer-note">Mio &amp; RavomIO · Apache-2.0</p>
</footer>
</body>
</html>
"""
    (ROOT / "docs" / f"{name}.html").write_text(output)


if __name__ == "__main__":
    (ROOT / "docs").mkdir(exist_ok=True)
    for section in SECTIONS.values():
        for slug, title in section.items():
            render(slug, title)
