---
title: Self-adaptive resource controller for Kubernetes
summary: A MAPE-K control loop that watches p99 latency and automatically adjusts the CPU and memory limits of Kubernetes deployments.
tags: [Kubernetes, cloud, DevOps]
stack: [Java 21, Maven, Kubernetes Java client, Prometheus, Istio, H2, Docker, Docker Compose]
links:
  - label: Code
    href: https://github.com/YacineSteeve/insa-5a-sdci-gc
cover: /projects/sdci-mape-k.svg
featured: false
draft: false
order: 40
i18n:
  fr:
    title: Contrôleur auto-adaptatif de ressources pour Kubernetes
    summary: Une boucle de contrôle MAPE-K qui surveille la latence p99 et ajuste automatiquement les limites CPU et mémoire des déploiements Kubernetes.
---

A team project from my fifth year at INSA Toulouse: a controller that manages the resource limits
of Kubernetes deployments on its own, following the classic **MAPE-K** architecture.

## The loop

- **Monitor**: reads the **99th-percentile latency** of the target services from **Prometheus**,
  using the metrics exposed by **Istio**.
- **Analyze**: computes the latency **trend with a linear regression** and detects symptoms such
  as high latency.
- **Plan**: decides whether to **scale up or scale down** the resources.
- **Execute**: applies the new **CPU and RAM limits** by patching the deployments through the
  **Kubernetes API**.
- **Knowledge**: keeps the history of metrics and the shared state in an **embedded H2 database**.

## Running it

The controller is a **Java 21** application built with **Maven**, packaged with **Docker** and
started with **Docker Compose** next to the cluster's kubeconfig.
