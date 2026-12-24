# Titans with a skeleton

Finished figures for the battles in `docs/TITANS.md`. No build copies this folder, so nothing here goes online until a page asks for it.

| File | What |
|---|---|
| `<name>.glb` | About 58,000 triangles, 6 MB, for a computer |
| `<name>_phone.glb` | About 20,000 triangles, 2.5 MB. Same joints, same movements, same places |
| `<name>.json` | Measured numbers for the rules. See below |

Metres, y up, the figure looks along +z, the feet stand at height 0. The skeleton is the human one that the mage uses (65 bones). Each foot keeps to the ground, so set the speed in the game to `walk.metresPerSecond`.

`<name>.json`:

- `movements`: name and length in seconds.
- `arm`, `body`, `leg`: places to stand or climb. `at` is a point **in the space of the bone** `bone`. World place = matrix of the bone x `at`. So the place moves with every movement. `width` and `depth` (where they are given) say how many metres around it are about level; `heightInIdle` is only for orientation. The left side is the mirror of the right side: the same place on the bone with `_l`, but measure it again before you use it.
- `strike`: parts that can be struck: `centre` in the space of the bone, and `radius`.
- `moments`: what the rules need from the special movements, in seconds from the start and in metres from the feet:
  - `fist_down` (5 s): `highest` (the warning), `hitsGround`, `staysUntil` (the fist lies on the ground and can be struck), `place` and `radius` of the fist on the ground.
  - `sit_down` (7.2 s, plays once) ends in `seated` (6 s, repeats): `highest` point of him, and the best place to stand on each shoulder.
  - `bow_down` (3.4 s), `bow_hold` (4 s, repeats), `bow_up` (3.4 s), only the dark titan: which shoulder is low, and the best place to land on it.
- `walk`: speed at which the feet do not slide, length of a step, height of a lifted foot.

Made by the asset library (`asset-library/` on the owner's computer, `tools/game.sh` and `tools/places.py`). Do not edit the files by hand.
- `pieces`: names of meshes that can break off (only the dark titan: `tower_l`, `tower_r`, `gargoyle_l`, `gargoyle_r`). Each is a skinned mesh of its own on the same skeleton. To break one: hide it, and let a copy fall. The place under it and the piece itself are closed with stone.

Known: `kneel` starts low, and `sit_down`, `bow_down` and `fist_down` start from standing straight, so blend into them for about 0.4 s. In `attack_combo` a foot goes up to 2.3 m into the ground for a moment. The loincloth hangs into the ground when he sits.
