---
nome: "Desmatamento na Amazônia Legal"
tipo: "ciência de dados ambiental"
frente: ponte
resumo: "Dezenove anos de desmatamento nos 772 municípios da Amazônia Legal: perfis, previsão e o efeito da lista de prioritários do MMA, num painel em forma de reportagem."
stack: ["R", "ranger", "fixest", "sf", "Shiny", "d3", "Posit Connect Cloud"]
links:
  - { rotulo: "Painel ao vivo", url: "https://rsilveirafh.github.io/desmatamento/" }
  - { rotulo: "GitHub", url: "https://github.com/rsilveirafh/desmatamento-amazonia" }
numeros:
  - { valor: "772", rotulo: "municípios" }
  - { valor: "2008–2026", rotulo: "série anual do PRODES" }
  - { valor: "0,981 × 0,978", rotulo: "AUC do modelo contra a regra simples" }
imagens:
  - { arquivo: "capa.jpg", legenda: "A capa da reportagem: o desmatamento acumulado de cada município." }
  - { arquivo: "sala.jpg", legenda: "A sala de monitoramento: o mapa ano a ano, a linha do tempo e os dez que mais derrubaram." }
  - { arquivo: "ficha.jpg", legenda: "A ficha de cada município: série do PRODES, uso da terra do MapBiomas e internações do SUS." }
  - { arquivo: "lista.jpg", legenda: "A lista de prioritários: a queda de 37% some quando a comparação é com municípios de mesma trajetória." }
ordem: 19
destaque: true
---

Juntei dados públicos (PRODES/INPE, MapBiomas, DATASUS e IBGE) para responder três perguntas sobre os municípios da Amazônia Legal.

**Que tipos de município existem?** Um agrupamento por uso da terra, perda de vegetação, PIB, população e internações por doenças respiratórias separa três perfis: pecuária, agricultura e floresta conservada.

**Dá para prever quem vai estar entre os 10% que mais desmatam no ano seguinte?** Um random forest com validação espacial e no tempo chega a AUC de 0,981, mas a regra "quem desmatou muito este ano desmata muito no próximo" chega a 0,978. O desmatamento é muito persistente, e a comparação com a regra simples é o resultado.

**A lista de municípios prioritários do MMA reduziu o desmatamento?** Contra todos os que nunca entraram, a queda é de 37%. O estudo de evento mostra que a lista escolhe quem acabou de ter um pico; comparando cada município com outro de mesma trajetória, o efeito some (+6%, intervalo de 95% de −16% a +32%).

O painel tem duas partes: uma reportagem com os resultados e uma sala de monitoramento, com o mapa ano a ano e uma ficha para cada município. Tudo em R, do download dos dados ao painel; os gráficos são desenhados com d3.
