# Jazz Tension Map

**Draw how tense the music should feel, and a jazz band plays it.**

Jazz Tension Map is a browser app that turns a hand-drawn tension curve into a jazz performance.

At its core is a simple geometric model. **Every note is a vector pointing to its place on the circle of fifths. A chord is the polygon its notes span, and the polygon's area is the chord's tension.** Notes that neighbour each other on the circle (C, G, D) make small, calm shapes. Notes spread across it (C, E, G♯, or a 7♭9 chord) make large, tense ones. The engine builds each chord note by note, adding extensions until the area matches the tension you drew. It then adds voicings, a walking bass line, a melody built partly from famous jazz licks, and drums, and plays the result live with the Web Audio API. Takes can be saved as blocks, arranged into songs and exported as sheet music.

Every chord, scale, mode, root motion and key change is tagged with a mood. The tags come from published music-cognition studies wherever they exist, and each one says how strong its evidence is.

![Compose view: tension lane with chords, moods, scales and licks](docs/screenshots/compose.png)

**Live demo:** `https://<your-username>.github.io/jazz-tension-map/` *(after you enable GitHub Pages, see below)*

---

## Features

| | |
|---|---|
| **Chord geometry** | Notes are vectors on the circle of fifths, and tension is the area of the polygon they span (0 Home under 17% of the circle, up to 5 Burn at 60% and above). A live panel draws the shape, the interval between every pair of notes, and the resultant vector. You can build your own chord by clicking notes, hear it, and pin it into the take. |
| **Tension lane** | Drag columns to set the tension of each chord, or start from a preset shape: Arch, Climb, Wave, Breathing, Calm or Storm. |
| **Harmony engine** | For each chord slot it starts from base chords in the current mode, generates note-by-note variants (adding 9ths, 11ths, 13ths and altered tones), and picks the one whose area best matches the target. It also favours strong root motion (falling fifths, tritone substitutions) and voice-leads rootless piano voicings to the nearest position. A switch lets you use the older hand-labelled tension levels instead. |
| **Seven home modes** | Major, Lydian, Mixolydian, Dorian, natural minor, harmonic minor and Phrygian, each with its own chord pool. |
| **Key change lab** | Ten key-change moves: up a minor third, up a half step, Coltrane's down-a-major-third cycle, relative and parallel major/minor, and more. Changes can land at tension peaks, every 2 or 4 bars, or where you click. The chord before the change becomes a ii or V of the new key. |
| **Mood steering** | Pick a target mood (Joyful, Nostalgic, Dramatic and others) to bias chord choice. A valence–arousal map shows where each chord, and the take as a whole, lands. |
| **Famous licks** | The melody quotes well-known vocabulary when it fits the chord and tension: The Lick, Coltrane's 1-2-3-5 and 4-3-♭3-2 cells, the bebop scale, Parker enclosures, 3-to-9 and 3-to-♭9 arpeggios, the ♭9–♯9 turn and Benson-style pentatonics. |
| **Per-instrument tension** | Piano, bass, drums, melody and strings each have their own tension lane, sound and style. Choices include Rhodes, acoustic piano or organ; walking, two-feel or pedal bass; swing, brushes, bossa or funk drums; vibes, muted trumpet, tenor sax or flute. |
| **Blocks & song arranger** | Save the whole editor state as a block, then sequence blocks into a song with repeats. Blocks persist in the browser's local storage. |
| **Sheet music** | Writes out a lead sheet, melody plus bass, or a full score, at concert pitch or for B♭ or E♭ instruments. Saves as PDF, SVG or ABC text. |
| **Export** | Record a song to an audio file (WebM, or MP4 in Safari). Export or import your library as JSON. |

![Chord geometry panel: a G♭m7♭5(9) chord as vectors on the circle of fifths, covering 65% of the circle](docs/screenshots/geometry.png)

<table>
<tr><td><img src="docs/screenshots/sheet.png" alt="Sheet music view"></td><td><img src="docs/screenshots/song.png" alt="Blocks and song arranger"></td></tr>
<tr><td><img src="docs/screenshots/band.png" alt="Instrument panels"></td><td><img src="docs/screenshots/mood.png" alt="Mood map and chord inspector"></td></tr>
</table>

---

## How it works

```
tension lanes ──► harmony engine ──► arranger ──► scheduler ──► Web Audio synths
   (0–5 per         (chord scoring,     (piano, bass,    (look-ahead,      (FM Rhodes, plucked
    chord, per       voice leading,      melody/licks,    swing timing)      bass, vibes, noise
    instrument)      key changes)        strings, drums)                     drums, string pad)
                                               │
                                               └──► ABC notation ──► abcjs ──► SVG / PDF
```

