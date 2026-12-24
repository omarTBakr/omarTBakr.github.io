# Project pictures

The 3D project pictures on the site are Blender scenes written in Python
(made with Blender 4.5, Cycles). One file per picture:

| Scene | Picture in `img/` |
|---|---|
| `notebookllm.py` | `notebookllm-3d.webp` |
| `legal.py` | `legal-review.webp` |
| `inbox.py` | `inbox-agent-3d.webp` |
| `volleyball.py` | `volleyball-3d.webp` |
| `fraud.py` | `fraud-3d.webp` |
| `taxi.py` | `nyc-taxi-3d.webp` |

`lib.py` holds the shared shapes, lights and camera. `assets/` holds the real
content shown in the scenes: NotebookLLM-minus screens from its demo recording,
and `taxi.npy`, a grid of taxi pickups counted from the trip data. The Basir
picture comes from the Basir project, not from here.

```bash
./render.sh notebookllm 40 900      # quick preview
./render.sh notebookllm 400 1920    # final
magick out/notebookllm.png -resize 1440x -quality 88 ../img/notebookllm-3d.webp
```

Set `BLENDER` if Blender is not on your `PATH`.
