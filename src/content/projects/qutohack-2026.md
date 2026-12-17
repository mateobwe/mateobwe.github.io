---
title: 'QuTOHack 2026: Witness My Entanglement!'
summary: Team 07's entry to IQM's challenge at QuTOHack 2026 — preparing and certifying multipartite entangled states on real IQM quantum computers.
date: 2026-12-11
tags: [quantum]
stack: [Python, Jupyter, Qiskit, iqm-client]
links:
  - label: Code & results
    href: https://github.com/mateobwe/qutohack-2026
cover: /projects/qutohack-2026-ghz20-parity.png
coverAlt: 'GHZ-20 on IQM Emerald: measured parity oscillation (raw and readout-mitigated points) against the ideal cos(20θ) curve.'
featured: true
draft: false
order: 10
i18n:
  fr:
    title: 'QuTOHack 2026 : Witness My Entanglement!'
    summary: Participation de l'équipe 07 au défi IQM de QuTOHack 2026 — préparer et certifier des états intriqués multipartites sur de vrais ordinateurs quantiques IQM.
---

QuTOHack 2026 was a quantum computing hackathon organised by **QubiTO** at **Politecnico di Torino**
on **11–13 December 2026**. As team 07, we took on IQM's challenge, *Witness My Entanglement!*

## Goal

We prepared multipartite entangled states — **GHZ, W, graph and cluster states** — on real IQM
quantum computers, and certified them with **entanglement witnesses** and the **Mermin** and
**Svetlichny** inequalities.

## Hardware

- **Lagrange Spark** (5 qubits) for the first part of the challenge.
- **IQM Resonance Garnet** (20 qubits) and **Emerald** (54 qubits) for the second part.
- A **digital twin** of the Spark, built from its calibration data, and a **simulator** for free
  dry runs before spending hardware time.

## Keeping the results honest

- No post-selection or heralding.
- The raw result is always reported. Readout-error mitigation only appears in separate
  "processed" rows, with the readout calibration measured in the same job.
- At least **10 independent runs** per result; the error bar is the standard deviation over runs.
- Negative controls alongside the entangled states.

## Highlight

On Emerald, we chose qubits with readout errors in mind, leaving out the ones whose readout,
measured in our own jobs, was poor. On the same machine and the same day, the **raw fidelity of
a 20-qubit GHZ state went from 0.470 to 0.569**.
