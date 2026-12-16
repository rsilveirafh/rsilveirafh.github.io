---
nome: "Partitura sem tablatura"
tipo: "ferramenta web"
frente: software
resumo: "Página que tira a tablatura de um PDF de partitura e devolve só a partitura, tudo no navegador."
stack: ["JavaScript", "pdf.js", "Canvas", "GitHub Pages"]
links:
  - { rotulo: "Usar", url: "https://rsilveirafh.github.io/partitura-sem-tab/" }
  - { rotulo: "GitHub", url: "https://github.com/rsilveirafh/partitura-sem-tab" }
ordem: 10.8
destaque: false
---

Fiz para um amigo que toca violão de 7 cordas e lê partitura, mas recebe arquivos com partitura e tablatura juntas.

A página não tenta entender a música: trata cada página do PDF como imagem e procura um padrão geométrico. Acha as linhas horizontais longas, separa a pauta (cinco linhas próximas) da tablatura (o grupo logo abaixo, mais espaçado) e guarda tudo até pouco antes da tablatura. Cifras, números de compasso e textos continuam. O PDF não é enviado para lugar nenhum.
