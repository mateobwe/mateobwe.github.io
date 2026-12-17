---
title: 'FirePulse: wildfire detection engine'
summary: The detection engine of FirePulse, a team platform for fire stations — YOLO segmentation of fires on satellite GeoTIFF images, served by a FastAPI service with continuous deployment.
date: 2026-01-01 # month precision: January 2026
tags: [ML, computer vision, DevOps]
stack: [Python, Ultralytics YOLO, rasterio, FastAPI, APScheduler, CodeCarbon, Docker, GitHub Actions, Jenkins]
links:
  - label: Detection engine
    href: https://github.com/insa-resq/firepulse-detection-engine
  - label: insa-resq organisation
    href: https://github.com/insa-resq
cover: /projects/firepulse-fire-mask.png
coverAlt: 'A night-time VIIRS satellite image with fire areas boxed in green, next to the matching fire mask.'
featured: true
draft: false
order: 20
i18n:
  fr:
    title: "FirePulse : moteur de détection d'incendies"
    summary: Le moteur de détection de FirePulse, une plateforme d'équipe pour les casernes de pompiers — segmentation des feux par YOLO sur des images satellite GeoTIFF, servie par une API FastAPI en déploiement continu.
---

FirePulse is a team project from my fifth year at INSA Toulouse. Our team built the whole platform:
a TypeScript interface, a Java API, a planning engine for fire stations, the databases, and the
detection engine. **I was responsible for the detection engine.**

## Detecting fires

- **Segmentation with YOLO** (Ultralytics) on satellite **GeoTIFF** images, read with rasterio.
- For each image, the engine returns whether there is a fire, the **confidence**, a **severity**
  level and the fire **polygons**. Severity combines the model's confidence with the burning
  area measured from the polygons.
- The model went through successive iterations, from **v1 to v15**, and the carbon footprint
  of the training runs was tracked with **CodeCarbon**.

## Serving it

- A **FastAPI** service with a `/run-detection` endpoint (upload a GeoTIFF, get the result and,
  when there is a fire, an alert sent to the platform) and a **health check**.
- **Scheduled simulated alerts** with APScheduler: at a fixed interval, the engine runs detection
  on a random test image known to contain fire and sends the resulting alert to the platform.

## MLOps / DevOps

- A multi-stage **Docker** image.
- **GitHub Actions** CI that builds the image and publishes it to the **GitHub Container
  Registry**, then triggers the deployment.
- **Continuous deployment with Jenkins** and **docker compose**: the service runs with a health
  check and a rollback-on-failure update policy.
