---
nome: "Deforestation in the Legal Amazon"
tipo: "environmental data science"
frente: ponte
resumo: "Nineteen years of deforestation in the 772 municipalities of the Brazilian Legal Amazon: profiles, prediction and the effect of the federal priority list, in a dashboard told as a story."
stack: ["R", "ranger", "fixest", "sf", "Shiny", "d3", "Posit Connect Cloud"]
links:
  - { rotulo: "Live dashboard (in Portuguese)", url: "https://rsilveirafh.github.io/desmatamento/" }
  - { rotulo: "GitHub", url: "https://github.com/rsilveirafh/desmatamento-amazonia" }
numeros:
  - { valor: "772", rotulo: "municipalities" }
  - { valor: "2008–2026", rotulo: "annual PRODES series" }
  - { valor: "0.981 × 0.978", rotulo: "AUC of the model against the simple rule" }
imagens:
  - { arquivo: "capa.jpg", legenda: "The story's cover: accumulated deforestation per municipality." }
  - { arquivo: "sala.jpg", legenda: "The monitoring room: the map year by year, the timeline and the top ten." }
  - { arquivo: "ficha.jpg", legenda: "Each municipality's profile: PRODES series, MapBiomas land use and hospital admissions." }
  - { arquivo: "lista.jpg", legenda: "The priority list: a 37% drop that vanishes against municipalities with the same trajectory." }
ordem: 19
destaque: true
---

I put together public data (PRODES/INPE, MapBiomas, DATASUS and IBGE) to answer three questions about the municipalities of the Legal Amazon.

**What kinds of municipality are there?** Clustering on land use, vegetation loss, GDP, population and respiratory hospital admissions yields three profiles: cattle ranching, agriculture and conserved forest.

**Can we predict which ones will be in the top 10% of deforestation next year?** A random forest with spatial and temporal validation reaches an AUC of 0.981, but the rule "whoever cleared a lot this year clears a lot next year" reaches 0.978. Deforestation is highly persistent, and the comparison with the simple rule is the finding.

**Did the Ministry of Environment's priority list reduce deforestation?** Against every municipality that never entered, the drop is 37%. The event study shows the list picks municipalities right after a peak; matching each one with another of the same trajectory, the effect disappears (+6%, 95% interval from −16% to +32%).

The dashboard has two parts: a story with the results and a monitoring room with the map year by year and a profile for each municipality. Everything in R, from downloading the data to the dashboard; the charts are drawn with d3.
