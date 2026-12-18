export default {
  slug: "lupa",
  nav: "LUPA · Looper",
  title: 'LUPA <span class="kind">/ Looper</span>',
  description:
    "LUPA, TRIKI's song looper: jam in laps, every lap becomes a pass; Play and Record, Setup, passes, sections and the song, voice passes, merge and groups, and MIDI export.",
  lede: "LUPA works like a tape loop that goes round and round. You add something each time around; every lap you play into becomes a pass that replays through the same instrument.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Building a song by playing, not by editing. Start the loop, play ASTRID, NYX or CALLIOPE, and on the next lap you hear it back while you add the next part. Mute, solo, star and undo passes as you go. Group passes into sections (Intro, Verse, Chorus) and record the order you play them in as the song.</p>
<p>Add LUPA from the Mix's Add list (Looper); there is one per Studio. With LUPA in the Studio, the Studio's Play can run LUPA's song: see <a href="/help/studio/#play-mode">What Play plays</a>. Everything stays in this browser.</p>

<h2 id="jam">Jam: Play and Record</h2>
<dl class="controls">
<dt>Play · Record</dt><dd><span class="ui">Play</span>: the loop plays and you can try things on any instrument; nothing is recorded. <span class="ui">Record</span>: every lap from the next bar 1 becomes a pass (pressed in a lap's first beat, that lap). <kbd>Shift+Space</kbd> anywhere switches to Record. Press Play to stop recording at once: the lap so far is kept.</dd>
<dt>Start</dt><dd>Starts the loop. In Play it starts at once. In Record (an empty song always records) it uses Count-in or Wait, as set, then every lap is a pass. <kbd>Space</kbd> anywhere.</dd>
<dt>Stop</dt><dd>Stops the Studio. A lap you were in is kept if it has notes.</dd>
<dt>Undo · Redo</dt><dd>Undo drops this lap if it has notes, else the last pass. Redo brings back what Undo took. <kbd>Backspace</kbd> and <kbd>Shift+Backspace</kbd>, anywhere.</dd>
</dl>
<p>The ring shows where the loop is, for example <span class="ui">3 / 8</span> and the pass being recorded.</p>

<h2 id="setup">Setup</h2>
<dl class="controls">
<dt>Tempo</dt><dd>The song's tempo: the Studio's. It locks once Pass 1 exists.</dd>
<dt>Length</dt><dd>How long one lap is. Locked once Pass 1 exists.<span class="range">1 to 32 bars · default 8</span></dd>
<dt>Time</dt><dd>The song's time signature. Length, the click, Wait, shifting and Export MIDI follow it.<span class="range">2/4 to 9/4 · default 4/4</span></dd>
<dt>Start</dt><dd>How a recording begins. <span class="ui">Count-in</span>: one bar of clicks, counted over every tab, then the pass. <span class="ui">Wait</span>: it waits for the first sound from any instrument, and the loop starts on that beat. In Play, Start is off and the loop starts at once. A first note played a little early (up to 150 ms, never more than a 16th) counts for the first beat.</dd>
<dt>Instruments</dt><dd><span class="ui">Sit out</span>: only your passes, the click and what you play. <span class="ui">Play along</span>: every instrument's own pattern plays under the song.</dd>
<dt>Metronome · Click</dt><dd>A click on every beat while you jam, and its volume. It is never in Rec, Keep or an export.<span class="range">default 50%</span></dd>
<dt>Quantize · Strength</dt><dd>Moves notes onto the grid when they replay (Off, 1/4, 1/8, 1/8T, 1/16, 1/32), and how far (50, 75 or 100%). Off plays them as you played them. Passes always keep what you played.</dd>
</dl>

<h2 id="passes">Passes</h2>
<p>Each pass is a row with its instrument's tag, an activity strip and its controls. Up to 32 passes; when it is full, delete one to record.</p>
<dl class="controls">
<dt>M · S</dt><dd>Mute or solo the pass at once. Mute wins over solo.</dd>
<dt>Volume</dt><dd>This pass's level. Notes play softer as it goes down.</dd>
<dt>☆</dt><dd>Star the passes you like. <span class="ui">Clear unstarred</span> deletes the rest.</dd>
<dt>Q · Strength</dt><dd>The pass's own quantize. <span class="ui">Q · Song</span> follows the Setup; <span class="ui">Q 1/16</span> is its own grid. Notes move on replay; the pass keeps what you played.</dd>
<dt>Repeat</dt><dd>A pass shorter than the song: <span class="ui">×N</span> repeats it to fill the song; <span class="ui">once</span> plays it once.</dd>
<dt>Shift</dt><dd>Moves the pass a bar earlier or later, wrapping at the song's end.</dd>
<dt>Delete</dt><dd>Deletes the pass. Undo brings it back.</dd>
</dl>
<h3 id="pass-kinds">Kinds of pass</h3>
<ul>
<li><strong>Note passes</strong>: what you played on ASTRID, NYX (and through Layers), or what CALLIOPE played. A newer CALLIOPE pass on the same instrument replaces the older one.</li>
<li><strong>Pattern passes</strong>: an instrument's own pattern, recorded once and again when it changes. It doesn't replay while that instrument plays its pattern itself.</li>
<li><strong>Knob passes</strong>: the knobs you moved in a lap. They move again on replay. If you grab a knob yourself, the pass lets go of it until the lap ends.</li>
<li><strong>Voice passes</strong>: audio from LUCY's mic. See <a href="#voice">Voice passes</a>.</li>
</ul>
<h3 id="select">Select, merge and group</h3>
<p>Click a pass to select it; Shift-click adds more. With more than one selected:</p>
<dl class="controls">
<dt>Merge</dt><dd>Note passes of the same instrument, heard and in the same sections, become one pass that plays exactly as they did. <span class="ui">Split</span> brings them back any time later.</dd>
<dt>Group</dt><dd>Puts the selected passes under one name. Fold a group to save space; it plays as before. A group has its own mute, solo and level on top of each pass's own. Ungroup leaves the passes as they were.</dd>
</dl>

<h2 id="voice">Voice passes</h2>
<p><span class="ui">+ Voice</span> records the next whole loop from <a href="/help/lucy/">LUCY</a>'s mic as a voice pass, then LUPA is back in Play. Stopped, it starts the jam. With no LUCY yet, it adds one.</p>
<ul>
<li>LUCY's <strong>mic threshold</strong> (default −45 dB) decides what counts: a loop quieter than it the whole way leaves nothing.</li>
<li><strong>Normalize</strong> plays each voice pass at the same voice level (peaks under −3 dB). Off plays it as recorded. The audio never changes.</li>
</ul>

<h2 id="sections">Sections and the song</h2>
<dl class="controls">
<dt>Sections</dt><dd>Parts of your song (Intro, Verse, Chorus), each with its own bars and passes. Tap one, or press <kbd>1</kbd> to <kbd>9</kbd>, to play it next; it starts when the loop ends. Double-click to rename.</dd>
<dt>+ (new section)</dt><dd>A new section copied from the one selected: its bars and the passes in it. A pass you record plays only in the section it was recorded in. Check or uncheck passes to choose what plays in a section.</dd>
<dt>Record song</dt><dd>Records which sections you play, lap by lap, from the next bar 1. Stop ends it and makes it the song.</dd>
<dt>Song</dt><dd>Plays the song from start to end, then stops. Drag sections into it, drag blocks to move them (Option-drag copies), click a block for its times, Duplicate, Rename, Remove, or make it a section of its own.</dd>
<dt>Ruler</dt><dd>Drag across bar numbers to repeat just those bars; click one to repeat it. Double-click to clear.</dd>
</dl>

<h2 id="songs">Songs and export</h2>
<dl class="controls">
<dt>Songs</dt><dd>Your songs in this browser: open, rename or delete one.</dd>
<dt>New song</dt><dd>Starts a new song at the Studio's tempo. The current one stays in Songs.</dd>
<dt>Export MIDI</dt><dd>Exports every pass you hear as MIDI into a folder you pick: one file with all passes (a track per pass) and one file per pass, as heard, with a README.txt.</dd>
</dl>
<p>A Studio Scene saves LUPA's song with it.</p>

<h2 id="tips">Tips</h2>
<ul>
<li>Set Start to Wait so the first lap begins exactly on your first note.</li>
<li>Record a few takes of a part, star the best, then Clear unstarred.</li>
<li>Play in 5/4 or 7/4: set Time and Length before Pass 1. Length locks once a pass exists.</li>
</ul>
`,
};
