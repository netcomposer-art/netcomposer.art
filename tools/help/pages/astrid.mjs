export default {
  slug: "astrid",
  nav: "ASTRID · Synth",
  title: 'ASTRID <span class="kind">/ Synth</span>',
  description:
    "ASTRID, TRIKI's synthesizer: keyboard and arp, presets and sharing, Place, the VCO, VCF and VCA, modulation, shared modulators and Hacks.",
  lede: "ASTRID is TRIKI's core synthesizer: two oscillators and a sub, a filter, an amplifier, an arp and up to four effects. It plays pads, strings, leads and bass.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Use ASTRID for anything melodic or chordal. Play it from your computer keys or a MIDI keyboard, hold chords and let its arp run them, or let <a href="/help/calliope/">CALLIOPE</a>, <a href="/help/vane/">VANE</a> or <a href="/help/layers/">LAYLA</a> play it. Every control works without pressing Play.</p>
<p>The page has modules, numbered as on screen: <a href="#keyboard">Keyboard</a> (01, with Presets, Place, the Arp and Output), <a href="#vco">VCO</a> (02), <a href="#vcf">VCF</a> (03), <a href="#vca">VCA</a> (04) and <a href="#hacks">Hacks</a> (05). The <span class="ui">−</span> on a module folds it to a slim bar. On a desktop the whole Keyboard column folds sideways with <span class="ui">‹</span>, so the sound-design modules sit level while a pattern plays.</p>
<p>In the header: <span class="ui">Master</span> (the final output volume) and <span class="ui">Panic</span> (<kbd>Esc</kbd>), which stops every sounding note.</p>

<h2 id="keyboard">Keyboard</h2>
<p>Play the synth from your computer keys or the on-screen keys.</p>
<table>
<thead><tr><th>Keys</th><th>What they do</th></tr></thead>
<tbody>
<tr><td><kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> <kbd>G</kbd> <kbd>H</kbd> <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd> <kbd>;</kbd> <kbd>'</kbd></td><td>White keys</td></tr>
<tr><td><kbd>W</kbd> <kbd>E</kbd> <kbd>T</kbd> <kbd>Y</kbd> <kbd>U</kbd> <kbd>O</kbd> <kbd>P</kbd></td><td>Black keys</td></tr>
<tr><td><kbd>Z</kbd> · <kbd>X</kbd></td><td>Octave down · up. The range shows above the keys, for example <span class="ui">C3–C5</span>.</td></tr>
<tr><td><kbd>\\</kbd></td><td>Arp latch on and off.</td></tr>
<tr><td><kbd>1</kbd> … <kbd>0</kbd></td><td>Recall the ten slots in Presets.</td></tr>
<tr><td><kbd>Esc</kbd></td><td>Panic.</td></tr>
</tbody>
</table>
<p><span class="ui">Keys live</span> shows when your computer keys play this keyboard. When CALLIOPE plays this synth, a line says so (for example <span class="ui">Played by CALLIOPE 1 · Chord</span>) with <span class="ui">Open CALLIOPE</span> and <span class="ui">Disconnect</span>; Undo connects it again.</p>

<h2 id="presets">Presets</h2>
<p>The Presets fold holds three things: the factory sounds, the ten slots, and the library.</p>
<dl class="controls">
<dt>‹ Sound name ›</dt>
<dd>The factory sounds: lush strings, brass, choir and a bass. A sound changes the sound only; what plays stays. Your own sound stays one step away.</dd>
<dt>Slots 1 to 0</dt>
<dd>Ten snapshots of the whole synth. Click a slot (or press its number key) to recall it. Hold it, or Shift-click it (Shift plus the number), to store the sound there; holding keys with the arp on stores the arp's notes too. Option-click clears a slot.</dd>
<dt>Surprise</dt>
<dd>Fills all slots with random arps. <kbd>⌘Z</kbd> undoes it.</dd>
<dt>Save · Save as…</dt>
<dd>Save writes this sound over your preset, with an Undo to put the version before it back. On a factory or shared sound it asks for a name. Save as… keeps the sound as a new preset of yours, with a name, category and tags. The name of the loaded preset shows where <span class="ui">Your sound</span> was.</dd>
</dl>
<h3 id="library">The library</h3>
<p>The same library is in every instrument that has one (ASTRID, PETRA, OLIVE, LAYLA):</p>
<ul>
<li><strong>Category</strong> and <strong>Search</strong> find a preset.</li>
<li><strong>All · Factory · Mine · Shared</strong> show presets from one place, with counts. Mine is what you saved; Shared is what you kept from a link (marked NEW until opened).</li>
<li><strong>Click a row</strong> to load it at once. The next key plays it.</li>
<li><strong>What's in each preset</strong> (ASTRID's enlarged library): after the name, a quiet line lists the oscillators, filter, amp shape and Hacks, then four words, Tone (Bright, Warm, Dark, Pure), Motion (Static, Drifting, Moving, Pulsing), Role (Pad, Bass, Lead, Brass… only when the settings show it) and Width (Stereo, Mono). They're worked out from the preset's settings, never its name. Click a word to add it to Search; hover the envelope drawing for the full detail.</li>
<li><strong>↑ ↓</strong> in ASTRID's enlarged library move through the list and load each preset, so you can browse by ear (Home and End go to the ends). The list stays where you scrolled.</li>
<li><strong>☆</strong> puts the preset on the next free Fav pad (a slot, keys 1 to 0); a number shows which pad it is on.</li>
<li><strong>⋯</strong> on a row: Put on a Fav pad, Rename, Category &amp; tags, Duplicate, Copy link, Delete.</li>
<li>Under the list: <strong>Save as…</strong>, <strong>Import</strong> (a library file from another computer) and <strong>Export</strong> (your own and shared presets as one file).</li>
</ul>
<p>A library belongs to the instrument and this browser. Every copy of ASTRID, in the Studio and on its own page, sees the same presets.</p>
<h3 id="preset-folder">Presets folder</h3>
<p>In Chrome and Edge, ASTRID and PETRA can keep your presets in a folder on your computer. Choose <span class="ui">Choose folder…</span>: every preset in it shows up in the library, and what you save goes into it as a file. One folder serves all the instruments, each in its own subfolder, and subfolders become categories. After Chrome restarts it asks once more: press <span class="ui">Reconnect</span>. Unlinking keeps your presets in the browser and the files where they are.</p>
<h3 id="share">Share</h3>
<p>Share, inside Presets, copies a link to the sound you have now. See <a href="/help/studio/#share-link">Sharing links</a> for what the person who opens it can do.</p>

