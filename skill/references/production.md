# PhotoCraft workflow

Use PhotoCraft to make design decisions in editable layers. A final file conversion alone does not qualify. Prefer an available PhotoCraft connection after checking the document, or use its bundled CLI in a fresh working directory. If unavailable, report the blocker and keep concepts provisional. Never change global permissions to obtain access.

This tested macOS example verifies shape editing and proof export. Substitute the actual geometry and unique filenames for production.

```sh
p=/Applications/PhotoCraft.app/Contents/MacOS/photocraft-cli
"$p" commands shape.create
"$p" run --new '{"width":64,"height":64,"background":"#ffffff"}' --cmd shape.create --params '{"kind":"ellipse","rect":[12,12,40,40],"fill":"#000000","name":"Proof"}' --out proof.pcraft
"$p" run proof.pcraft --cmd shape.info --out proof.png
```

- Use named shapes, path knots and Boolean subtraction for intentional counters. Preserve editable type. Reopen the .pcraft and inspect paths and layers. Inspect the rendered PNG independently.
- Remove redundant nodes, kinks and accidental overlaps. Place anchors at useful extrema with aligned handles across smooth joins. Unify terminals and apparent weight. Compare circles and points with flats, allowing slight overshoot where they look short. Center by visual mass. Judge pairs such as AV and To by the spaces between letters.
- For SVG precision use OpenPencil, Figma, Illustrator, Affinity, Inkscape or direct SVG paths as available. Compare the rendered vector with the approved PhotoCraft silhouette and counters. Keep a live-type source and an outlined distribution copy when licensing permits. Avoid embedded raster substitutes.

## Compare like with like

Give each idea the same ink, available area, background and quality of finish. Equalize apparent size by eye. Keep an unmodified version alongside custom lettering. Use `commands type.create` and `commands type.info` to check local parameters, actual face and bounds. Inspect custom joins in outline view and at normal size. Look for clipped dots, doubled edges, cramped gaps, unintended arrows and collisions. Proof final paths again after outlining. Keep only useful comparisons and requested deliverables.

## Proof matrix

1. Where a standalone symbol is needed, render it at **16, 24, 32, 64 and 512 px** in each of black on white, white on black and a single tint on a contrasting field. View at 1:1 without labels, then enlarged. Look for closed gaps, fuzzy stems, merged shapes and vanished details. Revise the small-size cut if needed. Test wordmarks at real reading widths. Inspect a large display proof and a flat one-ink emboss simulation. Identify simulations explicitly.
2. Mirror and rotate to expose imbalance. Compare unlabeled equal-size silhouettes with real competitors in shuffled order. Ask an independent viewer without the rationale what they saw, then what they recall or can redraw after a delay. Record confusion verbatim. If unavailable, mark recall unverified.
3. For app icons, preview squircle, rounded-square and circle masks. Check edge clearance and optical center. Verify actual favicon tabs, app launchers and light/dark themes where applicable. Keep platform masks separate. Check current target documentation before packaging. For iOS/macOS inspect the 1024 px source and system appearances. For Windows check at least 16/24/32/48/256 px assets. Proofs alone are not an installation test.
4. Record evidence per gate. **Simple** survives subtraction. **Memorable** retains an identifiable feature in recall. **Timeless** survives removal of trends. **Appropriate** fits the audience and promise without a strained explanation. **Versatile** holds up across required sizes, colors, media and lockups. Mark each pass, fail or untested. Rework failures and disclose missing checks.
