const terms = [
  ["accent", "Accent", "A louder (and on OLIVE, brighter) step. Set with the Accent tool or row."],
  ["arp", "Arp", "An arpeggiator: plays held or chord notes one at a time in a pattern. ASTRID and CALLIOPE each have one; <a href=\"/help/vane/\">VANE</a> is a module of arp lanes."],
  ["audition", "Audition", "Hearing a sound before you keep it: a shared link's Audition button, a Library sound's Play, a CALLIOPE pad clicked while stopped."],
  ["catcher", "Catcher", "The part of <a href=\"/help/vane/#catcher\">VANE</a> that listens to where lanes cross and catches the chords that emerge."],
  ["channel", "Channel (strip)", "An instrument's column in the <a href=\"/help/studio/#mix\">Mix</a>: Trim, Inserts, mute, solo, sends, balance and fader."],
  ["choke", "Choke group", "NYX pads in the same group cut each other off, like open and closed hi-hats."],
  ["count-in", "Count-in", "Beats counted before a recording starts, in LUCY and LUPA. The number shows over every Studio tab."],
  ["deep", "Deep", "PETRA's four sampled-style kits (808, Lo-fi, Linn, Minimal), and OLIVE's two-oscillator bass voice."],
  ["demo", "Demo", "A ready-made Scene with every instrument playing, offered on a first visit and kept at the top of your Scenes."],
  ["drone", "Drone lane", "A <a href=\"/help/vane/#drone\">VANE</a> lane that pulses one note, with a filter and sends, on its own instrument."],
  ["fav", "Fav", "A preset on one of an instrument's ten pads or slots, recalled with the number keys 1 to 0."],
  ["fill", "Fill", "Hold Fill in PETRA or NYX for a fill over the end of the bar; let go and the pattern is back."],
  ["fit", "Fit", "NYX: makes a pad last a set number of bars at the tempo, with or without keeping its pitch."],
  ["global-lfo", "Global LFO", "One of the Studio's four LFOs in <a href=\"/help/olga/\">OLGA</a>. Every instrument can pick them, and they move in phase everywhere."],
  ["grab", "Grab", "NYX takes the bars that just played, from the master or a channel, onto a pad. See <a href=\"/help/nyx/#grab\">Grab and Take</a>."],
  ["ground", "Ground table · Ground Energy", "ARIA's signals from a live seismometer: a wavetable ASTRID can play, and how much the ground moves."],
  ["hacks", "Hacks", "TRIKI's word for effects. See <a href=\"/help/effects/\">Effects</a>."],
  ["insert", "Insert", "An effect on one Mix channel or the master, before its fader."],
  ["keep", "Keep", "Saving the last minutes of the master as a WAV after you played it, without having pressed Rec."],
  ["lane", "Lane", "One row of a pattern (a drum in PETRA, a pad in NYX), or one arp in VANE. Lanes can have different lengths."],
  ["lap", "Lap", "One time round LUPA's loop. A lap you play into while recording becomes a pass."],
  ["layer", "Layer", "One of up to four instruments that <a href=\"/help/layers/\">LAYLA</a> plays from one keyboard."],
  ["library", "Library", "An instrument's collection of presets (factory, yours and shared), or NYX's shelf of openly licensed sounds."],
  ["lock", "Lock (step lock)", "A setting for one step only: velocity, chance, slice, pitch, condition, direction."],
  ["mix", "Mix", "The Studio's mixer: a strip per instrument, the master and the sends."],
  ["module", "Module", "A Studio part that makes no sound itself: CALLIOPE, VANE, LUPA, OLGA, LAYLA, ARIA."],
  ["nc-sync", "NC Sync", "How TRIKI's standalone pages, open in several tabs of one browser, share one beat. One leads the clock, the others follow; Tap to join brings one in on the next bar. In the Studio there is one clock and NC Sync isn't needed."],
  ["notes-bus", "Notes", "What CALLIOPE, VANE, LAYLA and LUPA send to instruments: notes on the Studio clock, sent ahead so they land exactly on time."],
  ["pass", "Pass", "One recorded layer in <a href=\"/help/lupa/#passes\">LUPA</a>: notes, a pattern, knob moves or a voice. It replays every lap."],
  ["place", "Place", "Where you are on Earth, measured from Shelter Island, colouring ASTRID and VANE. It belongs to your browser, never to a song or link."],
  ["preset", "Preset", "One instrument's whole sound (and for drums and bass, its pattern), saved by name in its library. A Scene holds one per instrument."],
  ["rec", "Rec", "Records the master to a WAV file. It can arm and wait for the first sound or bar 1."],
  ["region", "Region", "The part of a NYX sample or LUCY take that plays, between Start and End."],
  ["scene", "Scene", "The whole Studio: its instruments, mix, tempo, each instrument's preset and LUPA's song. Saved in this browser; exported as a file. See <a href=\"/help/studio/#scenes\">Scenes</a>."],
  ["section", "Section", "A part of a LUPA song (Intro, Verse, Chorus) with its own bars and passes."],
  ["send", "Send", "How much of a channel goes to the shared A · Reverb or B · Delay."],
  ["situation", "Situation", "The world as a source of signals: <a href=\"/help/aria/\">ARIA</a>, the Studio's Situation module."],
  ["slot", "Slot", "One of an instrument's ten memories, on keys 1 to 0. In PETRA, OLIVE and NYX a slot holds a pattern and its sound; in ASTRID, a snapshot of the synth."],
  ["solo", "Solo · Mute", "Solo plays only what is soloed; mute silences. Mute wins over solo."],
  ["standalone", "Standalone page", "Each instrument's own page, such as <a href=\"/synth/\">/synth/</a>. It keeps its own work, separate from the Studio's; presets are shared."],
  ["swing", "Swing", "Pushes every second 16th note later. 50% is straight, 75% a full shuffle. One swing for the whole Studio."],
  ["take", "Take", "A recording in LUCY, or a sound recorded onto a NYX pad with Take."],
  ["target", "Target", "An instrument CALLIOPE plays, with what it takes (the chord, its root or its top note) and its octave."],
  ["trim", "Trim", "A channel's input gain, before its effects and fader."],
  ["voice-pass", "Voice pass", "A LUPA pass recorded from LUCY's mic."],
];