<h2 id="place">Place</h2>
<p>Place colours ASTRID by where you are on Earth, measured from Shelter Island, New York, where the sound is a pure sine. Off plays the patch as it is. On asks for this device's location and colours the sound by it; the amount sets how much (0% is Shelter Island wherever you are). Place belongs to this browser: it is never part of a preset, a Scene or a link, so the same song sounds different in each place.</p>
<p>The VCO's <span class="ui">Place</span> oscillator plays where you are directly (see <a href="#oscillator">Oscillator</a>).</p>

<h2 id="arp">Arp</h2>
<p>The arpeggiator plays the notes you hold one at a time in a pattern, instead of all at once. It works with the transport stopped or running.</p>
<dl class="controls">
<dt>arp</dt><dd>On: held keys arpeggiate.</dd>
<dt>latch</dt><dd>The arp keeps playing after you let go. <kbd>\\</kbd> toggles it.</dd>
<dt>Note order</dt><dd>The order the arp plays notes in: Up, Down, Up/Down, Up/Down Repeat, Random, As Played, Outside-In, Inside-Out, Pendulum, Blossom Up, Blossom Down, Low&amp;Up, Low&amp;Down, Hi&amp;Up, Hi&amp;Down, Walk (next 50%, repeat 25%, back 25%) and Euclidean. Euclidean adds Hits (how many notes in each cycle), Steps (how long a cycle is) and Rotate (where it starts).</dd>
<dt>Octaves</dt><dd>How many octaves the arp climbs before it starts over.</dd>
<dt>Spread</dt><dd>How far apart the chord notes are spread before the arp plays them: Compact keeps them close, Maximum spans octaves.</dd>
<dt>Rate</dt><dd>How fast the arp steps, against the tempo. While CALLIOPE plays ASTRID, CALLIOPE sets it.</dd>
<dt>Gate</dt><dd>How long each arp note sounds, as a share of its step.</dd>
</dl>
<p>Folded, the line under Arp settings reads the settings, for example <span class="ui">off · Up · 1 oct · Compact · 1/4 · 120</span>. On its own page ASTRID also has a Tempo slider for the arp and synced effects; in the Studio the header's BPM sets it.</p>

