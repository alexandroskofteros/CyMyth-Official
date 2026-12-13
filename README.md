
<p align="center">
  <img src="branding/logo.png" alt="CyMyth" width="440">
</p>

<h3 align="center">Small creators. Big adventures.</h3>

<p align="center">
  Create. Learn. Share.
</p>

<p align="center">
  <a href="https://doi.org/10.5281/zenodo.25116226">
    <img src="https://zenodo.org/badge/DOI/10.5281/zenodo.25116226.svg" alt="DOI">
  </a>
  <img src="https://img.shields.io/badge/version-1.1.0-purple" alt="Version">
  <img src="https://img.shields.io/badge/License-AGPL%20v3-blue" alt="License">
  <img src="https://img.shields.io/badge/languages-EN%20%7C%20EL%20%7C%20TR-orange" alt="Languages">
  <img src="https://img.shields.io/badge/education-10%2B-green" alt="Education">
</p>

# CyMyth 1.1.0 — Creative Game Engine

CyMyth is a free, open-source, multilingual educational game-creation environment designed for children, educators and beginning game creators.

It brings together programming, game design, digital art, animation, music and storytelling in an accessible creative environment.

The project is guided by a fundamental educational question:

> **Can a 10-year-old create a genuinely enjoyable game in CyMyth in 90 minutes?**

CyMyth is free to use, with no advertisements, subscriptions or monetisation.

**Created by Alexandros Kofteros, PhD.**  
Published under the Cyprus Computer Museum.  
Funded and hosted by Heron Digital Education & Mathisis.

