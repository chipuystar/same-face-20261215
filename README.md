# Same Face Formula

![make.fun](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)
![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/chipuystar/same-face-20261215/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/chipuystar/same-face-20261215/reward.svg)

Entry for the make.fun bounty [One Formula, Same Face: A Reusable AI Image Recipe](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631).

A reusable AI image formula that locks one named character's face, the style, and the light across scenes: a prompt template with named slots and defaults (pose, wardrobe, camera, scene), the same example character in three scenes, and a pass/fail quality checklist for likeness drift, light mismatch, and palette creep.

Run it with Node 22:

```sh
node main.ts
```

It validates the formula (length, required locks, slots, scenes, checklist) and writes it to `/output/entry.txt`.
