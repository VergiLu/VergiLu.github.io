---
title: Building Archive Vol. 01
summary: Design and implementation notes from the first release of the archive.
date: 2026-12-08
tag: Site engineering
---

The home screen gives each archive section a fixed position. The research index uses a compact publication layout, project descriptions have their own workspace, and education and project roles appear on a dated timeline.

Astro turns the Markdown source into individual static pages. Project selection, optional sound and motion build on top of these pages. A direct link still opens the relevant entry, and the project descriptions can be read with JavaScript disabled.
