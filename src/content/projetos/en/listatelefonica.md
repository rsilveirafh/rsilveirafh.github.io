---
nome: "listatelefonica"
tipo: "live product"
frente: software
resumo: "Service recommendations from a neighborhood WhatsApp group become a contact book by trade, without exposing any resident."
stack: ["Python", "Cloudflare Pages", "Cloudflare D1", "Workers AI", "JavaScript"]
links:
  - { rotulo: "Website (in Portuguese)", url: "https://listatelefonica.online" }
numeros:
  - { valor: "14.4k", rotulo: "messages in the first group" }
  - { valor: "432", rotulo: "excerpts with a recommendation" }
ordem: 7.2
destaque: false
---

Every neighborhood group asks the same question: "does anyone know an electrician?". The answers get lost in the chat. listatelefonica reads the exported conversation and builds a flip-through book of the recommended providers, by trade.

Privacy comes before the AI. Names and phone numbers become codes on my own machine, and only the anonymized text goes to the model that extracts the recommendations; the codes turn back into contacts locally, and the group's admins review a preview before anything is published. No resident appears: who recommended is just a count, and paying never changes the order or the recommendations.

The code is private; the site is live.
