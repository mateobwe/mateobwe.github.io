---
title: 'Sound Quest: a voice-only game for visually impaired players'
summary: Research initiation project — a turn-based RPG played entirely by voice and offline. I built the text-to-speech, choosing Piper after benchmarking four engines.
date: 2025-05-01 # month precision: May 2025
tags: [accessibility, speech AI]
stack: [Python, Piper, Vosk, pygame, NetworkX]
links:
  - label: Code
    href: https://github.com/YacineSteeve/insa-4a-pir
# Research paper: absolute URL, or a PDF placed in public/projects/ (e.g. /projects/pir-paper.pdf).
# Empty = no link shown.
paper: ''
cover: /projects/pir-tts-benchmark.png
coverAlt: 'Bar chart of average processing time per sentence: xTTS on CPU 15.26 s, on 4× NVIDIA P400 8.13 s, on Colab T4 2.08 s and 2.33 s, Piper on CPU 0.74 s; a line shows the real-time factor.'
featured: true
draft: false
order: 30
i18n:
  fr:
    title: 'Sound Quest : un jeu vocal pour joueurs malvoyants'
    summary: Projet d'initiation à la recherche — un RPG au tour par tour jouable entièrement à la voix et hors ligne. J'ai conçu la synthèse vocale, en retenant Piper après avoir comparé quatre moteurs.
---

A research initiation project (PIR) from my fourth year at INSA Toulouse, carried out by a team
of seven: *Integrating audio description and AI in video game development for visually impaired
people*.

## The game

- A **turn-based RPG** that can be played **entirely by voice**, and **fully offline**.
- **Speech recognition** with **Vosk** (French model).
- A **keyword-based intent engine** that understands actions and places, and **handles negation**:
  "je ne veux pas…" cancels the action instead of triggering it.
- The **world map is modelled as a graph** of places and roads, so every place stays reachable.
- **Sound design**: background ambiance per place, movement sounds, and combat sounds that depend on the enemy.

Early on, we prepared a survey for visually impaired players and sent it through two French
organisations, **ASEI** and **UCRM**.

## My part: text-to-speech

The game speaks every piece of information, so speech synthesis had to be **offline, fast enough
for real time on modest hardware, and offer many voices**. I compared:

- **Coqui TTS / Tacotron2**, trained on French data: voices too robotic and too slow for real time.
- **xTTSv2**: impressive quality, but **15.26 s per sentence on CPU**; also tested on a multi-GPU
  server and on **Google Colab T4** GPUs, still not fast enough.
- **Mimic3**: fast, but very few voices.
- **Piper**, which I chose: **0.74 s per sentence on CPU**, about **20× faster than xTTSv2 on
  CPU**, with **more than 30 French voices**.

To get even more voices without loading more models, I adjusted **pitch and tempo**: that is how
the in-game AI companion gets its robotic voice.
