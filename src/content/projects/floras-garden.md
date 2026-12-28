---
title: Flora’s Garden
category: Serious game
summary: Help a thirsty deer by restoring a polluted waterfall, then follow a single animal through a simulated ecosystem.
period: Sep 2025 – Mar 2026
role: Developer
order: 1
page: /projects/floras-garden/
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

I built the game’s architecture in Unity. ScriptableObjects let designers change items without editing code. I extended Yarn Spinner to put speech bubbles above the characters and loaded the next scene in the background.

At 20× speed, the ecosystem fell behind as animals searched for food. I limited each search to nearby grid cells and gave the simulation more time per frame whenever unfinished work piled up.
