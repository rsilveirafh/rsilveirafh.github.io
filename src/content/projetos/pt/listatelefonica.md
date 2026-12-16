---
nome: "listatelefonica"
tipo: "produto no ar"
frente: software
resumo: "As indicações de serviço do grupo de WhatsApp do bairro viram um livro de contatos por ramo, sem expor nenhum morador."
stack: ["Python", "Cloudflare Pages", "Cloudflare D1", "Workers AI", "JavaScript"]
links:
  - { rotulo: "Site", url: "https://listatelefonica.online" }
numeros:
  - { valor: "14,4 mil", rotulo: "mensagens no primeiro grupo" }
  - { valor: "432", rotulo: "trechos com indicação" }
ordem: 7.2
destaque: false
---

Todo grupo de bairro tem a mesma pergunta: "alguém conhece um eletricista?". As respostas se perdem no meio da conversa. A listatelefonica lê a conversa exportada e monta um livro folheável com os prestadores indicados, separados por ramo.

A privacidade vem antes da IA. Nomes e telefones viram códigos na minha máquina, e só o texto anonimizado vai para o modelo que extrai as indicações; os códigos voltam a ser contatos localmente, e os administradores do grupo revisam a prévia antes de publicar. Nenhum morador aparece: quem indicou vira só uma contagem, e pagar nunca muda a ordem nem as indicações.

O código é privado; o site está no ar.
