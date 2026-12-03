---
title: "Rot Engine"
year: 2026
role: "Creator / Ongoing"
category: "game"
stack: ["Rust", "Vulkan", "wgpu", "Lua", "MCP"]
blurb: "An open-source game engine written in Rust, with a Vulkan renderer, a native editor, Lua scripting, and standalone builds for Linux and Windows."
links:
  - label: "Source on GitHub"
    url: "https://github.com/akilfernando/Rot-Engine"
---

I’m building Rot Engine, an open-source game engine written in Rust. It has a Vulkan renderer and a native editor. You can sculpt a level, give a character movement in Lua, and press Play to try it. The game logic stays yours, and the result builds as a standalone game for Linux or Windows.

The project started out as Ruster. It was renamed once it grew from a small renderer and scene editor into a full engine.

## Building a scene

A scene can start from terrain you sculpt, foliage you paint, or a 2D tilemap. Object hierarchies can be turned into prefabs, so editing one updates every linked instance.

Models import as glTF or GLB. Materials are physically based and can be edited in place. Scenes are lit with an HDR sky or local lights, with shadows, fog, and post-processing.

## Making it respond

Behavior can be written in Lua or wired together in Visual Script, which connects events to actions without code. The engine includes rigid bodies, joints, colliders, and a character controller. Animation clips blend as a character changes speed.

There is also a Music Composer for arranging a cue and exporting it as MIDI or WAV.

## Inside the editor

![Canopy Crossing running in the Rot Engine editor. The Game view shows the runner facing a trail of coins across floating islands, with the character controller open in the Inspector.](/projects/rot-engine/canopy-crossing-editor.webp)

Canopy Crossing is the playable sample that ships with the engine. It is a small platformer with three courses, coins to collect, a moving ferry, and checkpoints. Every part of it can be opened and changed in the editor, which makes it a useful place to see how the pieces fit together.

## Working with an AI app

The editor works on its own. If you want, you can also connect an AI app to the scene you have open through MCP. The app has to be approved before it can edit anything. Its changes go into the same undo history as yours, and the history shows which edits came from the app.

## Current status

Rot Engine is in active development. Linux has been tested on hardware. Hosted Windows checks cover startup and packaged gameplay. Testing on physical Windows hardware, including GPU, controller, and audio, is still open.

The project is developed with AI assistance. The [repository](https://github.com/akilfernando/Rot-Engine) includes the creator guide, the current status, and the known gaps.
