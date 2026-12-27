export default {
  slug: "olive",
  nav: "OLIVE · Bass",
  title: 'OLIVE <span class="kind">/ Bass</span>',
  description:
    "OLIVE, TRIKI's bass line sequencer: the 16-step pattern, moves, transpose, the Acid and Deep voices, modulation, and the Drive and Delay Hacks.",
  lede: "OLIVE is a 16-step bass line sequencer with two voices: Acid, a squelchy 303-style bass, and Deep, a two-oscillator synth bass with a sub and stacked voices.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Bass lines that loop with the drums. Write notes step by step, add accents and slides, reshape the line with the moves, and transpose it live from the keys. When <a href="/help/calliope/">CALLIOPE</a> plays OLIVE, your steps keep their rhythm and each note takes the root of the chord playing at that step.</p>
<p>The page has three modules: <a href="#pattern">Pattern</a> (01), <a href="#sequencer">Sequencer</a> (02) and <a href="#voice">Voice</a> (03), then <a href="#hacks">Hacks</a>.</p>
<h3 id="header">Header</h3>
<dl class="controls">
<dt>Sync</dt><dd>On OLIVE's own page: whether other TRIKI tabs in this browser share one beat with it (<a href="/help/glossary/#nc-sync">NC Sync</a>). Solo means none are open.</dd>
<dt>Master</dt><dd>The overall volume out of OLIVE. It isn't saved in slots or files.</dd>
<dt>Save · Load</dt><dd>Save downloads everything (pattern, slots, sound, tempo) as a <code>.bass</code> file. Load opens one and replaces what's here.</dd>
<dt>Send to Create</dt><dd>Copies the pattern as a line of text for TRIKI <a href="/create/">Create</a>. Accents and slides aren't carried over.</dd>
<dt>MIDI</dt><dd>Downloads the pattern as a MIDI file, for other music software.</dd>
<dt>Panic</dt><dd>Silences the bass at once, if a note gets stuck.</dd>
</dl>

<h2 id="pattern">Pattern</h2>
<dl class="controls">
<dt>Play</dt><dd>Starts and stops. When another tab already plays, it reads <span class="ui">Tap to join</span> and brings OLIVE in on the next bar.</dd>
<dt>Vary</dt><dd>Keeps your notes; reshuffles accents, slides and octaves.</dd>
<dt>Surprise</dt><dd>New lines in all ten slots, in one fresh key. Undo in the message brings back what you had.</dd>
<dt>Presets</dt><dd>Ten slots (keys <kbd>1</kbd> to <kbd>0</kbd> recall one either way) and the library. Tap a slot to play it; while playing, it switches at the end of the pattern. Long-press to save, copy, paste or clear. The library works as in <a href="/help/astrid/#library">ASTRID</a>.</dd>
<dt>Tempo · Swing</dt><dd>On OLIVE's own page. In the Studio, the header's BPM and swing. Swing runs from 50% (straight) to 75%.</dd>
</dl>

<h2 id="sequencer">Sequencer</h2>
<dl class="controls">
<dt>Len</dt><dd>How many of the 16 steps play before the pattern starts over. You can also drag the grip at the end.<span class="range">1 to 16</span></dd>
<dt>Dir</dt><dd>The order the steps play: → forward, ← backward, ↔ back and forth, ? a random step each time.</dd>
<dt>Scale</dt><dd>Which notes the keys offer and the pitch moves step through: minor, major, dorian, phrygian, mixolydian, pentatonic, chromatic (all 12).</dd>
<dt>Root</dt><dd>The key's home note. Changing it moves the whole pattern into the new key.</dd>
<dt>Steps</dt><dd>Each step shows its note, or a dot for a rest. Tap a step to pick it, then tap a key to write that note there; the pick moves on to the next step. <span class="ui">Done</span> lets go of the pick.</dd>
<dt>Tools: Note · Accent · Slide · Tie</dt><dd>What a swipe across the steps paints. Note turns notes on or off. Accent makes steps louder and brighter. Slide makes a note glide into the next without starting again. Tie holds the note before it through those steps.</dd>
<dt>Acc · Sld · Oct</dt><dd>The rows under the steps: tap a cell to accent a step, make it slide, or move it up an octave (then down one, then back).</dd>
<dt>Clear</dt><dd>Turns every step into a rest, with accents, slides and octaves off. Key, length and sound stay; Undo brings it back.</dd>
</dl>
<h3 id="moves">Moves</h3>
<dl class="controls">
<dt>Shift</dt><dd>Everything moves, notes and groove together: one step left, one step right, a random number of steps, or Reverse (held notes stay whole).</dd>
<dt>Notes</dt><dd>The pitches move; accents, slides, ties and rests stay. Left: each note takes the next one's pitch. Right: the previous one's. Shuffle: the same pitches in a random order.</dd>
<dt>Groove</dt><dd>The rhythm moves one step left or right; the melody keeps its order.</dd>
<dt>Pitch</dt><dd>Every note moves, in key: an octave down or up, a scale step down or up, <strong>Invert</strong> (the melody upside down around the root) or <strong>Mutate</strong> (one or two notes move a step). <strong>Fold</strong> or <strong>Hold</strong> decides what happens at the edges: Fold brings a note back an octave the other way; Hold keeps it where it is.</dd>
</dl>
<h3 id="transpose">Transpose</h3>
<p>With no step picked, hold a key to play the pattern from that note; let go and it comes back. <span class="ui">Latch</span> on keeps it transposed until you tap the same key, or the root, again. <span class="ui">− Oct +</span> moves the whole pattern up or down an octave as it plays, up to two each way (not saved). <span class="ui">♯♭</span> shows all 12 notes, with the ones outside the key in a row above.</p>

<h2 id="voice">Voice</h2>
<p><strong>Engine</strong> picks the voice. Each keeps its own settings, so you can switch back and forth.</p>
<h3 id="acid">Acid</h3>
<p>The 303-style voice, squelchy and bright.</p>
<dl class="controls">
<dt>Cutoff</dt><dd>Where the filter starts cutting the highs. Lower is darker and rounder.</dd>
<dt>Reso</dt><dd>Boosts the sound at the cutoff: the squelchy, whistling acid peak.</dd>
<dt>Env Mod</dt><dd>How far each note opens the filter before it closes again.</dd>
<dt>Decay</dt><dd>How fast the filter closes after each note. Short is plucky; long is a slow sweep.</dd>
<dt>Accent</dt><dd>How much louder and brighter accented steps are. Accents in a row climb higher.</dd>
<dt>Wave</dt><dd>Saw (bright and buzzy) or Square (hollower, woodier).</dd>
<dt>Tune</dt><dd>Moves the whole bass in semitones, up to an octave each way.</dd>
<dt>More</dt><dd><strong>Slide time</strong>, <strong>Sub</strong> (a square an octave below; 0% is off), <strong>Drive</strong>, <strong>Accent decay</strong>, <strong>Filter</strong> (Diode, the classic acid filter; Ladder, rounder and fatter; SVF, cleaner) and <strong>Sweep</strong> (Slow lets accent brightness build; Fast lets each accent stand alone).</dd>
</dl>
<h3 id="deep">Deep</h3>
<p>Two oscillators, a sub and a Moog-style filter, for round, heavy and wide basses. Pick a ready-made Deep sound with ‹ ›, then shape it.</p>
<dl class="controls">
<dt>Cutoff · Resonance · Env amount · Decay</dt><dd>The filter, how far each note opens it (in octaves) and how fast it closes.</dd>
<dt>Osc 1 · Osc 2</dt><dd>Each oscillator's wave: Sine, Triangle, Square, Saw.</dd>
<dt>Attack</dt><dd>How fast the filter opens at the start of a note. For a note that fades in, use Amp attack under More.</dd>
<dt>Sustain</dt><dd>Where the filter rests while a note is held.</dd>
<dt>Glide</dt><dd>How long one note takes to slide into the next on slide steps.</dd>
<dt>Sub</dt><dd>A wave an octave below for weight. It stays in the centre.</dd>
<dt>Stack</dt><dd>How many copies of the oscillators play at once: 1 (tight), 3, or 5 (the big unison sound).</dd>
<dt>More</dt><dd>Oscillators: Osc 2 level, interval (semitones) and detune, pulse width, Sync, Poly mod (the filter envelope bends Osc 2's pitch), Noise, Sub wave, Spread. Filter and amp: the filter model (Ladder, Diode, SVF), filter Release, the amp's Attack, Decay, Sustain and Release, Key track, Drive, Accent. Movement: LFO rate (in time with the tempo), LFO to cutoff, LFO to pitch, and Tune.</dd>
</dl>
<h3 id="modulation">Modulation</h3>
<p>Three rows at the foot of Voice, as in ASTRID. Each row has a <strong>Source</strong> (Off, the Studio's <a href="/help/olga/">Global LFO</a> 1 to 4, or one of PETRA's drums, by its hit or its step shape), a <strong>Destination</strong> (the voice's sliders, then OLIVE's own Hacks) and a bipolar <strong>Amount</strong>. On a moved slider a grey band shows how far it may swing. Folded, the line reads how many rows move something.</p>

<h2 id="hacks">Hacks</h2>
<p>Effects after the voice, each with its own On/Off.</p>
<dl class="controls">
<dt>Drive</dt><dd>Distortion for crunch: <strong>Amount</strong>, <strong>Tone</strong>, <strong>Bias</strong>. More: <strong>Accent drive</strong> and <strong>Accent tone</strong>, extra drive and brightness on accented steps.</dd>
<dt>Delay</dt><dd>Echoes in time with the tempo. <strong>Division</strong> (in 16th notes; 3/16 is the classic dotted echo), <strong>Feedback</strong>, <strong>Send</strong> (0% means no echoes), <strong>Low cut</strong> (keeps the echoes from muddying the bass), <strong>Ping-pong</strong>, <strong>Offset</strong>, <strong>Width</strong>. More: <strong>Accent send</strong>.</dd>
</dl>
<p>See <a href="/help/effects/#delay">Effects</a> for the shared controls.</p>

<h2 id="studio">In the Studio and on its own page</h2>
<ul>
<li><strong>In the Studio</strong>, OLIVE follows the header's tempo and swing and plays into its own Mix channel.</li>
<li><strong>With CALLIOPE</strong>, a line reads that CALLIOPE plays this Bass, with <span class="ui">Open CALLIOPE</span> and a button to take the pitch back. Your rhythm, accents and slides stay; each note takes the chord's root.</li>
<li><strong>On its own page</strong> (<a href="/bass/">/bass/</a>), OLIVE has its own tempo and work, and syncs with other TRIKI tabs.</li>
</ul>

<h2 id="tips">Tips</h2>
<ul>
<li>Set Len to 7 or 12 against PETRA's 16 for a line that turns over against the drums.</li>
<li>Acid: low Cutoff, high Reso and Env Mod, accents and slides on a few steps. Then ride Cutoff while it plays.</li>
<li>Try Vary a few times, keep a version you like in a slot.</li>
</ul>
`,
};