<h2 id="output">Output</h2>
<p>What the synth is sending out right now: the waveform and its level.</p>

<h2 id="vco">VCO: the oscillators</h2>
<p>Where the raw sound starts: two oscillators plus a sub, blended and shaped here. The tabs <span class="ui">OSC 1</span>, <span class="ui">OSC 2</span> and <span class="ui">SUB</span> switch between them.</p>
<dl class="controls">
<dt id="oscillator">Oscillator</dt>
<dd><span class="ui">VCO</span> is a classic analog wave. <span class="ui">Wavetable</span> sweeps through a table of different waves. <span class="ui">Place</span> plays where you are.</dd>
<dt>Waveform</dt>
<dd>Sine (pure, no harmonics, good for sub bass), Triangle (mellow, flute-like), Square (hollow and woody), Saw (bright and buzzy, the classic string and brass sound), Noise (no pitch: for hats, wind and texture). <strong>Pulse width</strong> sets the square's duty cycle: 50% is hollow, narrower is thinner and more nasal.</dd>
<dt>Wavetable · Position · Warp</dt>
<dd>In Wavetable mode: which table to read, where in it you are (moving it morphs from one wave to the next), and a bend for a brighter, edgier tone. The picture shows every wave in the table, front to back; the lit one is what plays now, and it moves with Position while notes sound. The corner button opens it larger.</dd>
<dt id="sweep">Sweep</dt>
<dd>Moves Position by itself: <span class="ui">Slow</span>, <span class="ui">Fast</span> or <span class="ui">By envelope</span> (once through the table, on every note). It sets a row of <span class="ui">Modulation</span> for you, so change the row as you like. If both rows are in use, or both LFOs move something else, it says so.</dd>
<dt id="moving-tables">Moving tables</dt>
<dd>64 waves cut along a real sound, so a sweep sounds like the sound itself moving. <strong>Singer</strong>, <strong>String</strong> and <strong>Bass</strong> come with ASTRID. Make your own: <span class="ui">From a file…</span> in the Table menu, drop an audio file on the picture, or send a stretch from <a href="/help/lucy/#moving-table">LUCY</a>. It comes in already sweeping, and <span class="ui">Undo</span> puts everything back. For a file, set <strong>Start</strong> and <strong>Length</strong> (8 seconds at most); <strong>Even</strong> keeps a sweep about as loud, <strong>As recorded</strong> keeps the sound's own swells. One note at a time works best: chords, drums and noise become a buzzing tone with their colour. The table is saved with your sound, up to two in one sound (one for each oscillator), and goes with a shared link.</dd>
<dt>Ground</dt>
<dd>A wavetable made of live ground motion from <a href="/help/aria/">ARIA</a>, a few seconds behind. <strong>Speed</strong> moves through it in real time, or 10 or 100 times faster through the last 30 minutes. <strong>Freeze</strong> holds the shape still until you release it.</dd>
<dt id="lucy-wave">A wave from LUCY</dt>
<dd>In <a href="/help/lucy/#play-it">LUCY</a>, a loop under 50 ms can be sent here. It takes OSC 1's place under its own name, and the rest of your sound stays as it is. <span class="ui">Undo</span> under the Table menu puts OSC 1 back. If the loop holds several cycles, <strong>Position</strong> moves through them. The wave is saved with the sound, so you can delete the take. A sound holds one wave from LUCY; OSC 2 can play it too, from its Table menu.</dd>
<dt id="voices">Voices</dt>
<dd><span class="ui">Poly</span> plays chords. <span class="ui">Mono</span> plays one note at a time, the newest key winning. <span class="ui">Legato</span> is Mono, but a note played over a held one only moves the pitch.</dd>
<dt>Glide</dt>
<dd>In Mono and Legato, how long the pitch slides to each new note (in Legato, only between overlapping notes).</dd>
<dt id="unison">Unison</dt>
<dd>Stacks 2 or 4 copies of the oscillator, detuned and spread left and right, for a thicker, wider sound at the same level as one.<span class="range">Off · 2 voices · 4 voices</span></dd>
<dt>Spread</dt>
<dd>How far apart the unison copies are detuned and panned. More is wider and more shimmery.</dd>
<dt>Octave</dt>
<dd>Moves this oscillator up or down by whole octaves.<span class="range">−2 to +2</span></dd>
<dt>Detune</dt>
<dd>Fine-tunes this oscillator in cents (a hundredth of a semitone). A little against the other oscillator makes them beat and thicken.</dd>
<dt>Tuning</dt>
<dd>For OSC 1: <span class="ui">Free</span> is any pitch, like a pitch wheel that stays put (±12 semitones in hundredths; double-click for 0); <span class="ui">Semitones</span> moves it in whole steps. OSC 2 adds <span class="ui">In key</span>: a scale step from OSC 1 that stays in the key and scale you set, so a third is major or minor as the key needs.</dd>
<dt>Balance</dt>
<dd>The mix between OSC 1 and OSC 2. All the way to OSC 1, the second oscillator is off.</dd>
<dt>Tuning - OSC 1 + 2</dt>
<dd>Transposes the whole synth in semitones.</dd>
</dl>
<h3 id="vco-more">More</h3>
<dl class="controls">
<dt>Width</dt><dd>Stereo width: pans OSC 1 left and OSC 2 right. 0 keeps both in the centre.</dd>
<dt>OSC 1 pan · OSC 2 pan</dt><dd>Where each oscillator sits, left to right; Width spreads it further. Double-click for the centre.</dd>
<dt>Analog</dt><dd>Each note wanders slightly in pitch, filter and envelope, like an old hardware synth. 0 is exact.</dd>
<dt>Wander</dt><dd>Each oscillator drifts in pitch on its own, slowly, so detuned saws keep shifting. Lush on strings. 0 is off.</dd>
<dt>Phase</dt><dd><span class="ui">Free</span>: each note starts somewhere new in the wave's cycle (richer pads). <span class="ui">Reset</span>: every note starts the same way (tighter attacks).</dd>
</dl>
<h3 id="sub">SUB</h3>
<p>A simple extra oscillator one or two octaves below, for weight. <strong>Wave</strong>: sine for a clean low end, square for fatter. <strong>Octave</strong>: one or two below. <strong>Level</strong>: how loud it is.</p>

