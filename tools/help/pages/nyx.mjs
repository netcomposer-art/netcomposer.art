export default {
  slug: "nyx",
  nav: "NYX · Sampler",
  title: 'NYX <span class="kind">/ Sampler</span>',
  description:
    "NYX, TRIKI's sampler: sixteen pads and a step grid, the Library, Grab and Take, the region editor, Fit, Chop to pads and breaks, step locks, Instrument mode and the Hacks.",
  lede: "NYX is TRIKI's sampler: sixteen pads under a 16-step grid. Load your own sounds or find them in the Library, grab bars from the Studio, chop loops and breaks, or play a sampled instrument from the keys.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Drums from samples, chopped loops, one-shots, vocal stabs and sampled instruments. A new NYX starts empty: load a sound onto a pad, then switch on steps in its lane.</p>
<p>The page has <a href="#transport">Transport</a> (01), <a href="#pattern">Pattern</a> (02) with the <a href="#pads">pads</a> under it, <a href="#params">Params</a> for the selected pad, and <a href="#hacks">Hacks</a>. In the header:</p>
<dl class="controls">
<dt>Pads · Instrument</dt><dd>Pads plays the kit. Instrument plays one sampled instrument from a scale grid and the keys. NYX keeps both. See <a href="#instrument">Instrument mode</a>.</dd>
<dt>Master</dt><dd>The volume of everything NYX plays, after the Hacks.</dd>
<dt>Save</dt><dd>Downloads the pattern as a file: pads, steps, Hacks and the ten slots. The samples themselves stay in this browser.</dd>
<dt>Load</dt><dd>Opens a saved pattern file, or puts an audio file onto the selected pad.</dd>
<dt>Panic</dt><dd>Silences every voice and effect tail at once. NYX then sits out until you press Play.</dd>
</dl>

<h2 id="transport">Transport</h2>
<dl class="controls">
<dt>Play</dt><dd>Starts and stops NYX. In the Studio, Stop sits NYX out while the others play on, and Play brings it back on the next bar.</dd>
<dt>Hold to play</dt><dd>Effects you play live: hold a button and NYX's sound changes until you let go. Nothing is saved. <span class="ui">1/16</span> and <span class="ui">1/8</span> repeat the last sixteenth or eighth like a stutter; <span class="ui">Rev</span> plays what NYX just played backwards; <span class="ui">Half</span> plays on at half speed, an octave lower; <span class="ui">Stop</span> slows to a halt like a tape machine switched off.</dd>
<dt>Tempo · Swing</dt><dd>On NYX's own page. In the Studio every instrument shares the Studio's clock.</dd>
<dt>Status</dt><dd>What NYX is doing: stopped, playing, sitting out, or waiting to join on the next bar.</dd>
<dt>Presets</dt><dd>Ten slots, each a memory of the whole kit and pattern. Tap to recall; Shift-click or long-press to store; Option-click to clear. Keys <kbd>1</kbd> to <kbd>0</kbd> recall a slot.</dd>
</dl>

<h2 id="pattern">Pattern</h2>
<p>One lane per pad: a step that is on plays that lane's pad. Tap a lane's name to hear its pad.</p>
<dl class="controls">
<dt>Note · Accent</dt><dd>The step tool. A tap turns a step on or off, or makes it an accent (played louder). Shift-click accents with either tool. Turning a step off while its loop or long sound plays stops it; a short hit rings out.</dd>
<dt>Fill</dt><dd>Hold for a fill: steps set to play Only in Fill come in, and Not in Fill steps drop out, until you let go.</dd>
<dt>Clear</dt><dd>Turns every step off and resets lane lengths, mutes, solos and step locks. The pads keep their sounds. Undo brings it back.</dd>
<dt>M · S</dt><dd>Mute and solo a lane.</dd>
<dt>Length</dt><dd>Drag a lane's end to set how many steps it plays before it starts over. Lanes of different lengths drift against each other.</dd>
</dl>
<h3 id="locks">Step locks</h3>
<p>Long-press a step for settings that change only that step:</p>
<dl class="controls">
<dt>Velocity</dt><dd>How loud this step plays, before any accent.</dd>
<dt>Chance</dt><dd>The odds it plays each time round. 100% always.</dd>
<dt>Slice</dt><dd>Which slice it plays. <span class="ui">In order</span> plays the slice that matches the step's place, so a chopped beat plays back as it was.</dd>
<dt>Pitch</dt><dd>Moves this step up or down in semitones, on top of the pad's Tune.</dd>
<dt>Condition</dt><dd>When this step plays: always, only on some passes through the lane, only with Fill held or not, or only if the lane's last conditional step did or didn't.</dd>
<dt>Reverse</dt><dd>The pad's own way, or the other way round.</dd>
</dl>

<h2 id="pads">Pads</h2>
<p>The sixteen sounds. Keys <kbd>Q</kbd> <kbd>W</kbd> <kbd>E</kbd> <kbd>R</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> play pads 1 to 8; with <kbd>Shift</kbd>, 9 to 16. From a MIDI keyboard, C3 to D♯4 play pads 1 to 16.</p>
<ul>
<li><strong>Tap</strong> a pad to play it. While it plays, <span class="ui">■</span> stops it; <kbd>Esc</kbd> stops every pad.</li>
<li><strong>Load</strong>: tap an empty pad, or drop an audio file on it. An empty pad looks striped, with a dashed edge. Several files at once become a <a href="#folders">folder</a>.</li>
<li><strong>Double-click</strong> a name to rename. <strong>Long-press</strong> or right-click to load or remove. <kbd>Delete</kbd> removes. <strong>Drag</strong> to swap two pads, or to put one in a folder of sounds.</li>
<li>A letter badge shows the pad's <strong>choke group</strong>: pads with the same letter cut each other off, like open and closed hats.</li>
</ul>

<h3 id="folders">Folders</h3>
<p>A folder keeps up to sixteen sounds on one pad, with their steps, so a kit can hold more than sixteen. <a href="#chop">Remix</a> makes one from a loop; you can make one from any sounds.</p>
<ul>
<li><strong>Make one:</strong> press <span class="ui">Pick pads</span>, tick the pads that belong together, then <span class="ui">Put in a folder</span>. Or drop several files, or a folder from your computer, on a pad. If that pad has a sound, the new folder takes the next empty pad.</li>
<li><strong>Open and close</strong> it with its icon. Open, the pads, their keys and your MIDI pads play what's inside. <kbd>Esc</kbd> closes it. It plays on either way.</li>
<li><strong>Hear it:</strong> while NYX is stopped, the folder's name or pad plays its two bars once; again stops it.</li>
<li><strong>Add</strong> a sound by dragging its pad onto the folder. <strong>Take out:</strong> open the folder, <span class="ui">Pick pads</span>, then <span class="ui">Move to the kit</span>. <span class="ui">Ungroup</span> puts all its sounds back on empty pads. Each has an Undo.</li>
<li><strong>Level</strong>, on every open folder, turns all of it up or down, over each pad's own level. Double-click for 0 dB. Type over the folder's name to rename it.</li>
<li>One NYX holds up to four folders, remixes included.</li>
</ul>

<h2 id="library">Library</h2>
<p>Openly licensed sounds, each checked by a person, found by plain words. Press <span class="ui">Library</span> to open it.</p>
<dl class="controls">
<dt>Search</dt><dd>Plain words: a role (kick, snare, hat, clap, tom, perc, cymbal, fx) and a sound (punchy, tight, dark, bright, long, soft). Add <em>kit</em> for a whole kit.</dd>
<dt>Sources</dt><dd>The shelf on musicmatter.art; <span class="ui">My samples</span>, a local folder of yours that NYX only reads and never uploads; or both together.</dd>
<dt>Play · Load</dt><dd>Play hears a sound at the level it will have on a pad. Load puts it on the selected pad, named after it and with its credit; the steps stay. Undo brings the old sound back.</dd>
<dt>Build kit</dt><dd>Fills pads 1 to 8 with a kit for your words (kick, snare, clap, hats, tom, perc, fx). The pattern stays; one Undo puts all eight back.</dd>
<dt>Credits</dt><dd>Every Library sound on the pads: who made it, its licence and its source. Saved patterns, slots and Studio Scenes keep these credits. CC0 needs no credit (NYX credits it anyway); BY needs credit; BY-SA needs credit and the same licence on what you make.</dd>
</dl>
<p>The Library needs the internet. My samples works offline.</p>

<h2 id="params">Params: the selected pad</h2>
<p>Everything about the selected pad. Folded, each group's line shows its settings.</p>
<h3 id="region">Region</h3>
<dl class="controls">
<dt>Waveform</dt><dd>The part between Start and End is what plays; lines mark slices; a cursor follows playback. Click it to open the large region editor.</dd>
<dt>Mode</dt><dd><span class="ui">One-shot</span> plays on until the end or the lane's next hit (good for drums). <span class="ui">Gate</span> plays only as long as its step or key, then fades by Decay (good for chopping long sounds). <span class="ui">Loop</span> plays round and round until the pad plays again or the music stops.</dd>
<dt>Direction</dt><dd>Forwards, backwards, or forwards then back.</dd>
<dt>Start · End</dt><dd>Where the pad starts and stops in the sample.</dd>
<dt>Slices · Chop</dt><dd>Cuts the played part into 2 to 16 pieces; each step plays the next piece. Chop cuts at equal spacing or where the hits start. Off plays the whole part every time.</dd>
<dt>Retrigger</dt><dd><span class="ui">Cut</span>: each hit starts the sound again. <span class="ui">Let it finish</span>: hits while it still plays are skipped (they show striped).</dd>
</dl>
<h3 id="region-editor">The region editor</h3>
<p>The large view of the pad's sample. Click the waveform to play from Start; Ctrl-click plays from the clicked point. Drag Start and End (arrow keys nudge them).</p>
<ul>
<li><strong>Length</strong>: Free (wherever End is), or a note value or bars at the tempo, so End follows Start.</li>
<li><strong>Hits</strong>: how many hits NYX finds in the sound. Start and End snap to them. <span class="ui">To a hit</span> ends the pad just before the next hit; <span class="ui">Land on hits</span> makes Start jump from hit to hit.</li>
<li><strong>Loop</strong> (Loop mode): <span class="ui">Start to End</span> loops the whole region. <span class="ui">Sustain</span> plays to Loop end once, loops between Loop start and Loop end while held, then plays on to End. <strong>Let go</strong>: play on to End, or fade out over Decay. <strong>Crossfade</strong> (12 ms by default) and <strong>Snap</strong> to zero crossings keep the seam smooth.</li>
<li><strong>Start and Length modulation</strong>: NYX's own LFO, a Global LFO, or one of ARIA's signals can move Start or the length while you play. A move lands on the next hit.</li>
<li><strong>Reset</strong> puts the whole sample back, Free length, nothing moving.</li>
</ul>
<h3 id="tune-shape">Tune &amp; shape</h3>
<dl class="controls">
<dt>Speed</dt><dd>Under the pad's wave: how fast the sample plays, its pitch kept. A loop fitted to bars stays in them: <span class="ui">2x</span>, <span class="ui">3x</span> and <span class="ui">4x</span> play it that many times, and at <span class="ui">0.5</span> it takes twice as long and its steps wait for the end. A one-shot plays once, shorter or longer. The steps don't move. While the pattern plays, a new speed comes in on the pad's next hit. A pad not at <span class="ui">1.0</span> shows its speed in its corner.</dd>
<dt>Tune · Fine</dt><dd>Pitch in semitones (up to two octaves either way) and cents. Higher also plays faster, like a record, unless the pad is fitted with Keep pitch on.</dd>
<dt>Fit</dt><dd>Makes the pad last exactly this many bars at the tempo, and keeps it in time when the tempo changes. <strong>Keep pitch</strong> on stretches without changing the pitch; off, it speeds up or slows down like a record. Far past ×0.75 to ×1.5 the sound may smear.</dd>
<dt>Auto-fit</dt><dd>On: a loop that arrives with its tempo (from My samples, the Picker, or a name like <code>Loop_100_Am</code>) is fitted to its bars with Keep pitch. One-shots never are.</dd>
<dt>Sounds from the Picker</dt><dd>A sound the Picker moved to your song's key arrives with that amount on Tune. Change it as you like; set Tune to 0 to hear the sound as it was recorded. <span class="ui">Undo fit and tune</span> takes both back on a loop. If your song's key changes later, pads you already have stay as they are.</dd>
<dt>Attack · Decay</dt><dd>How each hit fades in and dies away. Decay all the way up is Hold: no fade.</dd>
<dt>Cutoff · Resonance</dt><dd>One filter knob: left of centre cuts the highs, right of centre cuts the lows; centre leaves the pad open.</dd>
</dl>
<h3 id="output">Output</h3>
<dl class="controls">
<dt>Level</dt><dd>How loud this pad plays, in dB. 0 dB is the house level; double-click to go back to it.</dd>
<dt>Normalize</dt><dd>On, the pad plays at the Library's level, so a quiet file fits the kit. Grabs and Takes are at mix level already.</dd>
<dt>Pan</dt><dd>Left or right. C is the centre.</dd>
<dt>Choke</dt><dd>Pads in the same group cut each other off. None lets it ring.</dd>
<dt>Clear pad</dt><dd>Removes this pad's sample and settings; its steps stay. Undo brings it back.</dd>
</dl>
<h3 id="grab">Grab and Take</h3>
<p>Brings sound from the Studio onto the selected pad.</p>
<dl class="controls">
<dt>From</dt><dd>The master mix, or one instrument's channel.</dd>
<dt>Grab</dt><dd>Copies the bars that just played, cut on the bar lines (the music must be playing). One bar is cut into 16 slices with every step on; longer grabs are sliced at the hits. It asks before replacing a pad that has a sound.</dd>
<dt>Take</dt><dd>Records the source onto the pad in whole bars until you press again, up to four minutes. Takes of up to 8 bars loop.</dd>
<dt>Undo</dt><dd>Puts back what a Grab, Take, sent take, sent snippets (all of them at once), Library load or Build kit replaced. <kbd>⌘Z</kbd> / <kbd>Ctrl+Z</kbd> does the same.</dd>
</dl>
<p>LUCY can also send a take to a NYX pad (see <a href="/help/lucy/#send">LUCY</a>).</p>

<h2 id="chop">Chop to pads, and breaks</h2>
<p><strong>Chop to pads</strong> cuts the selected pad's sound into up to 16 slices, one per pad, to play by hand or rearrange in the pattern.</p>
<dl class="controls">
<dt>Mode</dt><dd>Where the hits start (each slice is one hit), Even (16, 8 or 4 equal parts) or Beats (every beat, eighth or sixteenth at the sound's tempo). Sensitivity finds quieter or only the strongest hits. With more hits than slices, the loudest get their own; a quieter one plays as part of the hit before it.</dd>
<dt>First pad · Count</dt><dd>The pad the first slice goes on, and the most slices to make.</dd>
<dt>Play back</dt><dd>Writes steps that play the slices in order, so the pattern sounds like the original.</dd>
<dt>More</dt><dd>The tempo used, Choke (a new slice stops the last) and Snap to hits.</dd>
<dt>Clean edges</dt><dd>Re-cuts the slices at the quiet point before each hit, so a slice played alone doesn't click.</dd>
</dl>
<p><strong>Remix</strong> works on a pad that holds a loop of one or two bars (a longer one gives its first two). Hold Shift with the pointer over the pad and press <span class="ui">Remix</span>, or pick it from the pad's menu: right-click, or press and hold on a touch screen. One press turns the loop into a folder and plays a first new version. Your other pads and their steps stay as they are.</p>
<ul>
<li><strong>The folder icon</strong>, on the row and on the pad, opens and closes the folder. <strong>Its name</strong> plays the loop.</li>
<li><strong>Open:</strong> the sixteen pads, their keys and your MIDI pads play the slices, which show under the folder on the grid. <strong>Closed</strong> (<span class="ui">Close</span> or <kbd>Esc</kbd>): they are your kit's again. The remix plays in the loop's place either way.</li>
<li><span class="ui">M</span> and <span class="ui">S</span> on the folder mute or solo all of it; each slice has its own too.</li>
<li>Up to sixteen slices in a folder, one folder open at a time. <span class="ui">Back to one loop</span> takes a folder away, with an Undo.</li>
</ul>
<p>With a folder open, Threads is under the pads. A break chopped to pads by hand gets the same panel.</p>
<ul>
<li><strong>Threads:</strong> the break as played is on top, the new version below, and a thread joins each new hit to where it came from. Each hit is sorted as kick, snare, hat or other; tap its tag to change it.</li>
<li><span class="ui">Close</span> to <span class="ui">Far</span> sets how far a version goes from the break; <span class="ui">Dry</span> to <span class="ui">FX</span> sets how many hits get stutter, reverse, pitch, stretch or gate. <span class="ui">Roll again</span> gives another version.</li>
<li>Drag a hit from the top row down, or click one below to swap it, give it an effect or silence it. What you set by hand has a dot and stays through every roll, until you press <span class="ui">Give back</span>.</li>
<li><strong>Versions:</strong> every version you land on is saved with your song: the latest 24, and up to 40 you star. Click one to go back to it. Undo never removes a version.</li>
<li><span class="ui">New</span> and <span class="ui">As played</span> compare the two. On a wide screen the corner icon gives Threads the whole page; Esc goes back.</li>
<li><span class="ui">More</span> keeps bar 1 as played, picks the effects a roll may use, and sets Crunch, first in the Hacks, for an old sampler's grit.</li>
</ul>
<p>It all works while stopped: a change plays the two bars once so you hear it.</p>

<h2 id="instrument">Instrument mode</h2>
<p>Play one sampled instrument, like a piano or an oboe, from a scale grid on the pads and from the keys.</p>
<dl class="controls">
<dt>Load</dt><dd>Loads a folder of note samples, or one with an <code>.sfz</code> file. You check the key map and the detail, then load.</dd>
<dt>Velocity</dt><dd>How hard the computer keys play, 1 to 127. <kbd>C</kbd> and <kbd>V</kbd> step one dynamic softer or louder (ppp to fff). Pads can play louder the higher you hit them, or all at the keys' velocity.</dd>
<dt>Layers</dt><dd>How many of the instrument's velocity layers are loaded. More layers sound more natural and use more memory.</dd>
<dt>Stages · Identity</dt><dd>Load up to four instruments as stages. Identity moves between them, crossfading the two either side; a Modulation row can move it.</dd>
<dt>Edit loops</dt><dd>Each sample's sustain loop and crossfade, so the seam is smooth while a key is held.</dd>
</dl>
<p>NYX doesn't keep the instrument's files after a reload; it asks for the folder again when you need more layers.</p>

<h2 id="modulation">Modulation</h2>
<p>Three rows that move NYX's sounds from the Studio's <a href="/help/olga/">Global LFOs</a> or <a href="/help/aria/">ARIA</a>, for the whole NYX.</p>

<h2 id="hacks">Hacks</h2>
<p>Effects on everything NYX plays, in order: Crunch, Filter, Drive, Compressor. They are saved with the pattern and its slots, and each has its own switch.</p>
<dl class="controls">
<dt>Crunch</dt><dd>An old sampler's converter: <strong>Rate</strong> from 44.1 kHz (clean) down to 4 kHz with no filter, so highs fold back down as grit; <strong>Bits</strong> from 16 (clean) down to 4 (12 is the SP-1200). More: <strong>Steps</strong> Hard or Smooth.</dd>
<dt>Filter</dt><dd>Low pass, High pass or Band pass, with Cutoff and Resonance.</dd>
<dt>Drive</dt><dd>Drive, Output, Mix; More: Curve (Smooth or Acid), Tone, Bias.</dd>
<dt>Compressor</dt><dd>Threshold, Ratio, Attack, Release, Makeup, with the In / GR / Out gauge.</dd>
</dl>
<p>See the <a href="/help/effects/#crunch">Effects</a> page for each control.</p>

<h2 id="studio">In the Studio and on its own page</h2>
<ul>
<li><strong>Where the audio lives:</strong> samples stay in this browser. Save files and Scenes carry the pattern and settings, not the audio.</li>
<li><strong>With CALLIOPE</strong>, your pattern keeps its hits and pads set to follow take the chord's root (within six semitones of the sample's own note). Drum pads stay at their own pitch. <span class="ui">Take the pitch back</span> stops it.</li>
<li><strong>LUPA</strong> records what you play on NYX's pads and replays it.</li>
<li><strong>Offline</strong>, the Library and the Picker wait for the internet; your loaded pads and My samples play.</li>
</ul>

<h2 id="tips">Tips</h2>
<ul>
<li>Grab one bar of the master, then roll Pattern on it for instant variations of your own groove.</li>
<li>Set a long pad to Gate and chop it with Slices for stabs that follow the grid.</li>
<li>Give open and closed hats the same choke group.</li>
</ul>
`,
};
