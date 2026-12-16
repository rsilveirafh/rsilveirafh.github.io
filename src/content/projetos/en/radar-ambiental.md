---
nome: "Environmental radar"
tipo: "product in testing"
frente: software
resumo: "A daily bot that finds environmental consulting tenders, terms of reference and grant calls, and only speaks up when there is something new."
stack: ["Python", "pandas", "GitHub Actions", "Cloudflare D1", "Telegram"]
numeros:
  - { valor: "daily", rotulo: "at 6 a.m., on its own" }
ordem: 7.4
destaque: false
---

Small consultancies miss tenders because nobody has time to follow them. Every day, the radar downloads the contracts published on Brazil's national public procurement portal (PNCP) and filters the environmental services: fauna, flora, licensing, restoration of degraded land.

It also follows terms of reference from NGOs, funds and international organizations, which never go through the PNCP, and innovation grant calls. The alert arrives on Telegram only when something new shows up.

The code is private. Today the radar works for me; the version for other consultancies is in testing.
