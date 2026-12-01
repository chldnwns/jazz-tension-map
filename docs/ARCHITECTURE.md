# Architecture

Everything runs in the browser from three files: `index.html`, `css/style.css` and `js/app.js`. There is no build step. `app.js` is one block-scoped script, organised top to bottom in the order below. Search for the function names to jump to them.

## 1. Data tables

| Name | What it holds |
|---|---|
| `Q` | Chord qualities: symbol, rootless voicing (intervals), chord tones, colour tones, "outside" tones, and whether it is a dominant. |
| `QM` | Mood per chord quality: tag, valence, arousal, evidence level, source ids, explanation, and the scale the melody uses over it. |
| `SC` | Scales (Ionian, Lydian, Dorian, altered and others): intervals, mood, evidence. |
| `MAJ`, `MIN` | Chord pools for major-type and minor-type keys: `[offset from key, quality, tension level, Roman numeral]`. |
| `MODES` | The seven home modes: tonic chords, extra chords, chords to drop, mood. `poolFor(mode)` combines these with `MAJ` or `MIN`. |
| `MOVES` | Key-change moves: semitone offset, description, mood. |
| `MOT` | Root-motion types (resolves, deceptive, plagal…) with mood shifts. |
| `MOODS` | Target moods for steering: valence, arousal, suggested mode and tempo. |
| `LICKS` | The famous-lick library. Each lick has note lists per chord category as `[interval, length in eighths]`, a tension range, an optional pickup (`pk`), and whether it may spill into the next chord (`span`). |
| `INS` | Instruments: sound options, style options, description. |
| `S` | The editor state: key, mode, bars, tempo, swing, tension lanes, mood, key-change settings, instrument settings. |

## 2. Harmony engine — `genCore()`

For every chord slot `i` with target tension `t`:

1. If the next slot is in a new key and `t ≥ 2`, the candidates are pivot chords (ii or V of the new key; see `pivot()`). Otherwise they come from `poolFor(key.mode)`.
2. Each candidate gets a score (lower wins):
   - `|level − t| × 6`, so it stays near the target tension
   - `+ random × 7 × surprise`, seeded by `S.seed` with the `rng()` generator (mulberry32)
   - root motion: after a dominant, a drop of a fifth gets −5, a half-step drop (tritone sub) −3, anything else +3; after other chords, a falling fifth gets −2 and repeating the same chord +9
   - a dominant just before a big tension drop gets −2
   - the tonic at the start or end of a calm phrase gets −3
   - with a target mood: `+ moodPull × 6 × distance(chord mood, target)` on the valence–arousal plane
3. Key changes come from `keysFor()`, which uses `changePts()` to decide where and `mv()` to decide which key.

## 3. Arrangement — `build()`

`build()` turns chords into a list of timed events `{b: beat, d: duration, nd: written duration, x: instrument, m: MIDI note, v: velocity, s: sound}`. Each instrument reads its own tension through `TI(instrument, slot)`, which follows the harmony lane unless the instrument has its own lane.

- **Piano:** `voice()` picks the rootless voicing inversion that moves least from the previous chord. The comping rhythm depends on tension: held chord → Charleston → pushed stabs with an extra altered tone.
- **Bass:** two-feel, walking (chord tones plus a chromatic or fifth approach into the next root), pedal point, bossa or funk patterns. Skip notes are added at high tension.
- **Melody:** at each chord, `pickLick()` may choose a lick that fits the chord's category and the melody's tension. The lick is placed in the register nearest the previous note, and enclosures start one beat early. Between licks, `melNote()` draws from a pitch pool that widens with tension and prefers steps of 1–4 semitones.
- **Strings:** the chord voicing an octave up, with added colour and outside tones at high tension, and a crescendo on tense chords.
- **Drums:** a per-beat pattern for the chosen style, scaled by tension: snare comping, kick bombs, triplet fills before a rising chord, and crashes when the music reaches *Burn*.

## 4. Playback — `startProg()`, `tick()`, `anim()`

- `makeGraph()` builds the audio graph: one gain bus per instrument → master → compressor → speakers, with a send to a generated-impulse reverb. A `MediaStreamDestination` taps the output for recording.
- Instruments are synthesised: `piano()` (FM Rhodes, additive organ, or a decaying "acoustic"), `bass()`, `lead()` (vibes with tremolo, band-passed saw trumpet, saw/square sax with vibrato, flute with breath noise), `strings()` (three detuned oscillators), and `drum()` (filtered noise plus a pitch-dropping sine kick).
- A *program* is a list of segments: one looping segment for the editor, or one segment per song section. `tick()` runs every 25 ms and schedules everything inside a 150 ms look-ahead window. `tOfS()` moves off-beat eighths to the swing ratio.
- `marks` records when each segment starts, so `anim()` can highlight the right chord or section in time with the audio.

## 5. Blocks and songs

- `snap()` serialises the editor state. `apply()` restores it, validating every field so imported or stored data can't break the app.
- `withState(state, fn)` temporarily switches to another block's state to compile it, then restores the editor. `compileBlock()` uses it to build each song section. With "Vary each repeat" on, repeats use a different seed.
- The library `LIB = {blocks, song}` is saved to `localStorage`. When the page runs inside Claude, it also syncs to the user's private storage there.

## 6. Sheet music — `buildAbc()`

1. `voiceEls()` quantises events to an eighth-note grid. It detects triplets (three notes inside one beat at thirds), clips overlapping notes, fills gaps with rests, and splits notes at half-bar lines with ties.
2. `keySig()` works out the key signature from the parent major scale. `spellPc()` spells each pitch against it. `abcNote()` tracks accidentals within each bar, so naturals and re-sharpening appear where needed.
3. `sectionAbc()` writes one ABC voice per part (melody, piano, bass). It adds chord symbols (`chordName()`, which prefers flat roots outside the key), inline key changes, section labels and lick names.
4. `renderSheet()` lazy-loads abcjs and renders the score. `saveSheet()` exports:
   - **SVG:** the rendered score as one file.
   - **ABC:** the notation text.
   - **PDF:** the score is re-rendered one system per SVG, each system is drawn to a canvas at 3× scale, and jsPDF places them on letter pages so no system is split across pages.

## 7. UI

- Hash routing (`route()`) shows one view at a time: `#compose`, `#band`, `#mood`, `#song`, `#sheet` or `#atlas`.
- Charts are inline SVG drawn at real pixel size and redrawn by a `ResizeObserver`.
- The tension lane takes pointer drags, and the chord buttons take ↑/↓ for keyboard users.
