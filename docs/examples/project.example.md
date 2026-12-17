---
# Copy to src/content/projects/<slug>.md — the file name becomes the URL: /projects/<slug>/
title: My Project                 # required
summary: One sentence for cards.  # required
date: 2026-01-31                  # optional (YYYY-MM-DD) — leave out rather than guess
datePrecision: month              # optional: month (default, "Jan 2026") or year ("2026")
tags: [quantum, web]              # optional, free text
stack: [Python, Qiskit]           # optional, shown in mono
links:                            # optional, any number
  - label: Code
    href: https://github.com/you/repo
paper: ''                        # optional research paper / report (URL or /projects/x.pdf); empty = hidden
cover: /projects/my-project.png   # optional, file in public/projects/
featured: false                   # true = highlighted on the home page
draft: false                      # true = not published
order: 50                         # lower = shown first
i18n:                             # optional translations of title/summary
  fr:
    summary: Une phrase pour les cartes.
---

Markdown body = the project's detail page.