[Official website](https://cymyth.org/) ·
[Launch the editor](https://cymyth.org/editor/) ·
[Learning resources](https://cymyth.org/learn/)

## Educational philosophy

CyMyth is based on the idea that children should not simply be consumers of digital games, but should also have opportunities to become their creators.

Inspired by constructionist learning, creative computing and computational thinking, CyMyth aims to reduce the technical barriers to game development while preserving opportunities for experimentation, problem-solving and creative expression.

Rather than requiring learners to master a programming language before creating something meaningful, CyMyth provides multiple complementary pathways into programming and game design.

The 90-minute guiding question represents a design objective and a framework for future educational evaluation, rather than a claim of independently validated learning outcomes.

## Features

- Accessible visual 2D game-creation environment.
- Pixel-art game design and scene editing.
- Multiple creative workshops.
- Four complementary programming approaches.
- Character and sprite creation.
- Animation and background design.
- Music composition and sound effects.
- Storytelling and narrative design.
- Platform movement and gravity.
- Collectible objects and scoring.
- Ladders and inclined platforms.
- Materials with different physical properties.
- Switch-controlled interactive Magic Links.
- Browser-based and offline operation.
- English, Greek and Turkish interface options.

## Four approaches to programming

CyMyth provides four complementary approaches to creating interactive games:

| Approach | Description |
|---|---|
| Blocks (Spells) | Visual programming using blocks. |
| Ready-made Behaviours | Reusable behaviours that can be applied to game objects. |
| Programming by Example | An alternative approach to defining behaviour through examples. |
| GameTalk | A text-based scripting approach for learners progressing towards more advanced programming. |

These approaches aim to support learners with different levels of experience, interests and programming confidence.

## Creative workshops

Game creation involves much more than programming.

CyMyth incorporates creative tools that allow learners to explore different aspects of digital game development:

- **Game design:** Create worlds, scenes, challenges and interactive environments.
- **Digital art:** Design characters, sprites and backgrounds.
- **Animation:** Bring characters and game objects to life.
- **Music:** Compose music and explore sound as part of game design.
- **Storytelling:** Develop narratives, characters and game introductions and endings.
- **Programming:** Define rules, interactions and behaviours.

## Getting started

CyMyth can be used directly in a modern web browser.

### Online

Launch the official editor:

https://cymyth.org/editor/

### Offline

Download the standalone HTML application from the GitHub Releases section or the official Zenodo software record.

Open the HTML file in a modern web browser.

No installation is required for the standalone edition.

### Downloads

- [GitHub Releases](https://github.com/alexandroskofteros/CyMyth-Official/releases)
- [Zenodo software archive](https://doi.org/10.5281/zenodo.25116226)
- [Official website](https://cymyth.org/)

## Official publications

CyMyth is accompanied by three interconnected academic and educational resources, archived on Zenodo with permanent Digital Object Identifiers (DOIs).

### CyMyth 1.1.0 — Software

The official software release, including the standalone application and complete source package.

[![Software DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25116226.svg)](https://doi.org/10.5281/zenodo.25116226)

### Game Design in Simple Words: The Official CyMyth Handbook

An illustrated, practical introduction to CyMyth for children aged 10 and above, educators and beginning game creators.

The handbook introduces game creation through accessible explanations, examples and practical activities.

[![Handbook DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25143571.svg)](https://doi.org/10.5281/zenodo.25143571)

### CyMyth: Educational Rationale and Software Description

The academic and technical companion publication presenting the educational rationale, conceptual framework, design principles and software characteristics of CyMyth.

[![Educational Rationale DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25144372.svg)](https://doi.org/10.5281/zenodo.25144372)

## Run and build from source

Open the standalone HTML in a modern browser, or use the official web editor.

To rebuild from this repository, install Python 3.10+ and run:

```sh
python3 tools/build.py --verify
python3 tools/verify_source.py
```

The second command requires Node.js.

Build outputs:

- `dist/standalone/index.html`
- `dist/web/editor/`

Optional asset-generation tools may require Pillow.

Deploy the web edition with its matching source ZIP at:

`editor/source/CyMyth-v1.1.0-source.zip`

Editable engine code is in `src/`.

Art inputs and generation recipes are in `art-source-review/`.

See `docs/` for documentation and guides, some of which are historical, and the [release notes](docs/RELEASE-1.1.0-FROZEN.md) for known limitations.

## Licensing

CyMyth uses a layered licensing model intended to support open-source software development, educational reuse and independent creative work.

| Component | Licence |
|---|---|
| Game engine | GNU AGPL v3.0 only, with the CyMyth Game Content Exception |
| Approved original library artwork | CC BY 4.0 |
| Approved original music and sound effects | CC BY 4.0 |
| Original educational publications | CC BY-SA 4.0 |
| Official branding and logos | Separate brand policy |
| Independent user-created content | Creator's choice, subject to applicable component licences |

Licences apply to the extent of the rights held by the respective rights holders.

The [Game Content Exception](LICENSES/GAME-CONTENT-EXCEPTION.md) is intended to clarify the licensing position of independently created game content.

For the complete licensing terms, see:

- [Engine and licence notice](LICENSES/NOTICE.md)
- [Game Content Exception](LICENSES/GAME-CONTENT-EXCEPTION.md)
- [Asset licensing terms](ASSET-LICENSES.md)
- [Brand policy](TRADEMARK.md)
- [Contribution guidance](CONTRIBUTING.md)

## Human-AI collaboration

CyMyth is a **human-conceived, human-directed and AI-assisted** project.

Its educational philosophy, conceptual design, interface organisation, creative workflows and development objectives were conceived and directed by its original creator.

Artificial intelligence was used as a development tool to assist with software implementation, artwork, audio assets, documentation and iterative development.

The project explores how human creativity, educational expertise and AI-assisted software development can contribute to the creation of accessible digital learning environments.

For additional information, see:

- [AI Development Declaration](AI-DEVELOPMENT.md)
- [Provenance Statement](PROVENANCE.md)

## Research and educational evaluation

CyMyth is intended to provide a platform for further exploration of:

- Constructionist learning.
- Computational thinking.
- Learning through game creation.
- Digital creativity.
- Programming education.
- End-user programming.
- Accessible game-development environments.
- Human-AI collaboration.
- AI-assisted software development.
- Multilingual educational technology.

Feedback from children, educators, researchers and developers is welcomed.

Future educational evaluation will investigate the accessibility, usability, creative potential and pedagogical effectiveness of CyMyth.

## Citation

If you use CyMyth in research, educational activities, publications or derivative projects, please consider citing the appropriate resource.

### Software

Kofteros, A. (2026). *CyMyth: An open-source educational game creation environment* (Version 1.1.0) [Computer software]. https://doi.org/10.5281/zenodo.25116226

### Official User Handbook

Kofteros, A. (2026). *Game design in simple words: The official CyMyth handbook* (Version 1.1.0). Cyprus Computer Museum. https://doi.org/10.5281/zenodo.25143571

### Educational Rationale

Kofteros, A. (2026). *CyMyth: Educational rationale and software description* (Version 1.1.0). Cyprus Computer Museum. https://doi.org/10.5281/zenodo.25144372

See `CITATION.cff` for machine-readable citation information.

## Contributing

CyMyth welcomes constructive feedback from educators, researchers, developers, artists and the wider open-source community.

Potential areas of contribution include:

- Educational activities and learning resources.
- Translations and localisation.
- Accessibility improvements.
- Software testing and bug reporting.
- Original artwork and game assets.
- Example games.
- Research and educational evaluation.
- Software development.

Please consult the [contribution guidance](CONTRIBUTING.md) and applicable licensing and provenance requirements before submitting contributions.

## Release status

**Version:** 1.1.0  
**Release:** First public release  
**Release period:** December 2026  
**Distribution:** Free and open source  
**Languages:** English, Greek and Turkish

CyMyth 1.1.0 represents the first public release of the project.

Known limitations are documented in the release notes. Community feedback, further technical testing and educational research will inform future development.

No claim of independent legal clearance or independently validated educational effectiveness is made.

## Credits and institutional attribution

**Original creator and owner**  
Alexandros Kofteros, PhD

**Published under**  
Cyprus Computer Museum  
https://mouseio.org/

**Funded and hosted by**  
Heron Digital Education & Mathisis  
https://mathisis.org/

**Official CyMyth website**  
https://cymyth.org/

---

<p align="center">
  <strong>CyMyth — Creative Game Engine</strong>
</p>

<p align="center">
  Small creators. Big adventures.
</p>

<p align="center">
  Create. Learn. Share.
</p>

<p align="center">
  Free · Open Source · Multilingual · Educational
</p>

<p align="center">
  Developed in Cyprus for creators everywhere.
</p>
