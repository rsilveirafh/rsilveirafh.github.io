---
nome: "Orelhão"
tipo: "applied AI"
frente: software
resumo: "Meeting and study assistant: live transcription on my own machine, answers drawn from my notes, and minutes at the end."
stack: ["Python", "whisper.cpp", "fastembed", "pywebview", "Claude Code"]
numeros:
  - { valor: "2", rotulo: "modes: meeting and study" }
  - { valor: "local", rotulo: "transcription, on the GPU" }
ordem: 9.5
destaque: false
---

The name honors the orelhão, the Brazilian public phone booth designed in 1971 by Chu Ming Silveira: a big ear that listens for you.

Transcription runs on the GPU (whisper.cpp), and the audio never leaves the machine. The microphone becomes "Me" and the computer's sound becomes "Others", in any meeting app. When I ask, it searches my notes for the passages closest to the conversation (keyword and semantic search, also local) and only those go to the model that answers.

In study mode it explains the last stretch of a lecture in plain Portuguese, even when the lecture is in English, and writes study notes at the end. Each session becomes a Markdown file with the minutes, the answers and the transcript. The code is private.
