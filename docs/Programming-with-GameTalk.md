# Programming with GameTalk
Programming handbook
Development edition v0.9.9k.4 | 10 December 2026

## Your first script

GameTalk uses English-like event handlers attached to individual objects. Keywords stay English when the editor language changes.

Actual historical GameTalk benchmark editor screenshot (previous branding).
[Illustration: gametalk-benchmarks/screenshots/GameTalk-Coin-Quest-editor.png]

1. Open the GameTalk edition of Coin Quest from the examples, or open the supplied .cygame benchmark file.

2. Choose Preferences > Programming mode > GameTalk. Select CyFox on Map, then open GameTalk.

3. Read the existing code. Edit one value, choose Apply script or Apply & test, and observe the difference.

4. Save as a new project file. Keep the original example unchanged.

### The mental model

An event says when something happens. An action says what should happen. Each handler ends with its appropriate End. Scripts compile into checked game rules; they do not execute arbitrary JavaScript.

## Make the hero move

This is the exact movement code saved on CyFox in the Coin Quest GameTalk benchmark.

```text
While Left Arrow Down
    Move left by 6
End While

While Right Arrow Down
    Move right by 6
End While

While Up Arrow Down
    Move up by 6
End While

While Down Arrow Down
    Move down by 6
End While
```

### Experiment

1. Change the right movement amount from 6 to 3. Apply and test.

2. Predict what happens when you hold Right and Left at different times.

3. Make movement equally fast in all four directions. Explain your change.

### Event types

On Right Arrow Down fires on a press. While Right Arrow Down repeats while held. On Right Arrow Up fires on release. On GameStart runs at a new game; On SceneStart runs at scene entry or restart.

Keyboard events require character sprites. Do not confuse a held key with a single press.

## Collect, score and win

Put this exact benchmark script on a coin, not the hero. CyFox must be the name of the intended character in this scene.

```text
On Collision with "CyFox"
    Add 10 to Score
    Play sound "Coin"
    Remove self
End
```

### Why it works

• On Collision with names the object entering contact.

• Add 10 to Score updates the game’s score.

• Play sound "Coin" uses an existing sound asset.

• Remove self removes the coin that owns the script.

### Try a different reward

In the benchmark, four coins award 10 points each and the game goal is 40. Change one reward to 20 and update the goal to 50. Test whether all four coins can be collected and whether success is reached.

### Other collision actions

Remove touched object removes the other object, not the owner. Reset touched object resets the other object. These touch-specific actions require a collision event. Names must resolve uniquely in the active scene.

## Remember something

A variable stores a value. A local variable belongs to the current handler call; Global shares a value across scripts/scenes; Property stores a value for one runtime object.

```text
Global KeyFound
Global Coins
Property Speed
On GameStart
    Set KeyFound to false
    Set Coins to 0
    Set my Speed to 8
    Set Lives to 3
End GameStart
While Right Arrow Down
    Move right by my Speed
End While
On Collision with "Key"
    Set KeyFound to true
    Add 1 to Coins
    Set Score to Coins * 10
    Remove touched object
End
On Collision with "Exit"
    If KeyFound and Coins >= 1 Then
        Win game
    Else
        Set Score to 0
    End If
End
```

### Read this example

KeyFound records whether the key was collected. Coins counts collected items. The hero’s Speed property controls movement. The exit wins only if the condition is true. Name the objects Key and Exit before applying the script.

Numbers, quoted text and true/false are supported. Initialise variables before use. Global variables reset at a new game; per-object properties reset when scene objects are reconstructed.

## Use loops and conditions

Repeat is bounded; it is not an unlimited while loop. The following examples come directly from the documented GameTalk loop release.

```text
Global Coins
On GameStart
    Set Coins to 0
    Repeat 5 times
        Add 2 to Coins
    End Repeat
    Set Score to Coins
End GameStart
```

```text
On MouseUp
    Repeat with N = 1 to 5
        Add N to Score
    End Repeat
End MouseUp
```

### Predict before running

The first example makes Score 10 at startup. The second adds 15 points per eligible click. Try changing the bounds or amount, and predict the result before testing.

### Debugging

Use Format script, autocomplete and Apply & test. Watch variables shows built-in values, global variables and sprite properties during editor gameplay. Click retained runtime errors to inspect the relevant source line. Local variables are not shown.

Loops are capped at 1,000 iterations each and share a 4,096-step handler budget. Runtime errors disable the failing handler; earlier changes are not rolled back.

## Common vocabulary

This is a selected reference. For exact templates and more commands, open Help > GameTalk dictionary or consult the archived command documents.

### Events

On GameStart; On SceneStart; On MouseDown; On MouseUp; On Edge; On Land; On Solid hit; Every 2 seconds; On Score reaches 100.

### Movement

Move right by 6; Jump with strength 8; Set horizontal speed to 5; Reverse horizontal direction; Stop movement.

### Objects and audio

Remove self; Remove touched object; Create "Template"; Play sound "Coin"; Stop all sounds. Named assets must exist.

### Progression

Go to next scene; Go to scene "Level 2"; Restart scene; Win game; Lose game; Win game with message "Well done!".

### Expressions

Set, Add, Subtract, Multiply and Divide; +, -, *, /, parentheses; =, !=, <>, <, >, <=, >=; and, or, not; abs, round, random(N).

Arrays, tables, user-defined functions and unbounded loops are not supported. Use exact case for legacy named game-variable keys; named objects, sounds and scenes must resolve correctly.

## Eight games to explore

The included GameTalk benchmarks contain exact per-object source in gametalk-benchmarks/scripts/ and editable projects in gametalk-benchmarks/projects/.

### Coin Quest

Change a coin reward and its score goal.

### CyPong

Change both winning thresholds to seven and the messages.

### CyBreak

Change the speed boost threshold and percentage.

### CyClimb

Add a platform or adjust a coin reward.

### CyInvaders

Change the enemy shot interval; compare difficulty.

### CyJump

Change platform height and test whether it is reachable.

### CyRace

Change the time threshold on each Racer.

### CyAdventure

Require two keys; add a collectible and update the door condition.

Source basis: GAMETALK-EXECUTION.md, GAMETALK-VARIABLES.md, GAMETALK-DEBUGGING.md and gametalk-benchmarks/GAMETALK-HANDBOOK.md in the release archive. These are documented examples; this handbook does not claim a new full compiler test or classroom validation.