<h2 id="modulation">Modulation</h2>
<p>The VCO, VCF and VCA each have two Modulation rows (the EQ Hack has its own). A row routes a moving source to a setting so it changes on its own.</p>
<dl class="controls">
<dt>Source</dt>
<dd>What moves the setting:
<ul>
<li><strong>Each note</strong>: goes once from 0 to full over every note, in the row's <strong>Time</strong>. It is what <a href="#sweep">Sweep By envelope</a> uses.</li>
<li><strong>LFO 1, LFO 2, Manual</strong>: ASTRID's own <a href="#shared-modulators">shared modulators</a>.</li>
<li><strong>Global LFO 1 to 4</strong>: the Studio's LFOs from <a href="/help/olga/">OLGA</a>, in phase in every instrument.</li>
<li><strong>PETRA's drums</strong> (Kick, Snare, Clap, Hat closed, Hat open, Rim, Tom, Crash, Ride, Metal, Shaker, Any hit): each hit moves the setting. They read <span class="ui">silent</span> when no PETRA plays that drum.</li>
<li><strong>ARIA's sources</strong>: Ground Energy, and your phone's Tilt X, Tilt Y, Shake and Heading. They need ARIA in the Studio.</li>
</ul></dd>
<dt>Destination</dt>
<dd>What it moves. VCO: Pitch, Balance, Width, Detune, Sub level, Spread. VCF: Cutoff, Resonance (and, with Paths at Two, Cutoff 2 and Resonance 2). VCA: Attack, Decay, Sustain, Release, Level.</dd>
<dt>Amount</dt>
<dd>How much the source moves the setting, and which way. Negative turns it down instead of up.</dd>
</dl>
<h3 id="shared-modulators">Shared modulators</h3>
<p>Two LFOs and Manual, for every Modulation row in ASTRID.</p>
<dl class="controls">
<dt>LFO 1</dt><dd>Speed of a slow sine wave, for vibrato, wobble or sweeps. Its <strong>grid</strong> locks it to the beat by sampling and holding it on that grid, stopped or playing; Off runs free.</dd>
<dt>LFO 2</dt><dd>Speed of a triangle wave, for a second, independent movement, with its own grid.</dd>
<dt>LFO fade-in</dt><dd>Each note's LFO movement grows in over this time, so vibrato arrives after the note starts. Off is at once.</dd>
<dt>Manual</dt><dd>A source you set by hand. Route it to several settings, then move this one slider to change them all. Its <strong>grid</strong> applies changes only on that beat grid, so moves land in time.</dd>
</dl>

