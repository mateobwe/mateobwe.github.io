---
title: 'Is there a formula for a hit? Exploring 114,000 Spotify tracks'
summary: An exploratory data analysis in R of what makes a song popular on Spotify — cleaning a heavily duplicated dataset, then looking at artists, genres, audio features, remixes and titles.
date: 2026-01-01 # month precision: January 2026
tags: [data]
stack: [R, R Markdown, dplyr, tidyr, ggplot2, tidytext, ggwordcloud]
cover: /projects/spotify-popularity-by-genre.png
coverAlt: 'Box plots of Spotify popularity by simplified genre; Hip-Hop / RnB has the highest median.'
featured: false
draft: false
order: 50
i18n:
  fr:
    title: 'Existe-t-il une formule du tube ? Exploration de 114 000 morceaux Spotify'
    summary: Une analyse exploratoire en R de ce qui rend un morceau populaire sur Spotify — nettoyage d'un jeu de données très dupliqué, puis étude des artistes, genres, caractéristiques audio, remix et titres.
---

A project for the *Exploratory Data Analysis and Visualisation* course in my fifth year at INSA
Toulouse, done in a pair. The question: **is there a magic formula for a hit song?**

## The data

A Spotify dataset from Hugging Face with **114,000 tracks** across **114 genres** (1,000 per
genre): popularity score (0–100), genre, and audio features such as danceability, energy,
loudness, acousticness, instrumentalness, valence and tempo.

## Cleaning

Almost half of the rows were duplicates — **49,157** entries sharing the same artist and title,
because a song can appear under several genres or on several albums. We kept **one occurrence per
song**, the most popular one, which left **81,207 tracks**. Many of the removed duplicates had a
popularity of 0 and would have skewed the distributions.

## What we looked at

- The **artists** that appear most often among songs with a popularity above 70.
- **Popularity by genre**, after grouping the 114 genres into broader families (pop, rock,
  electronic, hip-hop / RnB, metal, jazz / blues…), with box plots and density curves.
- A **correlation heatmap** of the audio features and popularity.
- The **average audio profile** of very popular songs (popularity above 90) against the rest.
- **Remixes versus originals**, with violin and box plots.
- **Word clouds of song titles**, for all songs and for popular ones.

## Findings

- **Pop** and **Hip-Hop / RnB** tend to be the most popular genre families; metal and children's
  music the least.
- Popularity is positively correlated with **danceability** and **energy**, and negatively with
  **acousticness** and **instrumentalness**.
- Very popular songs all have a **very low instrumentalness**: they have sung lyrics.
- Remixes have a **lower median popularity** than originals, but many of them still reach high
  popularity.
- Among popular songs, titles with **featurings**, covers, and words like **"love"** and **"life"**
  come up most often.
