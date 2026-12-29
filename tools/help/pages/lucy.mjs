export default {
  slug: "lucy",
  nav: "LUCY · Audio",
  title: 'LUCY <span class="kind">/ Audio</span>',
  description:
    "LUCY, TRIKI's audio looper: record a few bars from your mic, your computer's sound or the Studio's master, loop them in time, edit takes, send them to NYX, and the EQ and Compressor.",
  lede: "LUCY records a few bars from your mic, from your computer's sound, or from the Studio's master, and loops them in time with the clock.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Vocals, guitar, field recordings, a phrase from another app, or a bounce of the whole Studio. A recorded take is 1, 2, 4 or 8 bars; a loaded file keeps its whole length, up to 64 bars. Every take loops in time. Takes stay in this browser. You can download one as a WAV, or send it to a <a href="/help/nyx/">NYX</a> pad to chop and play.</p>
<p>The page has <a href="#transport">Transport</a> (01), <a href="#input">Input</a> (02), <a href="#takes">Takes</a> (03) and <a href="#hacks">Hacks</a> (04). In the header:</p>
<dl class="controls">
<dt>Master</dt><dd>LUCY's output level: the loop and the monitored mic together. 0% is silent.</dd>
<dt>Save</dt><dd>Downloads the selected take's region (between its markers) as a WAV.</dd>
<dt>Load</dt><dd>Brings in audio files as new takes, fitted to the bar grid. You can also drop files on the page. See <a href="#load-files">Loading audio files</a>.</dd>
<dt>Panic</dt><dd>Stops it all: cancels a take, stops the loop, turns Monitor off and clears effect tails. Play brings the loop back.</dd>
</dl>

<h2 id="transport">Transport</h2>
<dl class="controls">
<dt>Play</dt><dd>Starts or stops LUCY in time: the selected take, or every take you had playing <a href="#together">Together</a>. In the Studio, Stop sits LUCY out while the others play on, and Play brings it back on the next bar.</dd>
<dt>Record</dt><dd>Records the chosen bars from the next bar line: the mic at once, the master once the music plays. While LUPA jams it reads <span class="ui">Record voice pass</span> and records LUPA's next loop as a pass.</dd>
<dt>Mic threshold</dt><dd>How loud the mic must get for a voice pass to be kept: the mark on the meter. A loop quieter than this the whole way leaves nothing. Drag the mark left if your voice doesn't reach it.<span class="range">default −45 dB</span></dd>
<dt>Bars</dt><dd>How many bars Record captures. The new take loops at that length.<span class="range">1 · 2 · 4 · 8 bars</span></dd>
<dt>Count-in</dt><dd>Counts 4 or 8 beats before a take starts, so you come in on time. Off starts on the next bar line.</dd>
<dt>Count-in cue</dt><dd>How the count reaches you: a click on each beat, the number in big type (here and over every Studio tab), or both.</dd>
<dt>Click</dt><dd>The Studio's metronome while a take records, so you play to the beat. It never reaches the take.</dd>
</dl>

<h2 id="input">Input</h2>
<dl class="controls">
<dt>Record from</dt><dd><span class="ui">Input</span>: your mic, an audio interface or a virtual cable. <span class="ui">Computer audio</span>: a browser tab's sound or the whole computer's. <span class="ui">Master</span> (in the Studio): the whole Studio mix, taken inside the page.</dd>
<dt>Allow the mic</dt><dd>The browser asks once. LUCY needs the mic to record and calibrate, and to show your inputs by name; then an Input menu appears.</dd>
<dt>Input</dt><dd>Which input LUCY records from. Your computer's own setting is left alone, and each LUCY remembers its own. If it is unplugged, LUCY falls back to the default and says so.</dd>
<dt>Level</dt><dd>How loud your input is right now. Keep it below the top so takes don't distort.</dd>
<dt>Monitor</dt><dd>Lets you hear your input through LUCY as you play. Off by default. Use headphones: on speakers it can feed back, and LUCY turns it off if it does.</dd>
</dl>
<h3 id="computer-audio">Computer audio</h3>
<p>Choose Computer audio and LUCY opens the browser's picker. For a tab, choose it and turn on <span class="ui">Also share tab audio</span>. For another app or a DAW, choose <span class="ui">Entire screen</span> and turn on <span class="ui">Also share system audio</span>. Only the sound is kept. A tab's sound works in Chrome; the whole computer's sound needs Chrome 141 or later on macOS 14.2 or later. Safari can't share sound.</p>
<p>Nobody here knows who owns a tab's or another app's sound, so those takes are marked <span class="ui">Unknown rights</span>, and so is any NYX pad they're sent to. Check the licence before you release anything with them.</p>
<h3 id="timing">Timing</h3>
<p>There is a delay between sound leaving the computer and coming back in through the mic. LUCY allows for it, so what you play on the beat lands on the beat.</p>
<dl class="controls">
<dt>Round trip</dt><dd>The delay from LUCY's output back to its input; takes are shifted by it. Until you Calibrate it is the browser's estimate.</dd>
<dt>Calibrate</dt><dd>Plays four clicks and listens for them to measure the round trip. Use speakers, not headphones, and keep quiet for two seconds.</dd>
<dt>Nudge</dt><dd>Fine-tunes the timing on top of the round trip. Raise it if takes sound late, lower it if they sound early.<span class="range">−10 to +10 ms</span></dd>
</dl>

<h2 id="takes">Takes</h2>
<p>Everything you record, load or <a href="/help/lupa/#print-to-lucy">print from LUPA</a>, kept in this browser, newest first. The outlined card is the selected one: click a card to select it.</p>
<dl class="controls">
<dt>Name</dt><dd>Double-click to rename (Enter saves, Escape cancels).</dd>
<dt>Waveform and markers</dt><dd>The take with its bar lines and beats. Only the part between Start and End plays. Drag a marker (Alt or Option skips the snap), use the arrow keys, or double-click it to put it back.</dd>
<dt>Snap</dt><dd>What the markers snap to: off; <span class="ui">Zero</span>, the nearest point where the wave crosses zero going up, so the loop joins without a click; or a bar, a beat, an eighth or a sixteenth at the take's tempo, so the loop is whole beats and sits in time.</dd>
<dt>Timing ◀ ▶</dt><dd>Plays the take a millisecond earlier or later (ten with Shift). Double-click the value for 0. The recording is never changed.</dd>
<dt>Level</dt><dd>How loud this take is against the others. It goes with the take when you send it to NYX or record it into LUPA. Double-click for 0 dB.<span class="range">Off to +6 dB</span></dd>
<dt>Normalize</dt><dd>On, the take plays at TRIKI's level, so a quiet one fits the mix; it never pushes a peak past −3 dBFS. Off, it plays as recorded. The audio itself never changes.</dd>
<dt>Facts</dt><dd>Where it came from (Mic, Master, Computer audio, File or LUPA), its bars, seconds, the tempo it was recorded at, mono or stereo, sample rate, and when. At another tempo a take plays faster or slower, and its pitch follows; a take you have <a href="#tune">tuned</a> keeps its pitch.</dd>
<dt>⋯</dt><dd>Move earlier, Move later, Download as WAV, or Delete (Undo in the message brings it back).</dd>
</dl>
<p>Click a waveform to open the take large: drag Start and End (with <kbd>⌘</kbd> or <kbd>Ctrl</kbd> to place them freely, <kbd>Shift</kbd> with the arrows to move a bar), set Loop or Once, Level, Snap, Normalize and Timing, Reset, and Play the loop.</p>
<h3 id="zero">Zero snap</h3>
<p>With Snap at <span class="ui">Zero</span>, Start and End go where you put them, then move to the nearest zero crossing (within 10 ms). Both sit where the wave rises through zero, so the end of the loop meets its start smoothly: no click at the join. The arrow keys step from crossing to crossing; <kbd>Shift</kbd> still moves a bar.</p>
<h3 id="columns">Lots of takes: columns, and your own order</h3>
<p>Three small icons at the top right of the takes show them in one, two or three columns. LUCY keeps the choice with your song. A phone always has one column.</p>
<ul>
<li><strong>One column:</strong> everything on the card.</li>
<li><strong>Two columns:</strong> Play, the waveform with Start and End, length, Loop or Once, and Level.</li>
<li><strong>Three columns:</strong> Play, the waveform, length and Level.</li>
</ul>
<p>Whatever a smaller card leaves out is in the take opened large: click its waveform.</p>
<p>Drag a card to move it, by anything but its controls; the others make room. On a touchscreen, hold the card a moment first. <kbd>Esc</kbd> puts it back. Takes that are playing play on. A new take always comes first.</p>

<h3 id="together">Play takes together</h3>
<p>Over the takes, choose how they play:</p>
<ul>
<li><strong>One at a time:</strong> a take's Play stops the one before it.</li>
<li><strong>Together:</strong> each take's Play is its own. Start as many as you like; stopping one leaves the rest. A take set to Once drops out when it ends.</li>
</ul>
<p>Together, LUCY's own Stop stops them all and Play brings the same set back. Balance them with each take's Level. They share LUCY's Hacks; for a take with its own, use a second LUCY. While LUPA records, each take becomes a pass of its own.</p>
<p>A take you record from the mic while others play joins them. A recording of the Master doesn't, because the others are already in it, and a loaded file waits for its Play.</p>

<h3 id="play-starts">When a take's Play starts</h3>
<p><span class="ui">Play starts</span>, over the takes, says when a take comes in if you press its Play while music plays. It always begins at its Start marker.</p>
<dl class="controls">
<dt>At once</dt><dd>The moment you click. A loop stays where you started it: a little off the beat stays a little off the beat. Good for voices, effects and one-shots.</dd>
<dt>Next beat</dt><dd>On the next beat, so it lands in time almost at once.</dd>
<dt>Next bar</dt><dd>On the next bar line. LUCY starts out this way.</dd>
</dl>
<p>Stopping a take is always immediate. LUCY's own Play and the Studio's Play start everything together, in time, whichever you choose.</p>

<h3 id="micro-loops">Micro-loops and drones</h3>
<p>Zoom in far enough and a loop becomes a tone. In the take opened large, zoom goes past 128× to 8k×, then <span class="ui">Samples</span>: one dot per sample. Deep in, the labels are milliseconds.</p>
<dl class="controls">
<dt>Start, End, Length</dt><dd>In milliseconds: type a value, or nudge with ◀ ▶ (ten with <kbd>Shift</kbd>). With Snap Off a nudge is one sample; with Zero it is the next rising zero crossing.<span class="range">shortest loop 1 ms (Off or Zero) · a 16th with the other snaps</span></dd>
<dt>Pitch</dt><dd>Under 50 ms the loop's pitch shows: hertz, the nearest note and cents. A loop is a whole number of samples, so it lands close to a note, not always on it. A loop that holds several cycles shows the note you hear, that of one cycle.</dd>
<dt>Crossfade</dt><dd>Blends the loop's end into the audio just before Start, so the join doesn't click or dip.<span class="range">0 to 50% of the loop</span></dd>
<dt>Drone</dt><dd>A loop shorter than a 16th runs free as a drone: it ignores the bar and the tempo and plays at its own pitch. Longer loops stay in time with the song. Download and Send to NYX write about two seconds of the drone, so NYX gets a playable note.</dd>
</dl>
<h3 id="play-it">Play it</h3>
<p>Under 50 ms a loop is an oscillator, whatever it was cut from: a voice, a bass, a door. A small keyboard appears in the take opened large.</p>
<dl class="controls">
<dt>The keys</dt><dd>Click them, use the computer keys (<kbd>A</kbd> <kbd>W</kbd> <kbd>S</kbd> <kbd>E</kbd> <kbd>D</kbd> <kbd>F</kbd> <kbd>T</kbd> <kbd>G</kbd> <kbd>Y</kbd> <kbd>H</kbd> <kbd>U</kbd> <kbd>J</kbd> <kbd>K</kbd>, from C) or a MIDI keyboard. Play chords if you like. <kbd>Z</kbd> and <kbd>X</kbd> move an octave down and up. Every key is its true note, whatever Tune is. The first key stops the running loop; <span class="ui">Play take</span> brings it back.</dd>
<dt>Send to ASTRID as a wave</dt><dd>The loop becomes a wavetable on <a href="/help/astrid/#lucy-wave">ASTRID</a>'s OSC 1, with ASTRID's filter, envelopes and voices. ASTRID opens, says what the wave replaced and offers Undo. With no ASTRID in the Studio, it adds one. The wave goes as recorded, before the Hacks.</dd>
</dl>
<h3 id="moving-table">Send to ASTRID as a moving table</h3>
<p>Past 50 ms, the take opened large offers <span class="ui">Send to ASTRID as a moving table</span>. What lies from Start to End, as recorded, becomes 64 waves on <a href="/help/astrid/#moving-tables">ASTRID</a>'s OSC 1, already sweeping: play a chord and it says the word. A sung or spoken word, a plucked string or a growling bass work best. LUCY says when it hears no clear note, and that only the first 8 seconds are used. ASTRID keeps its own copy, so you can delete the take.</p>
<h3 id="tune">Tune</h3>
<p>In the take opened large, <span class="ui">Tune</span> shows the note heard from Start to End and moves it to fit the song. The speed never changes, so it stays in time, and you hear each change as the loop plays.</p>
<dl class="controls">
<dt>The note</dt><dd>What is heard now, how many cents sharp or flat, and whether it is in the song's key. In a phrase it is the note heard longest, with the others listed. A chord, drums or noise says <span class="ui">No clear note</span>: tune those by ear.</dd>
<dt>Match song</dt><dd>The smallest move that puts every note heard into the song's key, on pitch. The key is set in <a href="/help/lupa/#key">LUPA</a>.</dd>
<dt>The notes</dt><dd>The key's notes. Click one to bring the main note there, the short way up or down.</dd>
<dt>Semitones · Fine</dt><dd>Move it by hand.<span class="range">±24 semitones · ±100 cents</span></dd>
<dt>Keep voice natural</dt><dd>On: the same person, singing higher or lower. Off: the voice gets smaller or bigger with the notes. It starts On for a sung take from the mic and Off for everything else; after that it stays as you set it.</dd>
<dt>Back to as recorded</dt><dd>Takes the tuning off.</dd>
</dl>
<p>A tuned take keeps its pitch when the song's tempo changes. Each snippet keeps its own tuning. Send to NYX, Download and Add to song use what you hear, tuned.</p>
<p>A loop shorter than a 16th is a tone, so its note is exact, from its length. Match song puts it on pitch.</p>
<h3 id="add-to-song">Add to song</h3>
<p>Found a good bit in a take? Set Start and End around it, tune it if you like, then click <span class="ui">Add to song</span>. It becomes a pass of its own in <a href="/help/lupa/#from-lucy">LUPA</a>.</p>
<dl class="controls">
<dt>Loop it</dt><dd>Round and round, in time. The menu says how often: every beat, bar, two bars and so on, the shortest that holds the whole sound. A sound longer than the song's loop makes the loop longer, and one Undo takes both back.</dd>
<dt>Play it once</dt><dd>Once each time the song's loop comes around, from the bar and beat you choose.</dd>
<dt>Hold it</dt><dd>For a loop shorter than a 16th, in place of Loop it: one note, as long as the loop.</dd>
</dl>
<p>The song gets its own copy. Move the markers, tune the take again or delete it, and the song still plays what you added. <span class="ui">Undo</span> next to the message takes it out again. With no LUPA in the Studio, Add to song adds one.</p>
<h3 id="snippets">Snippets</h3>
<p>In the take opened large, <span class="ui">Snippets</span> keeps up to ten Start–End pairs, so you can try a few cuts before you send one to <a href="/help/nyx/">NYX</a>. They are kept with the take, after a reload and in the Studio's Presets.</p>
<dl class="controls">
<dt>+</dt><dd>Saves Start and End in the first free slot. With all ten saved nothing is overwritten: free a slot first.</dd>
<dt>1 to 0</dt><dd>Click a number (or press its key) and Start and End jump there. While the loop plays, it switches when the loop ends, so it stays in time; click again to switch at once.</dd>
<dt>Shift and Option</dt><dd><kbd>Shift</kbd>-click saves Start and End over a slot; <kbd>Option</kbd>-click (<kbd>Alt</kbd>) clears it. Clicking an empty slot saves there.</dd>
</dl>
<p>A slot holding a snippet is filled; an empty one is dashed. The numbers over the waveform show where each snippet is. Send to NYX sends whatever Start and End are set, so recall a snippet, play it, then send it, or send them all at once with <a href="#send">All snippets</a>.</p>
<h3 id="undo">Undo for Start and End</h3>
<p>Try Start and End as many ways as you like: <span class="ui">Undo</span> puts the last move back, and <span class="ui">Redo</span> puts it forward again. In the take opened large they sit at the foot; hover Undo and a dashed line shows where the marker goes back to. On a take's card, a quiet Undo shows next to ⋯ while there is something to undo. <kbd>⌘</kbd> <kbd>Z</kbd> (<kbd>Ctrl</kbd> <kbd>Z</kbd>) is Undo and <kbd>Shift</kbd> with it is Redo.</p>
<p>One step is a whole drag, one arrow press (held or not), Home or End, a double-click, Reset, a snippet recall, or a change to Tune. Undoing a recall that is waiting for the loop's end cancels it. Each take remembers its last 50 steps until you reload the page or load a Scene.</p>
<h3 id="load-files">Loading audio files</h3>
<p>Click <span class="ui">Load file</span> above the takes, or drag audio files from your computer onto LUCY and drop them anywhere on the page. On a phone or tablet, tap the empty area to choose a file. Up to 8 files at a time; each becomes a take marked <span class="ui">File</span>, kept in this browser.</p>
<dl class="controls">
<dt>Formats</dt><dd>WAV, AIFF, FLAC, MP3, M4A, AAC, OGG and WebM, as far as your browser can decode them. A file it can't read is named in the message and skipped.</dd>
<dt>Tempo</dt><dd>If the file's name carries a tempo (like <span class="ui">beat 92bpm.wav</span>, or a number between 40 and 240), LUCY uses it; otherwise the Studio's tempo, or 120 BPM on its own.</dd>
<dt>Fitting</dt><dd>The take keeps the whole file, padded to the next whole bar: a 30 s file at 120 BPM is a 15-bar take. Files longer than 64 bars are cut at 64, and the line under Takes says so; a very large file gets a short warning, since it uses that much of this browser's storage and memory. End is set to the nearest whole bar, so it loops in time; move Start and End like any take's.</dd>
</dl>
<h3 id="send">Send to the Sampler</h3>
<p><span class="ui">Send</span> copies the take's region, as it plays, onto a NYX pad: the next empty pad, or one you choose, with an optional name. It sends what you hear: Start to End at the Studio's tempo, with Timing and the crossfade, through the Hacks. Whole bars loop on NYX's grid; any other length lands as it is. If the pad has a sample, NYX asks first, and Undo in NYX puts it back. With no NYX in the Studio, Send adds one and puts the take on its pad 1. The take stays in LUCY.</p>
<p>In the take opened large, Send to NYX can also send <span class="ui">All snippets</span>: every saved snippet, in key order (1 to 9, then 0), each as its own region. <span class="ui">Add to empty pads</span> skips pads that hold a sound; if there isn't room it sends what fits and lists the rest. <span class="ui">Overwrite from Pad 1</span> replaces pads 1 onward. Pads are named after the take and the key (Take 1 · 4), no steps are turned on, NYX asks once before replacing, and one Undo in NYX puts every pad back.</p>

<h2 id="hacks">Hacks</h2>
<p>Effects on everything LUCY plays, the takes and the monitored mic: EQ, then Compressor. Both start off.</p>
<dl class="controls">
<dt>EQ</dt><dd>Five bands on a graph: drag a dot up or down to boost or cut, sideways to move it, scroll for narrower or wider; double-click resets it. Low below about 150 Hz, High above about 6 kHz, and a movable Mid (200 Hz to 5 kHz); More adds the low-mid and high-mid bands.</dd>
<dt>Compressor</dt><dd>Threshold, Ratio, Attack, Release, Makeup, with the In / GR / Out gauge.</dd>
</dl>
<p>See <a href="/help/effects/#eq">EQ</a> and <a href="/help/effects/#compressor">Compressor</a>.</p>

<h2 id="studio">In the Studio and on its own page</h2>
<ul>
<li><strong>In the Studio</strong>, LUCY can record the Master and plays into its own Mix channel. It comes in with the Studio's Play but has its own Play and Stop.</li>
<li><strong>With LUPA</strong>, LUCY records voice passes: LUPA's <span class="ui">+ Voice</span>, or LUCY's Record while LUPA jams, records the next whole loop from LUCY's mic. See <a href="/help/lupa/#voice">LUPA</a>.</li>
<li><strong>On its own page</strong> (<a href="/lucy/">/lucy/</a>), LUCY records the mic or Computer audio at its own tempo.</li>
<li>MIDI keyboards play LUCY only while a <a href="#play-it">loop under 50 ms</a> is open large. CALLIOPE doesn't play it, and LUPA doesn't record those keys: for that, send the loop to ASTRID.</li>
</ul>

<h2 id="tips">Tips</h2>
<ul>
<li>Calibrate once on each computer, with speakers. Then use headphones while you record.</li>
<li>Wireless headphones add delay. For overdubs, wired headphones keep takes tight (see <a href="/help/troubleshooting/#latency">Latency</a>).</li>
<li>Record 4 bars of the Master, send it to NYX, and chop it.</li>
</ul>
`,
};