<h2 id="vcf">VCF: the filter</h2>
<p>The filter takes away part of the sound to make it darker, brighter or more nasal.</p>
<dl class="controls">
<dt>Type</dt><dd><span class="ui">Low pass</span> keeps the lows (warmer, darker). <span class="ui">High pass</span> cuts the lows (thin, airy). <span class="ui">Band pass</span> keeps a band around the cutoff (nasal, telephone-like). <span class="ui">Envelope</span> shows the filter envelope instead.</dd>
<dt>Cutoff</dt><dd>Where the filter starts cutting. Lower is darker and more muffled. The curve above it shows the response.<span class="range">20 Hz to 20 kHz</span></dd>
<dt>Resonance Q</dt><dd>A peak at the cutoff. Higher makes it ring and whistle.</dd>
<dt>Model</dt><dd>The filter's character. <span class="ui">Clean</span> is neutral; <span class="ui">Ladder</span> a warm 4-pole; <span class="ui">SVF</span> softer, and it can morph; <span class="ui">Punch</span> keeps more bass with a firmer edge.</dd>
<dt>Key track</dt><dd>Higher notes open the filter more, as on acoustic instruments. 100% follows the keys exactly; 0 is off.</dd>
<dt>High-pass</dt><dd>Thins each voice below this frequency before the filter, so a pad sits above the bass. Off by default.</dd>
<dt>Drive</dt><dd>Pushes the filter into soft distortion for grit and warmth.</dd>
<dt>Morph to notch, high pass</dt><dd>With SVF: sweeps from its type through a notch to the opposite type.</dd>
</dl>
<h3 id="filter-envelope">Filter envelope</h3>
<p>Choose <span class="ui">Envelope</span> under Type to see and set how the cutoff moves over each note: <strong>Attack</strong> (how long it takes to rise), <strong>Decay</strong> (to fall to Sustain), <strong>Sustain</strong> (where it rests while the key is held), <strong>Release</strong> (how long it takes to return after you let go), <strong>Amount</strong> (how far it moves the cutoff, in octaves; 0 is off, negative closes it) and <strong>Velocity</strong> (how much playing harder increases the movement).</p>