export default {
  slug: "glossary",
  nav: "Glossary",
  title: "Glossary",
  description: "The words TRIKI uses, from Accent to Voice pass: Scene, Preset, Fav, Slot, Pass, Lane, Hacks, NC Sync, Global LFO, Situation and more.",
  lede: "The words TRIKI uses, in alphabetical order.",
  body: `
<h2 id="terms">Terms</h2>
<dl class="controls">
${terms.map(([id, t, d]) => `<dt id="${id}">${t}</dt><dd>${d}</dd>`).join("\n")}
</dl>
<h2 id="names">The names</h2>
<table>
<thead><tr><th>Name</th><th>What it is</th><th>Own page</th></tr></thead>
<tbody>
<tr><td>TRIKI</td><td>The whole studio. A NetComposer project.</td><td><a href="/studio/">/studio/</a></td></tr>
<tr><td><a href="/help/astrid/">ASTRID</a></td><td>Synth</td><td><a href="/synth/">/synth/</a></td></tr>
<tr><td><a href="/help/petra/">PETRA</a></td><td>Rhythm (drum machine)</td><td><a href="/rhythm/">/rhythm/</a></td></tr>
<tr><td><a href="/help/olive/">OLIVE</a></td><td>Bass</td><td><a href="/bass/">/bass/</a></td></tr>
<tr><td><a href="/help/nyx/">NYX</a></td><td>Sampler</td><td><a href="/nyx/">/nyx/</a></td></tr>
<tr><td><a href="/help/lucy/">LUCY</a></td><td>Audio</td><td><a href="/lucy/">/lucy/</a></td></tr>
<tr><td><a href="/help/calliope/">CALLIOPE</a></td><td>Generator</td><td><a href="/calliope/">/calliope/</a></td></tr>
<tr><td><a href="/help/vane/">VANE</a></td><td>Arp</td><td><a href="/vane/">/vane/</a></td></tr>
<tr><td><a href="/help/lupa/">LUPA</a></td><td>Looper</td><td><a href="/looper/">/looper/</a></td></tr>
<tr><td><a href="/help/olga/">OLGA</a></td><td>LFO (the Global LFOs)</td><td><a href="/lfo/">/lfo/</a></td></tr>
<tr><td><a href="/help/layers/">LAYLA</a></td><td>Layers (one keyboard, every instrument)</td><td><a href="/layers/">/layers/</a></td></tr>
<tr><td><a href="/help/aria/">ARIA</a></td><td>Situation</td><td><a href="/aria/">/aria/</a></td></tr>
</tbody>
</table>
`,
};
