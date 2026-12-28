---
title: Flora’s Garden
category: Serious game
summary: Help a thirsty deer by restoring a polluted waterfall, then follow a single animal through a simulated ecosystem.
period: Sep 2025 – Mar 2026
role: Developer
order: 1
tags: [Unity, 'C#', Yarn Spinner, NavMesh]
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
    - { start: 75, title: Ecosystem }
    - { start: 116, title: Engineering }
---

Flora turns food scraps into compost and grows mushrooms to climb the falls. I designed the game’s architecture and integrated its assets. I used ScriptableObjects so designers could change items without editing code, added speech bubbles to Yarn Spinner and preloaded scenes in the background.

In the simulation, you can follow one sheep to water, then zoom out to see how adding wolves affects the herd. In the genetics lab, you can adjust the mutation rate and compare a lamb’s speed with each parent’s.

At 20× speed, the simulation struggled to keep up. I limited food searches to nearby grid cells and gave the simulation more time per frame when it fell behind. In one 10-second comparison with 200 animals, the backlog fell from 19.54 to 0.055 seconds of simulated time. The 95th percentile frame time rose by about 1 ms.
