export default {
  slug: "troubleshooting",
  nav: "Troubleshooting",
  title: "Troubleshooting",
  description: "Fixes for common TRIKI problems: no sound, crackles, latency and Bluetooth headphones, MIDI, saves, and which browsers support what.",
  lede: "Most problems have a short answer. Start at the top.",
  body: `
<h2 id="no-sound">No sound</h2>
<ol>
<li><strong>Press Play.</strong> Browsers allow no sound until you click or press a key. Until then the Studio says <span class="ui">Audio is off: press Play to start</span>.</li>
<li><strong>Check what Play plays.</strong> If the menu next to Play says <span class="ui">LUPA</span> and LUPA's song is empty, Play starts recording a first pass and only the click sounds. Choose <span class="ui">STUDIO</span> to hear every instrument's pattern (<a href="/help/studio/#play-mode">What Play plays</a>).</li>
<li><strong>Something to play?</strong> A fresh ASTRID plays nothing until you play it, or CALLIOPE, VANE or LUPA do. A fresh NYX starts empty. Try the <a href="/help/studio/#first-visit">demo</a> to hear everything working.</li>
<li><strong>Look at the Mix.</strong> A muted channel (M), a soloed other channel (S), or a fader all the way down silences it. Check the master fader too.</li>
<li><strong>Look at the instrument.</strong> Its Master or Level slider, a muted lane, or its own Stop (it sits out until its Play or the Studio's Play).</li>
<li><strong>iPhone:</strong> if ASTRID says <span class="ui">iPhone paused audio. Tap any key to resume.</span>, tap a key. A phone call or another app can pause the page's sound.</li>
<li><strong>The computer:</strong> the right output device and volume, and the browser tab not muted.</li>
</ol>

<h2 id="crackles">Crackles and dropouts</h2>
<p>The <a href="/help/studio/#load-meter">Load</a> meter in the header shows how busy the audio is. It appears from 60%. When it reads Busy or Overloaded:</p>
<ul>
<li>Remove an instrument you aren't using, or an effect. Reverb, Phaser and Drive cost the most.</li>
<li>Fewer voices: ASTRID's Unison 4, OLIVE Deep's Stack 5 and four LAYLA layers on a chord multiply the work.</li>
<li>Close other heavy tabs and apps.</li>
</ul>

<h2 id="latency">Latency and Bluetooth headphones</h2>
<p>Bluetooth headphones and speakers add delay between the computer and your ears, and the browser may not report it correctly. You hear notes late when you play from the keys or a MIDI keyboard, and recordings can land late.</p>
<ul>
<li>For playing and recording, use wired headphones or the computer's own output.</li>
<li>In LUCY, use <a href="/help/lucy/#timing">Calibrate</a> once with speakers (not headphones), then Nudge if takes still sound early or late.</li>
<li>Monitor your mic only on headphones: on speakers it can feed back, and LUCY turns Monitor off if it does.</li>
</ul>

<h2 id="midi">MIDI keyboard not working</h2>
<ul>
<li>Use Chrome, Edge or Firefox. Safari and every iPhone browser have no Web MIDI.</li>
<li>Press <span class="ui">MIDI</span> in the header, then Connect. The browser asks once.</li>
<li><span class="ui">MIDI blocked</span>: click the icon left of the address bar, allow MIDI devices, and try again. Firefox may first ask to add a small site permission.</li>
<li><span class="ui">No keyboard plugged in</span>: plug it in; it shows by itself.</li>
<li>Keys play the tab in front (or the instrument you pinned in the MIDI menu). PETRA, LUCY, LUPA and ARIA take no keys.</li>
</ul>

<h2 id="saves">Saves and lost work</h2>
<ul>
<li>Your work is in this browser on this computer. Another browser, another computer or a private window starts empty. See <a href="/help/studio/#saves">Where your work is kept</a>.</li>
<li>Clearing the browser's data for netcomposer.art deletes Scenes, presets, samples and takes. Export Scenes and presets you care about; download takes as WAV.</li>
<li>A Scene file doesn't carry audio. NYX samples you loaded and LUCY takes must be on the computer that opens it.</li>
<li>The Studio and an instrument's own page keep separate work. A pattern made on <a href="/rhythm/">/rhythm/</a> won't be in your Studio's PETRA; save it as a preset and load it there.</li>
<li>Pressed Reset by mistake? Press Undo in the message within 30 seconds, before you add or remove anything.</li>
<li>A Scene loaded but an instrument kept its old sound: the status line names it. Load the Scene again, or load the sound from that instrument's presets.</li>
</ul>

<h2 id="offline">Offline</h2>
<p>The Studio works offline after one visit online. These wait for the internet: the NYX Library, the Picker, live ARIA (it plays its 2010 recording instead), plugins and share links. If the footer says <span class="ui">Update ready</span>, reload to use the newer Studio.</p>

<h2 id="browsers">Browsers</h2>
<table>
<thead><tr><th>Feature</th><th>Works in</th></tr></thead>
<tbody>
<tr><td>The Studio and every instrument</td><td>Chrome (recommended) and other current browsers, including Safari on iPhone and Mac.</td></tr>
<tr><td>MIDI keyboards</td><td>Chrome, Edge, Firefox. Not Safari or any iPhone browser.</td></tr>
<tr><td>Presets folder on your computer</td><td>Chrome, Edge.</td></tr>
<tr><td>LUCY: a tab's sound</td><td>Chrome.</td></tr>
<tr><td>LUCY: the whole computer's sound</td><td>Chrome 141 or later, on macOS 14.2 or later.</td></tr>
<tr><td>Phone motion (ARIA)</td><td>Phones with motion sensors; the phone asks once.</td></tr>
</tbody>
</table>
<p>Still stuck? <a href="https://github.com/netcomposer-art/netcomposer.art/issues">Report it</a> with your browser, computer and what you pressed.</p>
`,
};