1. **Chord geometry.** A note with pitch class *p* sits at angle 2π·(7p mod 12)/12 on the circle of fifths. For a chord's notes, sorted by angle, the polygon area is ½·Σ sin(gap between neighbours). Dividing by the circle's area π gives the chord's area as a share of the circle, and fixed thresholds turn that share into a tension level from 0 to 5. Adding a note can only make the polygon bigger, so extensions always add tension, and evenly spaced chords (augmented, °7) are the largest for their size.
2. **Chord choice.** For each slot the engine builds candidate chords note by note (a base chord plus up to three extensions) and scores them. The score combines how far the chord's area-based tension is from the target, root motion from the previous chord (a dominant resolving down a fifth earns a bonus), a look-ahead bonus for dominants before a release, and, if a target mood is set, distance on the valence–arousal plane. A seeded random term (the *Surprise* slider) breaks ties, so the same seed always gives the same take.
3. **Voicing.** Rootless four-note voicings are placed in the C3–F5 range, choosing the inversion that moves the least from the previous chord.
4. **Arranging.** Each instrument reads its own tension lane. The bass moves from two-feel to walking to chromatic skip notes as tension rises. The piano moves from held chords to Charleston comping to pushed stabs with an added altered tone. The drums add snare comping, kick bombs, fills and crashes.
5. **Melody.** At each chord it may quote a famous lick that fits the chord type and tension. Otherwise it improvises from a note pool that widens with tension, from chord tones up to altered tensions and chromatic approach notes.
6. **Playback.** A look-ahead scheduler (`setInterval` plus `AudioContext.currentTime`) queues notes about 150 ms ahead and applies swing to off-beat eighths. Every instrument is synthesized live; there are no samples.
7. **Notation.** Events are quantised to an eighth-note grid, with triplets detected. They are split at bar and half-bar lines with ties, spelled against the key signature, and written as ABC notation that [abcjs](https://www.abcjs.net/) renders.

More detail: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Research basis

The geometric tension model follows mathematical music theory. Spread on the circle of fifths is the standard Fourier measure of how diatonic a set of notes is (Quinn, Amiot, Yust). Chords as shapes come from Tymoczko's *The Geometry of Musical Chords* (Science, 2006). Evenly spaced chords sound tense and unstable in listening studies (Cook & Fujisawa, 2006).

Mood tags and valence/arousal positions draw on studies including:

- **Lahdelma & Eerola (2016):** emotions conveyed by single chords. The major 7th and minor 7th rate high for nostalgia and tenderness; the diminished and augmented triads rate high for tension.
- **Temperley & Tan (2013):** happiness ranking of the diatonic modes.
- **Korsakova-Kreyn & Dowling (2014):** affective responses to modulation by key distance and direction.
- **Smit et al. (2020):** perceived valence and arousal of authentic, plagal, half and deceptive cadences.

Each tag is marked **Measured**, **Nearest tested** or **Jazz convention**. The full list with links is in [`docs/RESEARCH.md`](docs/RESEARCH.md) and in the app's Atlas tab. The mood map is a guide for exploring, not a model of listener emotion.

---

## Run it locally

There is no build step and nothing to install.

```bash
git clone https://github.com/<your-username>/jazz-tension-map.git
cd jazz-tension-map
python3 -m http.server 8000      # or any static server
# open http://localhost:8000
```

Opening `index.html` directly also works in most browsers. Audio starts after your first click, as browsers require.

## Deploy with GitHub Pages

1. Push this folder to a new public repository named `jazz-tension-map`.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, then choose `main` and `/ (root)`, and save.
4. After a minute the app is live at `https://<your-username>.github.io/jazz-tension-map/`. Put that link in the demo line at the top of this README.

## Project structure

```
jazz-tension-map/
├── index.html          # markup for all six views
├── css/style.css       # theme (light and dark), layout, components
├── js/app.js           # engine, audio, notation, UI (vanilla JS, no framework)
├── docs/
│   ├── ARCHITECTURE.md # code map and key algorithms
│   ├── RESEARCH.md     # sources behind the mood tags and licks
│   └── screenshots/
└── examples/
    ├── late-set.pdf    # sheet music exported from the app
    ├── late-set.abc    # the same song as ABC notation
    └── late-set.json   # the library (blocks plus song) that produced it
```

Load `examples/late-set.json` with **Song → Import .json** to hear the example song.

## Tech

- Vanilla JavaScript, HTML and CSS; no framework and no bundler
- Web Audio API for synthesis and scheduling; MediaRecorder for audio export
- [abcjs](https://github.com/paulrosen/abcjs) 6.7.2 (MIT) for notation, loaded from jsDelivr when the Sheet music tab opens
- [jsPDF](https://github.com/parallax/jsPDF) 4.2.1 (MIT) for PDF export
- Fonts: Big Shoulders Display and Inter (Google Fonts, SIL Open Font License)

## Roadmap

- [ ] MIDI keyboard input: play a melody and have the band follow its tension
- [ ] MIDI and MusicXML export
- [ ] A small listening test: do people's mood ratings match the map's estimates?
- [ ] Voice-leading-aware bass under key changes across song sections

## Credits

Designed and directed by **Woojun (Jun) Choi**. The code was written with substantial help from Claude (Anthropic), an AI assistant.

## License

[MIT](LICENSE)
