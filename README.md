<p align="center"><img src="branding/logo.png" alt="CyMyth" width="440"></p>

# CyMyth 1.1.0 — Creative Game Engine

A free, multilingual educational game-creation environment for children, educators and beginning game creators.

**Can a 10-year-old create a genuinely enjoyable game in CyMyth in 90 minutes?**

Created by Alexandros Kofteros, PhD. Published under the Cyprus Computer Museum; funded and hosted by Heron Digital Education & Mathisis.

[Website](https://cymyth.org/) · [Editor](https://cymyth.org/editor/) · [Learning resources](https://cymyth.org/learn/)

## Features

- Pixel-art game creation, scene editing and creative workshops.
- Four programming approaches: blocks (Spells), ready-made Behaviours, programming by example and GameTalk scripting.
- Platform movement, collectible objects, ladders, materials, inclined platforms and switch-controlled Magic Links.
- Sprite, background, story and music creation tools.
- English, Greek and Turkish interface options.

## Run and build

Open the standalone HTML in a modern browser, or use the official web editor. To rebuild from this repository, install Python 3.10+ and run:

```sh
python3 tools/build.py --verify
python3 tools/verify_source.py
```

The second command requires Node.js. Outputs are `dist/standalone/index.html` and `dist/web/editor/`. Optional asset-generation tools may require Pillow. Deploy the web edition with its matching source ZIP at `editor/source/CyMyth-v1.1.0-source.zip`.

Editable engine code is in `src/`; art inputs and generation recipes are in `art-source-review/`. See `docs/` for guides (some historical), and [release notes](docs/RELEASE-1.1.0-FROZEN.md) for limitations.

## Licensing and development

Engine: AGPL-3.0-only with [Game Content Exception](LICENSES/GAME-CONTENT-EXCEPTION.md). Original library assets: CC BY 4.0; original educational guides: CC BY-SA 4.0, within rights held. Official branding and independent user content are separately scoped. See [licence notice](LICENSES/NOTICE.md), [asset terms](ASSET-LICENSES.md), [brand policy](TRADEMARK.md) and [contribution guidance](CONTRIBUTING.md).

CyMyth is human-conceived, human-directed and AI-assisted. See [development declaration](AI-DEVELOPMENT.md) and [provenance statement](PROVENANCE.md).

## Citation

See `CITATION.cff`. Software DOI 10.5281/zenodo.25116226 is reserved; confirm activation before citing it as a published record.

## Release status

Publication candidate. Final release authorisation and gameplay/export regression remain outstanding. No claim of independent legal clearance is made.
