---
nome: "Radar ambiental"
tipo: "produto em teste"
frente: software
resumo: "Robô diário que acha licitações, termos de referência e editais de consultoria ambiental e avisa só quando há novidade."
stack: ["Python", "pandas", "GitHub Actions", "Cloudflare D1", "Telegram"]
numeros:
  - { valor: "diário", rotulo: "às 6h, sozinho" }
ordem: 7.4
destaque: false
---

Consultoria pequena perde edital porque não tem quem acompanhe. Todo dia, o radar baixa as contratações publicadas no Portal Nacional de Contratações Públicas (PNCP) e filtra o que é serviço ambiental: fauna, flora, licenciamento, recuperação de área degradada.

Também acompanha termos de referência de ONGs, fundos e organismos internacionais, que não passam pelo PNCP, e editais de fomento à inovação. O alerta chega pelo Telegram só quando aparece algo novo.

O código é privado. Hoje o radar trabalha para mim; a versão para outras consultorias está em teste.
