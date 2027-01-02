---
title: Flora’s Garden
category: Serious game
summary: Restore a waterfall for a thirsty deer, then dig a new channel to the sea and see where sheep can still cross the river.
period: Sep 2025 – Mar 2026
role: Developer
order: 1
page: /projects/floras-garden/
tags: [Unity, 'C#', Yarn Spinner, A*, NavMesh]
demo:
  label: Windows demo · May 2026
  url: https://github.com/VergiLu/Flora-garden#run
reel:
  poster: ../../assets/floras-garden.webp
  video: /floras-garden/walkthrough.mp4
  captions: /floras-garden/en.vtt
  duration: '02:43'
  chapters:
    - { start: 0, title: Adventure }
    - { start: 75, title: First habitat }
    - { start: 116, title: Engineering }
---

I built the story and simulation in Unity. A deer’s thirst drives the opening quest. In the simulation, the same need sends each animal looking for a bank it can reach.

Every tenth of a simulated second, I update the water before the animals move. A* searches the terrain over several frames. A NavMesh agent follows the route in short stretches, checking each one again as the river changes.
