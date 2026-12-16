---
nome: "Score without tablature"
tipo: "web tool"
frente: software
resumo: "A page that strips the tablature from a sheet music PDF and returns just the staff, all in the browser."
stack: ["JavaScript", "pdf.js", "Canvas", "GitHub Pages"]
links:
  - { rotulo: "Use it (in Portuguese)", url: "https://rsilveirafh.github.io/partitura-sem-tab/" }
  - { rotulo: "GitHub", url: "https://github.com/rsilveirafh/partitura-sem-tab" }
ordem: 10.8
destaque: false
---

I built it for a friend who plays the seven-string guitar and reads standard notation, but keeps getting files with staff and tablature together.

The page does not try to understand the music: it treats each PDF page as an image and looks for a geometric pattern. It finds the long horizontal lines, tells the staff (five close lines) from the tablature (the group right below, more widely spaced) and keeps everything down to just above the tablature. Chord symbols, bar numbers and text stay. The PDF is never uploaded anywhere.
