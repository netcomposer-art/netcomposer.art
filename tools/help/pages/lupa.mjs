export default {
  slug: "lupa",
  nav: "LUPA · Looper",
  title: 'LUPA <span class="kind">/ Looper</span>',
  description:
    "LUPA, TRIKI's song looper: jam in laps, every lap becomes a pass; the bar across the top, passes and their editor, sections and the song, voice passes, merge and groups, and MIDI export.",
  lede: "LUPA works like a tape loop that goes round and round. You add something each time around; every lap you play into becomes a pass that replays through the same instrument.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Building a song by playing. Start the loop, play ASTRID, NYX or CALLIOPE, and on the next lap you hear it back while you add the next part. Mute, solo, star and undo passes as you go, and click a pass to change what is in it. Group passes into sections (Intro, Verse, Chorus) and record the order you play them in as the song.</p>
<p>Add LUPA from the Mix's Add list (Looper); there is one per Studio. With LUPA in the Studio, the Studio's Play can run LUPA's song: see <a href="/help/studio/#play-mode">What Play plays</a>. Everything stays in this browser.</p>

<h2 id="jam">Play and Record</h2>
<p>The bar across the top holds everything that runs the loop, and it stays there while you scroll. Hover over any part of it for a hint.</p>
<dl class="controls">
<dt>Start · Stop</dt><dd>Starts the loop. In Play it starts at once. In Record (an empty song always records) it uses Count-in or Wait, as set, then every lap is a pass. <kbd>Space</kbd> anywhere. Stop stops the Studio; a lap you were in is kept if it has notes.</dd>
<dt>Play · Record</dt><dd><span class="ui">Play</span>: the loop plays and you can try things on any instrument; nothing is recorded. <span class="ui">Record</span>: every lap from the next bar 1 becomes a pass (pressed in a lap's first beat, that lap). <kbd>Shift+Space</kbd> anywhere switches to Record. Press Play to stop recording at once: the lap so far is kept.</dd>
<dt>Bar</dt><dd>Where the loop is, for example <span class="ui">3 / 8</span>, with a thin line for the lap. The words beside it say what is happening: the section playing, a count-in, waiting, or the pass being recorded.</dd>
<dt>Metronome</dt><dd>The metronome button turns the click on or off: filled is on, and its needle swings with the beat. The slider beside it is the click's volume (on a phone it is in Setup). The click is never in Rec, Keep or an export.<span class="range">default 50%</span></dd>
<dt>Undo · Redo</dt><dd>Undo takes back the last thing you did, then the one before it: what you played in this lap, a recorded pass, an edit, a <a href="#sections">check mark</a>, a longer loop, a merge or a split, passes you moved or grouped, sections and steps you added to the song, and everything you deleted or cleared. A deleted pass comes back in its place with all its settings, and a voice pass with its sound. Point at the button to see what is next. Redo does it again. Mute, Solo, level, star, Hide, names and the settings in the bar are not in it. Undo starts empty after a reload or when you open another song. <kbd>⌘Z</kbd> and <kbd>⇧⌘Z</kbd> (<kbd>Ctrl</kbd> on Windows) in LUPA, or <kbd>Backspace</kbd> and <kbd>Shift+Backspace</kbd> anywhere.</dd>
</dl>

<h2 id="setup">Setup</h2>
<p>On the right of the bar. On a phone it folds to one line; tap <span class="ui">Setup</span> to open it.</p>
<dl class="controls">
<dt>Tempo</dt><dd>The song's tempo: the Studio's. It locks once Pass 1 exists.</dd>
<dt>Length</dt><dd>How long one lap is. Once there are passes it only gets longer, and what is there repeats (see <a href="#grow">A longer loop</a>).<span class="range">1 to 32 bars · default 8</span></dd>
<dt>Time</dt><dd>The song's time signature. Length, the click, Wait, shifting and Export MIDI follow it.<span class="range">2/4 to 9/4 · default 4/4</span></dd>
<dt id="key">Key</dt><dd>The key the song is in, for LUCY's <a href="/help/lucy/#tune">Match song</a>. LUPA suggests one from the notes you record, shown with a question mark until you choose; a dash means the notes don't say yet. Changing it never changes what plays.</dd>
<dt>Recording starts</dt><dd>How a recording begins. <span class="ui">Count-in</span>: one bar of clicks, counted over every tab, then the pass. <span class="ui">No count-in</span>: at once. <span class="ui">Wait</span>: it waits for the first sound from any instrument, and the loop starts on that beat. In Play it is greyed: the loop starts at once. A first note played a little early (up to 150 ms, never more than a 16th) counts for the first beat.</dd>
<dt>Instruments</dt><dd><span class="ui">Sit out</span>: only your passes, the click and what you play. <span class="ui">Play along</span>: every instrument's own pattern plays under the song.</dd>
<dt>Quantize · Strength</dt><dd>Moves notes onto the grid when they replay (Off, 1/4, 1/8, 1/8T, 1/16, 1/32), and how far (Strength, shown when Quantize is on: 50, 75 or 100%). It is for every pass that has no Quantize of its own. Off plays them as you played them. Passes always keep what you played.</dd>
</dl>

<h2 id="grow">A longer loop</h2>
<p>Start with a short pattern, then put a longer part over it: make the loop longer, and the short one goes on repeating underneath.</p>
<dl class="controls">
<dt>+ 2 bars</dt><dd>After the last bar number. It makes the loop twice as long, up to 32 bars, and every pass repeats to fill it. Point at it to see what the new bars will hold. While the loop plays it says <span class="ui">Next: 4 bars</span> and fills up until the loop comes around, then the loop is longer without a gap. Click it again before then to cancel. Undo takes it back, also when the loop comes around. With sections, only the one playing gets longer; if you choose another section before the loop comes around, both happen together.</dd>
<dt>Loop bars 3–4</dt><dd>Under the new bars, once there are some. Only those bars loop, with the rest of the song playing in them. Click it again, or press <kbd>L</kbd> with LUPA's tab in front, for the whole loop. While the loop plays, both happen at the end of the lap. You can also drag across any bar numbers to loop those.</dd>
<dt>With the song · Alone</dt><dd>What you hear while some bars loop. They start <span class="ui">With the song</span>: everything plays. <span class="ui">Alone</span> plays only what was recorded or printed in those bars, and what you play. Mute and Solo stay as they are.</dd>
</dl>
<h3 id="print">Print</h3>
<p>In the new bars most passes only repeat what they play in the first ones. <span class="ui">Print</span>, on a pass's row while some bars loop, turns those repeats into the pass's own notes, so you can change them there without changing the other bars. It sounds the same until you change something. <span class="ui">Print notes</span> does it for every pass at once. Undo takes it back, and so does <span class="ui">Back to as played</span>.</p>
<p>Open a pass while some bars loop and you see just those bars. Dashed notes repeat other bars and can't be changed until you print them. Print is there for notes, hits, knobs and voice, but not for a pass that is muted, set to <span class="ui">once</span>, or playing at a speed that doesn't fit in the bars.</p>
<h3 id="print-to-lucy">Print to LUCY</h3>
<p><span class="ui">Print to LUCY</span>, at the end of the Passes heading, turns what you hear into sound: the next time around the loop is recorded into <a href="/help/lucy/#takes">LUCY</a> as takes, to trim, loop or send to NYX. The bar under the bar numbers shows when it prints. Your passes keep playing, and the takes wait in LUCY until you play them.</p>
<dl class="controls">
<dt>One sound</dt><dd>Everything you hear, mixed, as one take: <span class="ui">Loop 3–4</span>.</dd>
<dt>One per instrument</dt><dd>A take for each instrument that sounds, all the same length, and one for the reverb and delay if you use them. Played together they are the mix.</dd>
</dl>
<p>What you hear is what prints: Mute, Solo, <span class="ui">Alone</span> and anything you play along, but never the metronome. If LUPA is stopped it starts, goes around once, and prints the second time. <span class="ui">Cancel print</span>, or a click on the bar, stops it; so does changing the loop, its length, the section or the tempo. Afterwards <span class="ui">Show in LUCY</span> takes you there, and <span class="ui">Undo</span> takes the takes out again.</p>

<h2 id="passes">Passes</h2>
<p>Each pass is a row: its name and instrument, a picture of what is in it, and its controls. Click it to <a href="#edit">open it</a>. Up to 32 passes; when it is full, delete one to record.</p>
<dl class="controls">
<dt>M · S</dt><dd>Mute or solo the pass at once. Mute wins over solo. Shift-click any <span class="ui">M</span> to turn every mute off, or any <span class="ui">S</span> to turn every solo off, in the whole song.</dd>
<dt>Volume</dt><dd>This pass's level, evenly spaced: halfway is about half as loud (−10 dB), all the way left is silent. The dB beside it is what you hear, and the sound itself stays the same at any level. A change is heard from the next beat; a note already sounding rings on as it was. In a song from before this changed, a pass sounds as it did until you move its slider.</dd>
<dt>☆</dt><dd>Star the passes you like. <span class="ui">Clear unstarred</span> deletes the rest, except hidden passes. Undo brings them back.</dd>
<dt>Hide (the eye)</dt><dd>Takes the pass off the list to save space. It keeps playing; use <span class="ui">M</span> to silence it. The divider where it was turns slightly lighter: click the line to bring the pass back. When several are hidden next to each other they share one line, and each click brings back the last one hidden. <span class="ui">Show all</span> brings back everything. <span class="ui">Hide all</span> hides every pass, and Shift-clicking several rows lets you hide just those. A new recording always shows.</dd>
<dt>Repeat</dt><dd>A pass shorter than the song: <span class="ui">×N</span> repeats it to fill the song; <span class="ui">once</span> plays it once. While some bars loop by themselves, <a href="#print">Print</a> stands here.</dd>
<dt>Delete</dt><dd>Deletes the pass. Undo brings it back.</dd>
</dl>
<p>What you set in a pass's editor shows in small words under its name: its own quantize, its speed, reversed, trimmed, edited.</p>
<h3 id="pass-kinds">Kinds of pass</h3>
<ul>
<li><strong>Note passes</strong>: what you played on ASTRID, NYX (and through LAYLA), or what CALLIOPE played. A newer CALLIOPE pass on the same instrument replaces the older one.</li>
<li><strong>Pattern passes</strong>: an instrument's own pattern, recorded once and again when it changes. It doesn't replay while that instrument plays its pattern itself.</li>
<li><strong>Knob passes</strong>: the knobs you moved in a lap. They move again on replay. If you grab a knob yourself, the pass lets go of it until the lap ends.</li>
<li><strong>Voice passes</strong>: audio from LUCY's mic. See <a href="#voice">Voice passes</a>.</li>
<li id="from-lucy"><strong>Sounds from LUCY</strong>: part of a take, put in the song with LUCY's <a href="/help/lucy/#add-to-song">Add to song</a>. They are voice passes too, so you can trim, fade, reverse, move and mute them.</li>
</ul>
<h3 id="select">Select, merge and group</h3>
<p><kbd>Shift</kbd>-click a pass to select it, and the next ones to add them. On a phone, tap <span class="ui">Select</span>, then the passes. <kbd>Esc</kbd> clears. With more than one selected:</p>
<dl class="controls">
<dt>Merge</dt><dd>Note passes of the same instrument, heard and in the same sections, become one pass that plays exactly as they did. <span class="ui">Split</span>, in the merged pass's editor, brings them back any time later.</dd>
<dt>Group</dt><dd>Puts the selected passes under one name. Fold a group to save space; it plays as before. A group has its own mute, solo and level on top of each pass's own. Ungroup leaves the passes as they were.</dd>
</dl>

<h2 id="edit">Editing a pass</h2>
<p>Click a pass and it opens large, in its instrument's colour, while the loop goes on. <span class="ui">‹ ›</span> goes to the pass before or after; <span class="ui">Done</span> or <kbd>Esc</kbd> goes back to the list. Click the name to rename the pass. Every change is one Undo, and <span class="ui">Back to as played</span> brings back the recording as it was.</p>
<h3 id="edit-notes">Notes and drum hits</h3>
<dl class="controls">
<dt>Move</dt><dd>Drag a note in time or to another pitch, or a hit to another drum. Alt-drag (Option on a Mac) copies. <kbd>←</kbd> <kbd>→</kbd> move by the grid, <kbd>↑</kbd> <kbd>↓</kbd> by a semitone (with <kbd>Shift</kbd>, an octave).</dd>
<dt>Length</dt><dd>Drag a note's right edge.</dd>
<dt>Velocity</dt><dd>Drag the bars under the notes, or use Velocity for what is selected.</dd>
<dt>Add · remove</dt><dd>Double-click an empty spot to add, a note to remove it. <span class="ui">Draw</span> adds with one press. <kbd>Delete</kbd> removes what is selected.</dd>
<dt>Select</dt><dd>Click, Shift-click, drag a box, or <kbd>⌘A</kbd>.</dd>
</dl>
<p>While the loop is stopped, or in <span class="ui">Alone</span>, a note you click, add or move to another pitch is heard. <span class="ui">With the loop</span> plays the whole song as you edit; <span class="ui">Alone</span> plays only this pass.</p>
<h3 id="snap-quantize">Snap or Quantize?</h3>
<dl class="controls">
<dt>Snap to</dt><dd>Only for your hand: what you drag or draw lands on this grid. It changes nothing you don't touch. Hold <kbd>⌘</kbd> or <kbd>Ctrl</kbd> to ignore it.</dd>
<dt>Quantize · Strength</dt><dd>For the whole pass, as it plays: every note moves to the grid, by 50, 75 or 100%. <span class="ui">Song</span> follows Setup's Quantize; anything else is this pass's own. A dashed outline shows where you played it. Off plays it as it was.</dd>
</dl>
<h3 id="whole-pass">The whole pass</h3>
<dl class="controls">
<dt>Move</dt><dd>The pass a bar earlier or later, wrapping at the song's end.</dd>
<dt>Timing</dt><dd>A little early or late, to push or lay back.<span class="range">−80 to 80 ms</span></dd>
<dt>Speed</dt><dd>How fast the pass plays: <span class="ui">0.5</span>, <span class="ui">1.0</span>, <span class="ui">2x</span>, <span class="ui">3x</span> or <span class="ui">4x</span>. At 0.5 a 4-bar pass takes two laps to go round, counted from Start or from where a section begins. At 2x, 3x and 4x it plays two, three or four times each lap. A note beside the name says so. <span class="ui">1.0</span> is exactly as before. Quantize works on the timing at 1.0, then speeds up with it. A pass can be as short as one beat. For notes and hits.</dd>
<dt>Transpose</dt><dd>Every note up or down.<span class="range">−24 to 24 semitones</span></dd>
<dt>Plays on</dt><dd>Which instrument plays the pass.</dd>
</dl>
<h3 id="edit-knobs">Knob passes</h3>
<p>The knob's moves as a curve. Drag a point; double-click adds or removes one. <span class="ui">Between</span> says how it goes from point to point: As played, Smooth or Steps.</p>

<h2 id="voice">Voice passes</h2>
<p><span class="ui">+ Voice</span> records the next whole loop from <a href="/help/lucy/">LUCY</a>'s mic as a voice pass, then LUPA is back in Play. Stopped, it starts the jam. With no LUCY yet, it adds one.</p>
<ul>
<li>LUCY's <strong>mic threshold</strong> (default −45 dB) decides what counts: a loop quieter than it the whole way leaves nothing.</li>
<li><strong>Normalize</strong> plays each voice pass at the same voice level (peaks under −3 dB). Off plays it as recorded. The audio never changes.</li>
</ul>
<h3 id="edit-voice">Trim, fade and reverse</h3>
<p>Click a voice pass to open it.</p>
<dl class="controls">
<dt>Start · End</dt><dd>Drag the two edges on the waveform, or step them: only the part between them plays, in its place in the loop.</dd>
<dt>Fades</dt><dd>How long the part takes to fade in and out.<span class="range">0 to 2000 ms · default 0</span></dd>
<dt>Forward · Reverse</dt><dd>Reverse plays that part backwards.</dd>
<dt>Open in LUCY</dt><dd>Shows LUCY's tab.</dd>
</dl>
<p>The recording itself is never cut: <span class="ui">Back to as played</span> brings all of it back.</p>

<h2 id="sections">Sections and the song</h2>
<dl class="controls">
<dt>Sections</dt><dd>Parts of your song (Intro, Verse, Chorus), each with its own bars and passes. Tap one, or press <kbd>1</kbd> to <kbd>9</kbd>, to play it next; it starts when the loop ends. Double-click to rename.</dd>
<dt>+ (new section)</dt><dd>A new section copied from the one selected: its bars and the passes in it. A pass you record plays only in the section it was recorded in.</dd>
<dt>Check marks</dt><dd>With two sections or more, each pass has one at its left: checked, the pass plays in this section. Click it to take the pass out. The pass turns faint and stays where it is until you go to another section, so another click puts it back, and so does Undo. Taking a pass out deletes nothing, and the other sections don't change. Passes that were not in the section when you came to it are behind <span class="ui">Show other passes</span>, at the end of the list.</dd>
<dt>Record song</dt><dd>Records which sections you play, lap by lap, from the next bar 1. Stop ends it and makes it the song.</dd>
<dt>Song</dt><dd>Plays the song from start to end, then stops. Drag sections into it, drag blocks to move them (Option-drag copies), click a block for its times, Duplicate, Rename, Remove, or make it a section of its own.</dd>
<dt>Ruler</dt><dd>With sections, drag across bar numbers to set the bars of the section playing. Double-click for all of them.</dd>
<dt>A longer section</dt><dd>The <span class="ui">+</span> after the last bar number, and Length, make only the section playing longer. The others sound as before. A pass that another section plays too, and that can't repeat here without changing it there, plays once; LUPA says so. The section's blocks in the song get longer with it.</dd>
</dl>

<h2 id="songs">Songs and export</h2>
<dl class="controls">
<dt>Songs</dt><dd>Your songs in this browser: open, rename or delete one. Delete asks for a second press, and the message after it has an Undo that brings the whole song back while it shows.</dd>
<dt>New song</dt><dd>Starts a new song at the Studio's tempo. The current one stays in Songs.</dd>
<dt>Export MIDI</dt><dd>Exports every pass you hear as MIDI into a folder you pick: one file with all passes (a track per pass) and one file per pass, as heard, with a README.txt. A pass's level is written as the track's MIDI volume, so the velocities stay as you played them.</dd>
</dl>
<p>A Studio Scene saves LUPA's song with it.</p>

<h2 id="tips">Tips</h2>
<ul>
<li>Set Recording starts to Wait so the first lap begins exactly on your first note.</li>
<li>Record a few takes of a part, star the best, then Clear unstarred.</li>
<li>Too busy? Open a drum pass and try it at 0.5. Too plain? Try 2x.</li>
<li>Play in 5/4 or 7/4: set Time before Pass 1. After that only Length can change, and only to get longer.</li>
</ul>
`,
};
