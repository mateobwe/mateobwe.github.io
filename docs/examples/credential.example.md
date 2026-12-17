---
# Copy to src/content/credentials/<slug>.md
title: Name of the badge / certificate   # required
issuer: Who issued it                     # required
issuedOn: 2026-01-31                      # required when status is "obtained"
type: badge                               # badge | certificate | award
verifyUrl: https://www.credly.com/...     # optional, public verification link
image: /credentials/my-badge.png          # optional, file in public/credentials/
file: /credentials/my-certificate.pdf     # optional, downloadable file in public/credentials/
status: obtained                          # obtained | upcoming (upcoming shows a "coming soon" slot)
order: 50                                 # lower = shown first
---
