# CyMyth Handbook
Learner handbook
Development edition v0.9.9k.4 | 10 December 2026

## Create. Code. Play. Share.

A practical guide to creating your first game, using the Classroom Edition. You can start with an empty project, an unfinished starter or an existing example.

CyMyth editor, captured from the rebranding build.
[Illustration: branding/editor.png]

### Your route through the engine

• Map and scenes: build a world, place objects and test the layout.

• Sprite Creator and Backgrounds: make your own artwork.

• Spells, Behaviours, GameTalk or Teach by Example: decide what happens.

• MusicScore and Story: give your game atmosphere and purpose.

• Save, test, showcase and export a playable game.

Guiding question: “can a 10-year-old create a genuinely enjoyable game in CyMyth in 90 minutes?”

English edition for the first pilot. The interface also offers Greek and Turkish. Public distribution is pending rights review.

## Choose your starting point

Open the standalone HTML in a browser. On the Welcome screen select a language and start a project. No account is needed for the offline editor.

Actual Welcome screen, rebranding build.
[Illustration: branding/welcome.png]

### Three ways to begin

• New: invent everything yourself. Choose the machine/resolution offered by the editor.

• Starter projects: choose Platform Adventure, Space Shooter, Treasure Hunt, Paddle Game, Racing Game or Story Adventure. They contain artwork and layout but no programmed gameplay.

• Example games: inspect complete games, then experiment on your own saved copy.

### First task

1. Choose Treasure Hunt from Starter projects.

2. Find CyFox and the four coins on Map.

3. Save a named .cygame project before making changes.

## Build a scene

The blue board is your design space. The dashed play area is the part the player sees; the decorative clouds and mountains are not game assets.

Earlier blueprint workspace capture; the older logo and original scenery colour may appear. The current build uses white outlines.
[Illustration: blueprint/screens/blueprint.png]

1. Choose Library or My Pouch. Drag an asset to the playable area, or select it and click the Map.

2. Select the object and inspect Properties. Adjust position, physics or controls only when needed.

3. Use solid objects for platforms. A collectible should usually not be solid.

4. Use the scene strip to organise up to five gameplay scenes. Open scene settings to rename, reorder, change backgrounds or music.

5. Press Play to test, then Stop to edit. Use Test this scene to isolate a scene.

### Try it

Place two platforms and a character. Check that the character starts within the playable boundary. If your game needs jumping, test the height and gaps before adding enemies.

## Draw and animate

Use Sprite Creator for characters and objects. Artwork in your Pouch belongs to the project; the shared Library is a source of reusable assets.

Sprite Creator in an earlier build; workspace layout retained.
[Illustration: accessibility/screens/sprite.png]

1. Open Sprite Creator. Choose New sprite for a fresh drawing or Edit artwork for an existing asset.

2. Use pencil, eraser and fill; select colours from the palette. Use Undo if needed.

3. Add animation frames. Use onion skin to compare adjacent frames, then Preview.

4. Choose Save to Pouch to commit your work. Return to Map and place your sprite.

5. Use the Background Workshop to draw or import a background and Apply to Map. A real background replaces the decorative landscape.

Save draft is useful for unfinished artwork. Save project after committing artwork; an unapplied workshop draft is not necessarily part of your game file.

## Choose how to program

The programming mode is set in Preferences. All four approaches contribute to the same underlying game rules.

Earlier Spells workspace capture.
[Illustration: accessibility/screens/spells.png]

### Spells

Select an object, open Spells, choose an event, then add actions. For a coin, use a collision with the hero to add score and destroy self. Test the rule before duplicating coins.

### Behaviours

Open the Behaviours panel in Map. Select an object and choose a preset (for example Four directions or Collect). Review target, parameters and changes, then Apply behaviour. Inspect generated Spells if needed.

### GameTalk

Select a sprite, open GameTalk, write or edit source, then Apply script or Apply & test. Read the separate programming handbook for syntax.

### Teach by Example

Select a sprite and event, demonstrate movement or a supported response, Try it in isolation, then Teach sprite. Inspect the resulting rules in Spells. The demonstration itself is not a full game test.

## Make the game yours

Earlier MusicScore workspace capture.
[Illustration: accessibility/screens/music.png]

### MusicScore

1. Start a new composition, choose an instrument/voice and enter notes on the staff.

2. Preview the melody, adjust timing, then Save to Pouch.

3. Assign a saved soundtrack in scene settings, or play sounds using rules. Test audio after starting the game.

### Story

Choose Prologue, Epilogue or a narrative before a scene. Enable Include in game. Blank lines split pages. Add an optional Hero’s Journey stage, objective, portrait and music. The narrative objective is descriptive: implement actual success using game rules.

The epilogue is victory-only. Test this scene bypasses narrative; use normal Play to test the complete story sequence.

## Learn, get help and create

The optional Learn panel lets you work through seven activities in any order. Help offers workspace topics and a searchable 42-template GameTalk dictionary.

Help Centre capture from the earlier engine-branded build.
[Illustration: help/help.png]

### A 70-minute learning path

• My first character (5 min); Make it move (5 min).

• Collect the coins (10 min); Avoid the enemy (10 min).

• Jump and explore (20 min); Tell a story (15 min); Publish your game (5 min).

### Classroom tools

Open File > Classroom tools or use the entry in Learn. Choose a creative mission for inspiration, then use the readiness checklist to reflect on your game. Detection in Learn checks selected settings, not successful gameplay. Progress and checklist ticks are session-based.

## Save, play and share

Your editable game and your playable game are different files. Keep both.

Actual Classroom Edition Showcase Mode.
[Illustration: classroom-finish/showcase.png]

1. Commit any workshop drafts you want to use. Save the editable .cygame file and check that it downloaded.

2. Use the readiness checklist and Check Game diagnostics. Ask another pupil to play; correct confusing rules or controls.

3. Use Showcase for a clean playable copy; leaving it does not change your editable game.

4. Export Game to create a standalone HTML player. Choose touch controls: automatic, show or hide. Test the exported file independently.

5. Keep your saved files in a school-approved folder. Do not rely on recovery storage alone.

### If something goes wrong

Stop gameplay before editing. Check object selection and event targets. Check the right scene and committed assets. Reopen your last saved copy if necessary. Tell the teacher if recovery or downloading is blocked.
