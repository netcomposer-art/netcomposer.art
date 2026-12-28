export default {
  slug: "studio",
  nav: "Studio",
  title: "The Studio",
  description:
    "The TRIKI Studio: the header, the Mix, adding instruments, transport and tempo, Scenes, Reset, sharing, MIDI keyboards, keyboard shortcuts, offline use and where your work is kept.",
  lede: "The Studio is one page that holds every instrument and module, one clock they all follow, and one mixer they all play into.",
  body: `
<h2 id="layout">How the page is laid out</h2>
<p>From the top down:</p>
<ol>
<li><strong>The header</strong>: Play, tempo and swing, Rec and Keep, the Scene's name, and the MIDI, Picker, Look and Help items. When the window is narrow, some of these shorten to icons; point at one to see what it is.</li>
<li><strong>The Mix</strong>: one channel strip per instrument that makes sound, then the master. Each strip's tab sits right under it and names it.</li>
<li><strong>The instrument shown</strong>: click a tab to show that instrument below the Mix. Its name runs down its left edge, for example <span class="ui">Synth / 01</span>.</li>
</ol>
<p>Only one instrument shows at a time, but all of them keep playing. Modules that make no sound (Generator, Arp, Looper, LFO, Layers, Situation) have a tab but no strip. Their tabs sit together after the channels, with the <span class="ui">+</span> at the end.</p>

<h2 id="header">The header</h2>
<dl class="controls">
<dt id="play">Play</dt>
<dd>Starts and stops the Studio. Play starts every instrument on the Studio clock. <kbd>Space</kbd> does the same from anywhere on the page, unless you are typing. Until the first Play the Studio is silent: browsers only allow sound after a click or a key.</dd>
<dt id="play-mode">What Play plays (LUPA · STUDIO)</dt>
<dd>The small menu next to Play, shown when the Studio holds LUPA. <span class="ui">LUPA</span>: Play, Stop and <kbd>Space</kbd> run LUPA's song (its Start). <span class="ui">STUDIO</span>: every instrument plays its own pattern and LUPA sits out. A change lands on the next Play. See <a href="/help/lupa/">LUPA</a>.</dd>
<dt id="tempo">BPM</dt>
<dd>The tempo for the whole Studio. Every instrument and module follows it; inside the Studio the instruments have no tempo slider of their own. Type a value and press Enter.<span class="range">40 to 240 BPM · default 120</span></dd>
<dt id="swing">% Swing</dt>
<dd>One swing for every instrument, counted the MPC way. 50% is straight; higher pushes every second 16th note later, up to 75% for a full shuffle. PETRA's and OLIVE's Swing sliders change this same value.<span class="range">50 to 75% · default 50%</span></dd>
<dt id="position">Beat light and bar</dt>
<dd>The dot flashes on each beat. While the clock runs, the bar and beat show next to it.</dd>
<dt>Rec</dt>
<dd>Records the master to a WAV file. See <a href="#rec-keep">Rec and Keep</a>.</dd>
<dt>Keep</dt>
<dd>Saves the last minutes of the master as a WAV, after the fact. <kbd>K</kbd> opens it. See <a href="#rec-keep">Rec and Keep</a>.</dd>
<dt id="load-meter">Load</dt>
<dd>How busy the browser's audio is. It shows only from 60% load. Up to 65% is fine; from 65% it reads Busy; at 90%, or with three dropouts within five seconds, it reads Overloaded and the sound breaks up. A single spike shows <span class="ui">dropout</span> for a few seconds. If it stays high, remove an instrument or an effect (see <a href="/help/troubleshooting/#crackles">Crackles</a>).</dd>
<dt>ARIA line</dt>
<dd>With <a href="/help/aria/">ARIA</a> in the Studio, a line shows its station and how far behind live it is, for example <span class="ui">ARIA 1 · IU.ANMO · 24 s behind</span>. A <span class="ui">Phone</span> chip shows when your phone's motion is live. Click either to show ARIA.</dd>
<dt>Status line</dt>
<dd>News only: a save, Rec armed, a load that failed.</dd>
<dt id="scene-name">Scene name and Scenes</dt>
<dd>The name of the Scene you are in. Click the name to type a new one. The <span class="ui">▾</span> next to it opens the Scenes panel. See <a href="#scenes">Scenes</a>.</dd>
<dt>MIDI</dt>
<dd>Connects a MIDI keyboard. See <a href="#midi">MIDI keyboards</a>.</dd>
<dt>Picker</dt>
<dd>Connects the Sample Picker, a separate app that runs on your own computer, to the Studio. Once connected it shows a NYX's pads and loads sounds onto them. Without the Picker running, leave this off.</dd>
<dt>Hear a sound in your track</dt>
<dd>While the Studio plays, move over a sound in the Picker and it plays with your song. Loops join at their place in the bar, at your tempo, and one-shots repeat in time. While the Studio is stopped, sounds play as they were recorded.</dd>
<dt>Hear a sound on its own</dt>
<dd>While the Studio plays, hold <kbd>Shift</kbd> over a sound to hear it as it was recorded. The song goes quiet until you let go, then comes back in time. Only your speakers go quiet: Rec, Keep and LUPA still take the whole song. To stay with sounds as recorded, choose <span class="ui">As recorded</span>; they then play over the song.</dd>
<dt>Play the Studio from the Picker</dt>
<dd><span class="ui">Play</span> in the Picker is the Studio's own Play, or LUPA's Start. It never starts a recording. If it says to click once in your Studio, do that and try again: the browser keeps a page silent until you have clicked in it.</dd>
<dt id="picker-key">Sounds in your song's key</dt>
<dd>When your song has a key, set in LUPA's Key menu or suggested by LUPA, the Picker moves sounds from other keys to it, up to 3 semitones. The label under a sound says how far: <span class="ui">C minor, up 2</span>. Drums, and sounds with no key in their name, never move. A sound you keep has the same amount on its pad's Tune in NYX. To turn this off, choose <span class="ui">Match the song's key: Off</span> in the Picker's <span class="ui">⋯</span> menu.</dd>
<dt id="look">Look</dt>
<dd>Theme (System, Light or Dark), skin (Prussian, Graphite, Oxide, Steel, Verdigris) and panels (Outlined or Filled). Kept in this browser and applied to every instrument. Instrument colours stay the same in every skin.</dd>
<dt id="help-mode">?</dt>
<dd>Help mode. While it is on, point at anything to read what it does. <kbd>?</kbd> turns it on and off; <kbd>Esc</kbd> or <span class="ui">Done</span> turns it off. On a touch screen a tap shows the words instead of pressing the control. It lasts for this visit only.</dd>
</dl>
<p><strong>On a phone</strong> the header has two rows. Scenes, MIDI, Picker, Look, the offline line and Reset Studio… sit behind the <span class="ui">☰</span>.</p>

<h2 id="mix">The Mix</h2>
<p>The Mix is the mixer. Each instrument that makes sound has a channel strip. All strips feed the master, and the master is what you hear, record and keep. Press <span class="ui">Mix ▾</span> to hide or show it.</p>
<h3 id="strip">A channel strip, top to bottom</h3>
<dl class="controls">
<dt>Trim</dt>
<dd>The channel's input gain, before its effects and fader, like the gain knob on a console. Use it to bring up a quiet instrument. Double-click for 0 dB.<span class="range">−12 to +24 dB · default 0 dB</span></dd>
<dt>Inserts</dt>
<dd>Shows this channel's own effects, applied before its fader and sends. Press again to close them. See <a href="/help/effects/#mix-inserts">Mix inserts</a>.</dd>
<dt>M · S</dt>
<dd>Mute and solo. Solo plays only the soloed channels. Mute wins over solo.</dd>
<dt>A · B</dt>
<dd>How much of the channel goes to the two send effects: A is Reverb, B is Delay. The dial is evenly spaced: halfway is about half as loud (−10 dB), all the way is 0 dB. See <a href="/help/effects/#sends">Sends</a>.</dd>
<dt>L R (Balance)</dt>
<dd>Moves the channel left or right by turning the other side down. Its sends follow. Drag it or use the arrow keys; double-click to centre it.</dd>
<dt>Fader</dt>
<dd>The channel's level. Double-click it for the default; click the number under it to type a value. The meter beside it shows the level after the fader, with a clip light on top.<span class="range">−∞ to +6 dB · a new channel starts at −6 dB</span></dd>
</dl>
<h3 id="tabs">The tab under each strip</h3>
<ul>
<li><strong>Click</strong> a tab to show that instrument below the Mix.</li>
<li><strong>Drag</strong> its <span class="ui">⠿</span> to move tab and strip together, or press <kbd>Alt+←</kbd> / <kbd>Alt+→</kbd>.</li>
<li><strong>Double-click</strong> to rename it (up to 20 characters; Enter keeps it, Escape cancels, empty goes back to the default name).</li>
<li><strong>Right-click</strong> (touch and hold on a phone) for <a href="#focus">Focus</a>, Shade (one of eight greys, or the default alternation), Minimize strip, Rename, Duplicate and Move.</li>
<li><strong>Duplicate</strong> (in the right-click menu) adds a copy of the channel next to it: the same sound, patterns, audio and mix. Its audio is its own copy. The copy starts unmuted and not soloed, and it doesn't take the <a href="#focus">Focus</a>.</li>
<li><strong>×</strong> removes the instrument from the Studio.</li>
</ul>
<p>A minimized strip folds sideways to a narrow column with mute, solo and its meter; its tab shows a short name such as <span class="ui">Sa 2</span>. It keeps playing at the same level. Right-click its tab and choose Expand strip to open it again.</p>
<p>While <a href="/help/calliope/">CALLIOPE</a> plays an instrument, a pink dot shows on its tab. It fades a bar after the notes stop.</p>
<h3 id="master">The master</h3>
<dl class="controls">
<dt>Inserts</dt>
<dd>The master's own effects on the whole mix: none until you add one, up to three (EQ, compressor, drive and so on).</dd>
<dt>Sends</dt>
<dd>Shows or hides the two send effects, A · Reverb and B · Delay. It is outlined while a channel sends to them. They keep sounding either way.</dd>
<dt>Loudness</dt>
<dd>Makes the whole mix louder without its peaks going over. The button shows the setting, for example <span class="ui">Loudness +6</span>. See <a href="#loudness">Loudness</a>.</dd>
<dt>Fader</dt>
<dd>The master level, 0 dB by default. A safety limiter after it keeps every peak, including those between samples, at or below −1 dBTP, the ceiling streaming services ask for. Below that it changes nothing.</dd>
<dt>+ Meters</dt>
<dd>Adds analog-style VU meters for the finished mix beside the master: left on top, right below. 0 VU is −18 dBFS RMS; the red is louder than that. They can fold to two thin bars, or be hidden again.</dd>
</dl>
<h3 id="loudness">Loudness</h3>
<p>Press <span class="ui">Loudness</span> on the master to open its panel. It pushes the finished mix up into the limiter: the peaks stay where they are and everything under them gets louder. Push far enough and the limiter starts to flatten the drums and make the mix pump, so the panel shows both what you gain and what it costs.</p>
<dl class="controls">
<dt>The big number</dt>
<dd>How loud the finished mix is, over the last 3 seconds, in LUFS, the scale streaming services use. The mark on the bar is −14, about where they play music.</dd>
<dt>Loudness</dt>
<dd>0 to +9 dB, in half dBs. At 0 the master is exactly as it was. Double-click for 0.</dd>
<dt>The line under it</dt>
<dd><strong>As your mix is</strong> at 0. Then <strong>Clean</strong>, <strong>Working hard</strong> (listen for pumping) or <strong>Squashed</strong> (it pumps more than it gets louder), from how much the limiter has turned down over the last 3 seconds.</dd>
<dt>Off the peaks</dt>
<dd>How much the limiter turns the peaks down, in dB, its most just now.</dd>
<dt>Same volume</dt>
<dd>On, you hear the louder mix at the volume it had, so you can judge the sound and not just the level. Only your speakers are turned down: Rec, Keep and Grab still get the full loudness, and the master's meters show it. It is off again after a reload.</dd>
</dl>
<p>Loudness is saved with the Mix and in Scenes. Same volume is not.</p>
<div class="note"><p>Every instrument leaves its own output at the same level standard, so a mix of several channels at their default levels sits at a sensible loudness without touching the master.</p></div>

<h2 id="adding">Adding and removing instruments</h2>
<p>Press <span class="ui">+ Add</span> in the Mix, or the <span class="ui">+</span> at the end of the tabs, and pick one. The list:</p>
<table>
<thead><tr><th>In the list</th><th>Part</th><th>Makes sound</th></tr></thead>
<tbody>
<tr><td>Rhythm</td><td><a href="/help/petra/">PETRA</a>, drum machine</td><td>Yes</td></tr>
<tr><td>Bass</td><td><a href="/help/olive/">OLIVE</a>, bass line</td><td>Yes</td></tr>
<tr><td>Synth</td><td><a href="/help/astrid/">ASTRID</a>, synthesizer</td><td>Yes</td></tr>
<tr><td>Audio</td><td><a href="/help/lucy/">LUCY</a>, audio looper</td><td>Yes</td></tr>
<tr><td>Sampler</td><td><a href="/help/nyx/">NYX</a>, sampler</td><td>Yes</td></tr>
<tr><td>Generator</td><td><a href="/help/calliope/">CALLIOPE</a>, chords and patterns</td><td>No, plays others</td></tr>
<tr><td>Arp</td><td><a href="/help/vane/">VANE</a>, arp lanes</td><td>No, plays others</td></tr>
<tr><td>Looper</td><td><a href="/help/lupa/">LUPA</a>, song looper (one per Studio)</td><td>No, replays others</td></tr>
<tr><td>LFO</td><td><a href="/help/olga/">OLGA</a>, Global LFOs (one per Studio)</td><td>No, moves others</td></tr>
<tr><td>Layers</td><td><a href="/help/layers/">LAYLA</a>, one keyboard to several instruments</td><td>No, plays others</td></tr>
<tr><td>Situation</td><td><a href="/help/aria/">ARIA</a>, seismometer and phone motion (one per Studio)</td><td>No, moves others</td></tr>
</tbody>
</table>
<p>You can add several copies of an instrument, for example two synths. Each copy has its own sound, pattern and channel, and is numbered: <span class="ui">Synth / 01</span>, <span class="ui">Synth / 02</span>. Adding a one-per-Studio module again shows the one you have.</p>
<p>To remove an instrument, press <span class="ui">×</span> on its tab.</p>

<h2 id="transport">Transport, tempo and who plays</h2>
<ul>
<li>There is one clock. Every instrument stays in time with every other, to the sample.</li>
<li>The Studio's <span class="ui">Play</span> brings every instrument in. Its <span class="ui">Stop</span> stops all of them.</li>
<li>An instrument's own Play button plays that instrument only. If the clock is already running it comes in on the next bar. Its own Stop takes it out while the others play on.</li>
<li>With LUPA in the Studio and the menu next to Play on <span class="ui">LUPA</span>, the Studio's Play starts LUPA's loop instead. See <a href="#play-mode">What Play plays</a>.</li>
<li>Tempo and swing are the Studio's. On its own page, an instrument keeps its own Tempo slider.</li>
</ul>
<p><strong>Count-in.</strong> When LUCY or LUPA counts in before a recording, a large number counts down near the top of the page, over whichever tab is showing.</p>

<h2 id="rec-keep">Rec and Keep</h2>
<dl class="controls">
<dt>Rec</dt>
<dd>Records the master, after its limiter, to a WAV file (24-bit, lossless, about 16 MB a minute). If something is already sounding it records at once. If nothing is sounding, Rec arms and waits: the take starts on the first sound (with a fifth of a second before it, so the first hit is whole) or on bar 1 when you press Play. Press Rec again to stop, or to cancel while armed. The file is named like <code>triki-studio-2026-12-14-1412.wav</code>.</dd>
<dt>Keep</dt>
<dd>The Studio quietly holds the last minutes of the master while you play. Open Keep (or press <kbd>K</kbd>) and choose <span class="ui">Keep last 1 min</span>, <span class="ui">2 min</span>, <span class="ui">5 min</span> or <span class="ui">Keep since Play</span>. You get a WAV without having pressed Rec. It holds up to 5 minutes of sound; silence longer than 2 seconds is not held, so 2 minutes means 2 minutes of sound. While the clock runs, a Keep starts on a bar line. CALLIOPE's pads count too: play pads with the clock stopped and Keep offers <span class="ui">Keep since first pad</span>, from the first pad (and if you then press Play, the pads and the playing come in one file).</dd>
<dt>Keeping On · Off</dt>
<dd>The switch in Keep's menu. On holds the last 5 minutes in this tab (about 58 MB of memory). Off forgets it and holds nothing. Kept in this browser.</dd>
</dl>
<p>LUPA's metronome click is never in Rec, Keep or an export.</p>

<h2 id="scenes">Scenes: save, load, import, export</h2>
<p>A <a href="/help/glossary/#scene">Scene</a> is the whole Studio in one: which instruments are loaded and in what order, their names, the tempo, the Mix, each instrument's sound and pattern (its Preset) and LUPA's song. Audio is not inside a Scene: samples and takes stay in this browser.</p>
<h3 id="scenes-panel">The Scenes panel</h3>
<p>Press the <span class="ui">▾</span> after the Scene's name (on a phone, Scenes in the <span class="ui">☰</span>). From the top:</p>
<dl class="controls">
<dt>The Scene now</dt>
<dd>Its name, when it was saved, and what it holds (for example <span class="ui">96 BPM · ASTRID · PETRA</span>). <span class="ui">Changed since you saved it</span> shows when the Studio no longer matches the saved copy.</dd>
<dt>Save</dt>
<dd>Saves the Scene in this browser under its name, over the saved copy. <kbd>⌘S</kbd> on a Mac, <kbd>Ctrl+S</kbd> elsewhere, works anywhere in the Studio, inside an instrument too.</dd>
<dt>Save as…</dt>
<dd>Saves a new Scene with a name and optional tags.</dd>
<dt>Search and the list</dt>
<dd>Search by name, tag or instrument. Each row shows a Scene's name, when it was saved and what it holds. Click a row to load it. <span class="ui">⋯</span> on a row: Rename, Duplicate, Export, Delete. The demo is pinned at the top. Up to 200 Scenes are kept.</dd>
<dt>New scene</dt>
<dd>Asks first, then stops the music and reloads the Studio with one of each instrument, a fresh Mix and 120 BPM. Each instrument keeps its own sound and pattern. Use Reset for a blank canvas.</dd>
<dt>Import</dt>
<dd>Opens a Scene file (<code>.json</code>). It joins your Scenes and loads.</dd>
<dt>Export</dt>
<dd>Downloads the Scene as a file, to keep or send to someone. On another computer they use Import.</dd>
<dt>Reset Studio…</dt>
<dd>See <a href="#reset">Reset</a>.</dd>
</dl>
<p><strong>Loading a Scene</strong> stops the music and reloads the Studio with that Scene's instruments, sounds, patterns, mix and tempo. It stays stopped until you press Play. When every instrument has taken its sound the status line says so, or names any instrument that kept its own.</p>
<p>Older Scenes always load: each part is brought forward to the current version.</p>

<h2 id="first-visit">First visit and the demo</h2>
<p>The first time you open the Studio in a browser, it starts as a blank canvas: one ASTRID synth, with CALLIOPE and LUPA beside it. The Mix asks <span class="ui">New here? Hear the Studio first.</span></p>
<ul>
<li><span class="ui">Start with the demo</span> loads a ready Scene: drums, bass, synth, a sampler and an arp, with patterns ready to play. Press Play, then change anything.</li>
<li><span class="ui">Start from scratch</span> keeps the blank Studio.</li>
</ul>
<p>The question goes away once you answer it or add an instrument. The demo stays in the Scenes panel, at the top of your list, so you can load it any time.</p>

<h2 id="reset">Reset</h2>
<p><span class="ui">Reset Studio…</span> is the last item in the Scenes panel (on a phone, the last row of the <span class="ui">☰</span>). It sets the Studio back to its defaults: a blank canvas, the default Mix, 120 BPM, <span class="ui">Untitled scene</span>. Instruments added afterwards start empty.</p>
<ul>
<li><strong>Cleared:</strong> the Studio's instruments, mix, tempo and Scene name, and every instrument's state inside the Studio.</li>
<li><strong>Kept:</strong> your saved Scenes and presets, your browser preferences (theme, folds, meters), the audio stored in this browser (NYX samples, LUCY takes), the standalone instrument pages, and LUCY's timing calibration.</li>
<li><strong>Undo:</strong> a message <span class="ui">Studio reset · Undo</span> stays for 30 seconds, until you add or remove something. Undo puts everything back.</li>
</ul>

<h2 id="sharing">Sharing</h2>
<h3 id="share-scene">A whole Studio</h3>
<p>Export the Scene from the Scenes panel and send the file. The other person imports it. The file holds settings and patterns, not audio: a NYX pad or LUCY take recorded on your computer does not travel with it.</p>
<h3 id="share-link">One instrument's sound: links</h3>
<p>Presets in a library (ASTRID, PETRA, OLIVE and LAYLA) can be shared as a link. In the instrument's Presets, open a preset's <span class="ui">⋯</span> and choose <span class="ui">Copy link</span>. ASTRID also has Share in its Presets, for the sound you have now. The link is unlisted: anyone with it can open the sound, nobody else finds it. It carries settings only, never audio.</p>
<p>The link opens the instrument's own page with a bar at the top:</p>
<dl class="controls">
<dt>Audition</dt><dd>Plays the shared sound so you can hear it.</dd>
<dt>Keep</dt><dd>Keeps it in your library, under Shared. Until then your own sound, slots and presets are as they were.</dd>
<dt>Add to my Studio</dt><dd>Opens your Studio and adds a new copy of that instrument with the shared sound (ASTRID, PETRA and OLIVE).</dd>
<dt>×</dt><dd>Closes the bar and goes back to your sound.</dd>
</dl>

<h2 id="focus">Focus: play one instrument from anywhere</h2>
<p>Your keys normally play the instrument whose tab is open. Focus keeps them on one instrument, so you can play Synth 2 while you work in CALLIOPE, LUPA or the Mix.</p>
<ul>
<li><strong>Turn it on:</strong> right-click a channel's tab (touch and hold on a phone) and choose <span class="ui">Focus</span>. A dot appears at the upper left of that tab. Only one instrument has it at a time.</li>
<li><strong>Turn it off:</strong> choose Focus again. The keys follow the open tab.</li>
<li><strong>What it moves:</strong> the computer keys and a MIDI keyboard's keys. MIDI drum pads still follow the open tab.</li>
<li><strong>Which instruments:</strong> ASTRID, NYX and OLIVE, and LUCY while its oscillator is on. OLIVE plays from the A row while it has the Focus: <kbd>A</kbd> is C4, <kbd>Z</kbd> and <kbd>X</kbd> change the octave.</li>
<li><strong>Shortcuts:</strong> a key the focused instrument plays is a note, even if it is also a shortcut. <kbd>K</kbd> is a note while ASTRID has the Focus, so press the Keep button. Typing in a field never plays notes.</li>
</ul>
<p>Focus is saved with the Scene.</p>

<h2 id="midi">MIDI keyboards</h2>
<p>Plug in a USB MIDI keyboard and press <span class="ui">MIDI</span> in the header, then <span class="ui">Connect</span>. The browser asks once to allow MIDI devices. After that the Studio connects again by itself on later visits.</p>
<ul>
<li><strong>Keys play:</strong> by default, the tab in front. Pick one instrument there instead and the keys always play it; this is the same setting as <a href="#focus">Focus</a>. Modules that take no keys (LUCY, ARIA, LUPA, and PETRA, which has no keyboard) leave the keys with the last instrument that does.</li>
<li><strong>Velocity</strong> is real: play harder for louder.</li>
<li><strong>Sustain pedal</strong> holds notes until you lift it.</li>
<li><strong>Pads:</strong> pads on MIDI channel 10, notes 36 to 51, play pads 1 to 16 of the tab in front (for example NYX's).</li>
<li>The menu shows the device, the last message and <span class="ui">Disconnect</span>.</li>
</ul>
<p>MIDI works in Chrome, Edge and Firefox. Safari and every iPhone browser have no Web MIDI. If the item reads <span class="ui">MIDI blocked</span>, click the icon left of the address bar, allow MIDI devices and try again. See <a href="/help/troubleshooting/#midi">MIDI problems</a>.</p>

<h2 id="keys">Keyboard shortcuts</h2>
<table>
<thead><tr><th>Key</th><th>What it does</th></tr></thead>
<tbody>
<tr><td><kbd>Space</kbd></td><td>Play / Stop. With LUPA running the song, LUPA's Start / Stop.</td></tr>
<tr><td><kbd>Shift+Space</kbd></td><td>LUPA: Record, from any tab.</td></tr>
<tr><td><kbd>Backspace</kbd> · <kbd>Shift+Backspace</kbd></td><td>LUPA: Undo / Redo, from any tab, while LUPA is in the Studio.</td></tr>
<tr><td><kbd>⌘Z</kbd> · <kbd>⇧⌘Z</kbd></td><td>LUPA's tab: Undo / Redo (<kbd>Ctrl</kbd> on Windows). See <a href="/help/lupa/#edit">Editing a pass</a>.</td></tr>
<tr><td><kbd>⌘S</kbd> · <kbd>Ctrl+S</kbd></td><td>Save the Scene, from anywhere in the Studio.</td></tr>
<tr><td><kbd>K</kbd></td><td>Open Keep (unless the instrument in front plays K as a note, as ASTRID does).</td></tr>
<tr><td><kbd>?</kbd> · <kbd>Esc</kbd></td><td>Help mode on and off.</td></tr>
<tr><td><kbd>Ctrl+1</kbd> … <kbd>Ctrl+0</kbd></td><td>Show instrument tabs 1 to 10, in tab order (Control, not ⌘, on a Mac).</td></tr>
<tr><td><kbd>Ctrl+Shift+1</kbd> … <kbd>6</kbd></td><td>Show a module: Arp, Generator, Looper, Situation, LFO, Layers.</td></tr>
<tr><td><kbd>←</kbd> <kbd>→</kbd></td><td>With a tab focused: the previous or next tab.</td></tr>
<tr><td><kbd>Alt+←</kbd> <kbd>Alt+→</kbd></td><td>With a tab focused: move it and its strip.</td></tr>
<tr><td><kbd>1</kbd> … <kbd>0</kbd></td><td>The instrument in front: recall its slots or Favs.</td></tr>
</tbody>
</table>
<p>An instrument's own playing keys (ASTRID's keyboard row, NYX's pad keys) work as soon as its tab shows, even if you last clicked the Mix or the header. Each instrument page lists its own keys.</p>

<h2 id="offline">Offline, and on a phone</h2>
<p>After one visit online, the Studio and all its instruments are saved in the browser and open with no connection. The line at the bottom of the page (in the <span class="ui">☰</span> on a phone) says:</p>
<ul>
<li><span class="ui">Offline ready</span>: this Studio is saved in this browser.</li>
<li><span class="ui">Offline — some features need the internet</span>: you have no connection. The NYX Library, the Picker, live ARIA (it plays its 2010 recording instead) and plugins wait for the internet.</li>
<li><span class="ui">Update ready · Reload</span>: a newer Studio is saved. Reload to use it.</li>
</ul>
<p>There is nothing to install. On a phone you can add the Studio to your home screen from the browser's share or menu, and it opens from the same saved copy. The Studio runs on phones; advanced controls fold away under one line each, which you tap to open.</p>

<h2 id="saves">Where your work is kept</h2>
<p>Everything stays in this browser, on this computer. Nothing is uploaded, and there is no account.</p>
<table>
<thead><tr><th>What</th><th>Where</th></tr></thead>
<tbody>
<tr><td>The Studio now: instruments, mix, tempo, each instrument's sound and pattern</td><td>Saved as you go, in this browser.</td></tr>
<tr><td>Saved Scenes</td><td>The Scenes panel, in this browser. Export for a file.</td></tr>
<tr><td>Presets (Mine and Shared)</td><td>Each instrument's library, shared by every copy of that instrument, in the Studio and on its own page. In Chrome and Edge you can also link a folder on your computer (<a href="/help/astrid/#preset-folder">Presets folder</a>).</td></tr>
<tr><td>NYX samples, LUCY takes</td><td>Audio storage in this browser.</td></tr>
<tr><td>LUPA songs</td><td>LUPA's Songs menu, in this browser. A saved Scene holds its song too.</td></tr>
<tr><td>Recordings (Rec, Keep, exports)</td><td>Downloaded as files, where your browser saves downloads.</td></tr>
</tbody>
</table>
<p>The Studio and the standalone pages keep separate work: a pattern made on <a href="/rhythm/">/rhythm/</a> is not the one in your Studio's PETRA. Presets are shared between them.</p>
<div class="note"><p>Clearing your browser's data for netcomposer.art, or a private window, deletes this work. Export the Scenes and presets you care about. See <a href="/help/troubleshooting/#saves">Saves</a>.</p></div>
`,
};