<h3 id="paths">Paths: One or Two</h3>
<p><span class="ui">Paths</span>, at the top of the VCF, sets how the oscillators reach the filter and the amplifier. <span class="ui">One</span> is the classic route: OSC 1, OSC 2 and the Sub share one filter and one amp. <span class="ui">Two</span> gives OSC 2 its own: OSC 1 and the Sub go through path 1, OSC 2 through path 2, each with its own filter type, model, cutoff, resonance, drive, filter envelope and amp envelope. A pluck and a pad in one sound, or a low pass on one oscillator and a band pass on the other.</p>
<p>In Two, the VCF and VCA show <span class="ui">OSC 1</span> and <span class="ui">OSC 2</span> tabs that switch together; the other path's curve is drawn as a grey line. The first switch to Two copies path 1 into path 2, so the sound barely changes until you move something. Modulation to Cutoff and Resonance moves both paths; <span class="ui">Cutoff 2</span> and <span class="ui">Resonance 2</span> move path 2 alone. Two uses more of the computer: path 2 counts as one more oscillator in the voice limit. Sounds saved before Paths existed play as One.</p>
<h2 id="vca">VCA: the amplifier</h2>
<p>How loud each note is over time, from key down to fade out. The curve above the sliders draws it.</p>
<dl class="controls">
<dt>Attack</dt><dd>How long a note takes to reach full volume. Short is a pluck, long is a swell.</dd>
<dt>Decay</dt><dd>How long it takes to fall from the peak to the Sustain level.</dd>
<dt>Sustain</dt><dd>The level a note holds while the key stays down.</dd>
<dt>Release</dt><dd>How long the note fades after you let go.</dd>
<dt>Level</dt><dd>The synth's volume before the effects.</dd>
</dl>

<h2 id="hacks">Hacks</h2>
<p>Effects after the synth, in the order you stack them, up to four. <span class="ui">Add a hack</span> offers, in alphabetical order, Choir, Chorus, Compressor, Delay, Drive, Ensemble, EQ, <a href="/help/effects/#filter-fx">Filter</a> (the VCF's filters on the whole sound, still or moving), Flanger, Hall, Juno chorus, <a href="/help/effects/#panner">Panner</a> (moves the sound left and right, from its own LFO or a Global LFO), Phaser, Reverb and Width. Each card has On, move up and down (<span class="ui">⋮⋮</span>), × to remove, a level meter (in and out), and More for the settings most sounds leave alone. A limiter at −1 dB is fixed last. Every effect and control is on the <a href="/help/effects/">Effects</a> page.</p>
<p>Double-click any slider to reset it.</p>

<h2 id="studio">In the Studio and on its own page</h2>
<ul>
<li><strong>In the Studio</strong>, ASTRID follows the header's tempo and plays into its own Mix channel. The Studio's Play starts it; a fresh ASTRID has no notes of its own to play until you play it, or CALLIOPE, VANE, LAYLA or LUPA do.</li>
<li><strong>On its own page</strong> (<a href="/synth/">/synth/</a>) it has a Tempo slider and its own work, separate from the Studio's. Presets are shared between the two.</li>
<li>LUPA records what you play on ASTRID and replays it as passes.</li>
</ul>

<h2 id="tips">Tips</h2>
<ul>
<li>For lush strings: two saws, a little Detune, Wander up, Unison 4 with some Spread, slow Attack and Release, and the Ensemble and Hall Hacks.</li>
<li>For a mono bass or lead: Voices Mono or Legato with a short Glide, and the Ladder model.</li>
<li>Route Manual to Cutoff and Resonance together, then sweep both with one slider.</li>
<li>Store variations of a sound in slots 1 to 0 and switch between them with the number keys while a pattern plays.</li>
</ul>
<h2 id="credits">Credits</h2>
<p>The String and Bass wavetables are made from two notes of <a href="https://github.com/nbrosowsky/tonejs-instruments">tonejs-instruments</a> by nbrosowsky, under <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. They were shortened and analysed, and the bass was also distorted and filtered. Singer is made by computer.</p>
`,
};
