export default {
  slug: "petra",
  nav: "PETRA · Rhythm",
  title: 'PETRA <span class="kind">/ Rhythm</span>',
  description:
    "PETRA, TRIKI's drum machine: transport and pattern slots, the eleven-lane step grid, moves, kits and Deep drums, per-drum sound, and the Filter, Drive and Compressor Hacks.",
  lede: "PETRA is TRIKI's drum machine: eleven drum lanes on a 16-step grid, a Classic kit and four Deep kits, and three effects on the whole kit.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Beats. Click squares to add hits, click a drum's name to shape its sound, and save variations in the ten slots. PETRA's hits can also move settings in other instruments: ASTRID, OLIVE and VANE list PETRA's drums as modulation sources.</p>
<p>The page has three modules: <a href="#transport">Transport</a> (01), <a href="#pattern">Pattern</a> (02) and <a href="#hacks">Hacks</a> (03). In the header: <span class="ui">New</span> starts over with the default kit, every lane empty and every slot cleared (Undo in the message brings it back), and <span class="ui">Panic</span> silences every sound still ringing while the beat keeps playing.</p>

<h2 id="transport">Transport</h2>
<dl class="controls">
<dt>Play</dt><dd>Starts and stops the beat; <kbd>Space</kbd> does the same. When it reads <span class="ui">Tap to join</span>, the beat is already playing elsewhere: tap and PETRA comes in on the next bar.</dd>
<dt>Surprise me</dt><dd>Fills all ten slots with new grooves and plays the first. Undo (or <kbd>⌘Z</kbd> / <kbd>Ctrl+Z</kbd>) puts everything back.</dd>
<dt>Tempo</dt><dd>The speed in beats per minute, on PETRA's own page. In the Studio the header's BPM sets it.<span class="range">40 to 240 BPM</span></dd>
<dt>Tap</dt><dd>Tap it in time with the music, two taps or more, and Tempo follows.</dd>
<dt>Swing</dt><dd>Pushes every second 16th note later for a shuffled feel. In the Studio this is the Studio's one swing.<span class="range">50% (straight) to 75%</span></dd>
</dl>

<h2 id="presets">Presets: slots and library</h2>
<p>Your grooves: the ten slots (your Favs, keys <kbd>1</kbd> to <kbd>0</kbd>) and the library of factory grooves and your own. Folded, the line says how many slots hold a pattern and which is playing.</p>
<dl class="controls">
<dt>Slots 1 to 0</dt><dd>Click a saved slot to play it; while playing, it switches on the next bar. Shift-click or long-press saves the pattern into a slot. Option-click clears one (Undo in the message puts it back).</dd>
<dt>The groove now</dt><dd>Its name and where it is from. <span class="ui">Edited</span> means you changed it since you loaded it. ‹ › step through the list; the tempo stays.</dd>
<dt>Save · Save as…</dt><dd>Save keeps your changes in this groove. On a factory or shared groove it asks for a name and keeps it under Mine. Save as… keeps the groove as a new one with a name, category and tags.</dd>
<dt>Library</dt><dd>Factory grooves and yours, by category, with search and All · Factory · Mine · Shared. Click one to play it (the tempo stays). ☆ puts it on a slot; ⋯ to rename, tag, copy a link or delete. Import adds grooves from a library file, or opens an older <code>.rhythm</code> file. Export downloads your own and shared grooves as one file. The library works as in <a href="/help/astrid/#library">ASTRID</a>, including the <a href="/help/astrid/#preset-folder">presets folder</a>.</dd>
</dl>

<h2 id="pattern">Pattern</h2>
<p>One lane per drum, one square per 16th note. The lanes, top to bottom: <strong>Kick</strong>, <strong>Snare</strong>, <strong>Clap</strong>, <strong>Rim</strong>, <strong>Hat</strong> (closed; it cuts the open hat short), <strong>Open</strong> (open hat), <strong>Ride</strong>, <strong>Crash</strong>, <strong>Tom</strong>, <strong>Metal</strong> (a clanging, bell-like hit) and <strong>Shaker</strong>.</p>
<dl class="controls">
<dt>Note · Accent</dt><dd>The step tool. In Note mode a click adds or removes a hit. In Accent mode a click adds or removes an accent, a louder hit. Shift-click accents in Note mode.</dd>
<dt>Step editor</dt><dd>Long-press a square to set that step's <strong>velocity</strong> (how hard it hits) and <strong>chance</strong> (how often it plays: 100% every time, 50% about every other time; steps under 100% show dimmed).</dd>
<dt>Fill</dt><dd>Hold it for a fill over the last beat: a snare roll, tom answers, the closed hat drops out. Let go and the pattern is as it was.</dd>
<dt>Clear</dt><dd>Turns every square off on every lane. Sounds and lengths stay. Undo takes it back.</dd>
<dt>M · S</dt><dd>Mute a lane; solo it (solo several to hear them together).</dd>
<dt>Drum name</dt><dd>Click to shape its sound below. Shift- or Cmd-click adds it to the lanes the Moves act on.</dd>
<dt>Length handle</dt><dd>Drag the end of a lane to set how many steps it plays before it starts over. A shorter lane drifts against the others for shifting patterns.</dd>
<dt>Re-roll (dice)</dt><dd>New steps for this lane only; its sound and length stay. Undo takes it back.</dd>
</dl>
<p>On a phone, a lane at a time shows on large pads. Use ‹ › to change lanes; tap the lane's name, then a pad, to set where the lane ends.</p>
<h3 id="moves">Moves</h3>
<p>Moves act on the selected lanes (Shift-click names to select several).</p>
<dl class="controls">
<dt>Shift</dt><dd>Left or Right moves every hit one step, wrapping round. Random shifts all selected lanes by the same random amount. Reverse plays them backwards.</dd>
<dt>Groove</dt><dd>Moves the accents and velocities from hit to hit; the hits stay where they are. Left: each hit takes the next one's. Right: the previous one's.</dd>
<dt>Hits</dt><dd>Shuffle trades hits between two or more selected lanes, step by step. Mutate moves or adds one or two hits on each selected lane, so the part evolves.</dd>
</dl>

<h2 id="sound">Sound: kits</h2>
<p>The whole kit's sound. The pattern stays as it is.</p>
<dl class="controls">
<dt>Kit</dt><dd>The kit every drum plays: <span class="ui">Classic</span> (PETRA's original voices) or a Deep kit: <span class="ui">808</span>, <span class="ui">Lo-fi</span>, <span class="ui">Linn</span>, <span class="ui">Minimal</span>. ‹ › step through them. <span class="ui">Mixed</span> shows when drums play different kits.</dd>
<dt>Save kit</dt><dd>Keeps this mix of drums as your own kit, with each drum's sound and the character, to pick again later. Saved kits can be renamed or deleted (Undo brings one back); songs that used a kit keep playing as they were.</dd>
<dt>Room · Grit · Hiss</dt><dd>The character of the Deep drums: a small room around them (Classic drums stay dry), bit and sample-rate crush for an old sampler's grit, and tape hiss and vinyl crackle while they play. 0 is off for each.</dd>
<dt>More: Saturation · Low cut · High cut</dt><dd>Warm saturation on the Deep drums, and cuts that take the rumble or the top off them.</dd>
</dl>

<h2 id="params">Params: one drum's sound</h2>
<p>The sound of the selected lane. Click a drum's name in the grid to pick another.</p>
<dl class="controls">
<dt>Source</dt><dd>Where this drum's sound comes from: Classic or one of the Deep kits. Only this drum changes; it remembers its settings on each kit. <span class="ui">Use kit</span> puts it back on the kit the others play.</dd>
<dt>Tune</dt><dd>The drum's pitch. Lower is deeper.</dd>
<dt>Decay</dt><dd>How long each hit rings before it fades.</dd>
<dt>Tone</dt><dd>How bright the hit is.</dd>
<dt>Snap</dt><dd>How sharp the start of each hit is.</dd>
<dt>Drive</dt><dd>Saturation on this drum alone. 0 is clean.</dd>
<dt>Level</dt><dd>How loud this lane is.</dd>
<dt>Pan</dt><dd>Where it sits, left to right (C is the centre). New kits start from the drummer's seat.</dd>
<dt>Width</dt><dd>Ride and Crash: how wide the cymbal's wash spreads. 0% is a point.</dd>
</dl>
<p>Some drums read these sliders their own way, and each slider's help in the page says how. Ride and Crash: Tune is the tone in kHz, Decay about how long it rings in seconds, Tone the wash under the stick, Snap the stick's click. Shaker: Tune is the shell's resonance, Snap how many beads, Drive how quickly each stroke swells in.</p>
<p>A drum on a Deep kit shows a picture of its loudness over time (click it to hear the drum) and these sliders: <strong>Tune</strong> (semitones), <strong>Decay</strong> (100% is the kit's own), <strong>Body</strong> (tone against noise), <strong>Snap</strong>, <strong>Noise</strong> (its colour), <strong>Sizzle</strong>, <strong>Drive</strong> and <strong>Level</strong> (dB; 0 dB is the kit's own).</p>

<h2 id="hacks">Hacks</h2>
<p>Effects on the whole kit, always in this order: Filter, Drive, Compressor. They are saved with the pattern and its slots. Each has an On/Off switch; off, the sound passes untouched and the settings are kept.</p>
<dl class="controls">
<dt>Filter</dt><dd><strong>Mode</strong>: Low pass, High pass, Band pass. <strong>Cutoff</strong>: where it cuts; in Low pass, all the way up is open. The curve draws it: low pitches on the left, high on the right.</dd>
<dt>Drive</dt><dd><strong>Drive</strong> (dB), <strong>Output</strong> (dB, to match loudness), <strong>Mix</strong> (driven against clean). More: <strong>Curve</strong> (Smooth or Acid), <strong>Tone</strong>, <strong>Bias</strong>.</dd>
<dt>Compressor</dt><dd><strong>Threshold</strong>, <strong>Ratio</strong>, <strong>Attack</strong>, <strong>Release</strong>, <strong>Makeup</strong>. The gauge shows what goes in, how much it turns down (GR) and what comes out.</dd>
<dt>Meter</dt><dd>How loud the kit is right now, after the Hacks.</dd>
</dl>
<p>Details for each are on the <a href="/help/effects/#drive">Effects</a> page.</p>

<h2 id="studio">In the Studio and on its own page</h2>
<ul>
<li><strong>In the Studio</strong>, PETRA follows the header's tempo and swing and plays into its own Mix channel. Its Play plays PETRA alone; the Studio's Play brings it in with the others.</li>
<li><strong>On its own page</strong> (<a href="/rhythm/">/rhythm/</a>), PETRA has its own tempo. With other TRIKI tabs open in the same browser it joins them on one shared beat (<a href="/help/glossary/#nc-sync">NC Sync</a>).</li>
<li>PETRA takes no notes: CALLIOPE and MIDI keyboards don't play it. Its drums do drive modulation in other instruments.</li>
</ul>

<h2 id="tips">Tips</h2>
<ul>
<li>Shorten the Hat or Shaker lane to 12 or 7 steps for patterns that shift against the kick.</li>
<li>Drop a step's chance to 60% on the hats for a part that never repeats exactly.</li>
<li>Start with Surprise me, keep the slots you like, and build from there.</li>
</ul>
`,
};
