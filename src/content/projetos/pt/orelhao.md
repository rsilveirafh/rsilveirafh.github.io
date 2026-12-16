---
nome: "Orelhão"
tipo: "IA aplicada"
frente: software
resumo: "Assistente de reunião e estudo: transcreve ao vivo na minha máquina, responde com as minhas anotações e escreve a ata no fim."
stack: ["Python", "whisper.cpp", "fastembed", "pywebview", "Claude Code"]
numeros:
  - { valor: "2", rotulo: "modos: reunião e estudo" }
  - { valor: "local", rotulo: "transcrição, na placa de vídeo" }
ordem: 9.5
destaque: false
---

O nome homenageia o orelhão, o telefone público desenhado em 1971 por Chu Ming Silveira: uma orelha grande que fica ouvindo por você.

A transcrição roda na placa de vídeo (whisper.cpp), e o áudio não sai da máquina. O microfone vira "Eu" e o som do computador vira "Outros", em qualquer programa de reunião. Quando peço, ele busca nas minhas anotações os trechos mais parecidos com a conversa (busca por palavra e por significado, também local) e só eles vão para o modelo que responde.

No modo estudo, explica o trecho da aula em português simples, mesmo com a aula em inglês, e no fim escreve as notas. Cada sessão vira um arquivo Markdown com a ata, as respostas e a transcrição. O código é privado.
