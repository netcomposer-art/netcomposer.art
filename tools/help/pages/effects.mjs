const fx = (rows) =>
  `<dl class="controls">${rows.map(([n, d, r]) => `<dt>${n}</dt><dd>${d}${r ? `<span class="range">${r}</span>` : ""}</dd>`).join("")}</dl>`;

export default {
  slug: "effects",
  nav: "Effects",
  title: "Effects (Hacks)",
  description:
    "Every TRIKI effect and its controls: Delay, Reverb, Hall, Ensemble, Gate, Crunch, Flanger, Chorus, Phaser, EQ, Drive, Compressor, Width, Panner, Filter and Sidechain, plus ASTRID's Juno chorus and Choir, Mix inserts and sends.",
  lede: "TRIKI calls its effects Hacks. Every instrument and the Mix use the same effects, so a Delay sounds the same wherever you add it.",
  body: `
<h2 id="where">Where effects live</h2>
<table>
<thead><tr><th>Where</th><th>Effects</th></tr></thead>
<tbody>
<tr><td><a href="/help/astrid/#hacks">ASTRID</a> Hacks</td><td>Up to four, any order: every effect below, plus Juno chorus and Choir.</td></tr>
<tr><td><a href="/help/petra/#hacks">PETRA</a> Hacks</td><td>Filter, Drive, Compressor, in that order.</td></tr>
<tr><td><a href="/help/olive/#hacks">OLIVE</a> Hacks</td><td>Drive, Delay.</td></tr>
<tr><td><a href="/help/nyx/#hacks">NYX</a> Hacks</td><td>Crunch, Filter, Drive, Compressor, in that order.</td></tr>
<tr><td><a href="/help/lucy/#hacks">LUCY</a> Hacks</td><td>EQ, Compressor.</td></tr>
<tr><td><a href="#mix-inserts">Mix inserts</a></td><td>Each channel and the master: Chorus, Compressor, Crunch, Delay, Drive, Ensemble, EQ, Filter, Flanger, Gate, Hall, Panner, Phaser, Reverb, Sidechain (channels only), Width (in the Add menu's alphabetical order).</td></tr>
<tr><td><a href="#sends">Mix sends</a></td><td>A · Reverb and B · Delay, shared by every channel.</td></tr>
</tbody>
</table>

<h2 id="card">Every effect card</h2>
<ul>
<li><strong>On</strong>: off, the sound passes untouched and the settings are kept. Delay and reverb tails ring out when you switch them off.</li>
<li><strong>Level meter</strong>: the level going in (left bar) and coming out (right bar), from −48 dB to full scale; orange near clipping. Off, it still shows the input, greyed.</li>
<li><strong>More</strong>: the settings most sounds leave alone.</li>
<li><strong>Move</strong> and <strong>×</strong>: in ASTRID and the Mix, reorder or remove the effect.</li>
<li><strong>Fold</strong> (Mix): folds the card sideways into a narrow column; it keeps sounding. <strong>Widen</strong>: opens a card wide so its graph is easy to see; <kbd>Esc</kbd> puts it back.</li>
<li>Double-click a dial to reset it.</li>
</ul>

<h2 id="delay">Delay</h2>
<p>Echoes of the sound, timed to the beat.</p>
${fx([
  ["Timing", "The time between echoes as a note length at the tempo.", "1/32 · 1/16 · 1/8 · 1/8 dotted · 1/4 · 1/4 dotted · 1/2"],
  ["Feedback", "How many echoes: more feedback, a longer trail.", "0 to 90% · default 35%"],
  ["Wet/dry", "How loud the echoes are against the dry sound.", "0 to 100%"],
  ["Tone (More)", "Darkens the echoes. Off leaves them bright.", "800 Hz to off · default off"],
  ["Low cut (More)", "Takes the low end out of the echoes.", "off to 1000 Hz · default off"],
  ["Mode · Send (More)", "Insert, or Send with a send amount.", ""],
  ["Free time (More)", "A time in beats instead of a note value. Off uses Timing.", "off to 2 beats"],
  ["Ping-pong (More)", "On: the echoes bounce left, right, left.", "default Off"],
  ["Offset (More)", "The right side's echoes come later, up to a 1/32 note. Wide without ping-pong.", "default off"],
  ["Width (More)", "How far apart the echoes sit: 0% centred, 100% as they are, 200% extra wide.", "0 to 200% · default 100%"],
])}

<h2 id="reverb">Reverb</h2>
<p>A plate reverb: puts the sound in a space.</p>
${fx([
  ["Pre-delay", "A gap before the reverb starts, which keeps the note clear.", "0 to 200 ms"],
  ["Size", "How big the space sounds.", "0.50× to 1.50× · default 1.00×"],
  ["Decay", "How long the tail lasts.", "0 to 100% · default 50%"],
  ["Damping", "Darkens the tail over time, like soft walls.", "0 to 100%"],
  ["Mix", "How much reverb you hear.", "0 to 100%"],
])}

<h2 id="hall">Hall</h2>
<p>A long, smooth room for strings and pads.</p>
${fx([
  ["Size", "How big the room is.", "0 to 100% · default 60%"],
  ["Decay", "How long the room rings, to near silence.", "0.5 to 12 s · default 3.5 s"],
  ["Pre-delay", "A gap before the room starts.", "0 to 250 ms · default 20 ms"],
  ["Tone", "Lower darkens the room.", "1.5 to 19 kHz · default 7 kHz"],
  ["Mix", "How much of the room you hear.", "0 to 100% · default 25%"],
  ["Low cut (More)", "Keeps the room out of the lows.", "off to 1000 Hz · default 120 Hz"],
  ["Width (More)", "How wide the room spreads.", "0 to 100% · default 100%"],
  ["Motion (More)", "Slow movement inside the room so no note rings on one tone.", "0 to 100% · default 30%"],
])}

<h2 id="ensemble">Ensemble</h2>
<p>The lush string machine chorus: each side hears the other through a slowly swept delay. Wide and smooth.</p>
${fx([
  ["Rate", "How fast it sweeps.", "0.05 to 10 Hz · default 0.32 Hz"],
  ["Depth", "How far each sweep goes.", "default 60%"],
  ["Width", "How wide it spreads.", "default 80%"],
  ["Mix", "Effect against dry.", "default 50%"],
  ["Voices (More)", "3 or 6.", "default 3"],
  ["Vibrato (More)", "A pitch wobble in the swept voices.", "default 20%"],
])}

<h2 id="gate">Gate</h2>
<p>A step shaper in time with the tempo: each step has a level and a shape. A Mix insert. Locked to the bar on Play; while stopped it runs free at the tempo (the playing step's ring is dimmed).</p>
${fx([
  ["Pattern", "A starting pattern: Ducker (where a new Gate starts), Tide, Stutter, Lope, Embers, Sieve.", ""],
  ["Steps", "Tap or drag up and down to draw each step's level. Hold a step (or right-click it) to give it its own shape: Hard, Pump, Swell, Blip, Glide.", ""],
  ["Rate", "How long a step is.", "1/4 · 1/8 · 1/16 · 1/8T"],
  ["Swing", "Pushes every second step later.", "0 to 100%"],
  ["Depth", "How deep the steps cut.", "default 90%"],
  ["Mix", "Effect against dry.", "default 100%"],
  ["More", "Steps (8 or 16), Mode (Volume, or Filter: a low-pass opens instead, with Resonance), Smooth (1 to 20 ms, so no step edge clicks), Spread.", ""],
])}

<h2 id="crunch">Crunch</h2>
<p>An old sampler's converter, the S950 and SP-1200 grit. First in NYX's chain; a Mix insert too.</p>
${fx([
  ["Rate", "The sample rate, with no filter on the way down, so highs fold back as grit.", "4 to 44.1 kHz · default 26 kHz"],
  ["Bits", "The bit depth. 16 is clean, 12 is the SP-1200, 8 and under hiss and crackle.", "4 to 16 · default 12"],
  ["Steps (More)", "Hard holds each sample (stairs); Smooth draws a line between them (softer grit).", "default Hard"],
])}

<h2 id="flanger">Flanger</h2>
<p>A sweeping, jet-plane whoosh made by a very short moving delay.</p>
${fx([
  ["Rate", "How fast it sweeps.", "0.05 to 10 Hz · default 0.20 Hz"],
  ["Depth", "How far each sweep goes.", "default 70%"],
  ["Feedback", "Feeds the effect into itself for a stronger, more resonant sound.", "−90 to +90% · default +50%"],
  ["Mix", "Effect against dry.", "default 50%"],
])}

<h2 id="chorus">Chorus</h2>
<p>Copies of the sound slightly moving in pitch, for width and shimmer.</p>
${fx([
  ["Rate", "How fast it sweeps.", "default 0.79 Hz"],
  ["Depth", "How far each sweep goes.", "default 50%"],
  ["Spread", "How far apart left and right are.", "default 70%"],
  ["Mix", "Effect against dry.", "default 40%"],
])}

<h2 id="phaser">Phaser</h2>
<p>A swirling sweep made by notches moving through the sound.</p>
${fx([
  ["Rate", "How fast it sweeps.", "default 0.40 Hz"],
  ["Depth", "How far each sweep goes.", "default 70%"],
  ["Stages", "More stages make more notches, for a deeper swirl.", "4 · 6 · 8 · default 6"],
  ["Feedback", "Makes the swirl stronger.", "0 to 90% · default 30%"],
  ["Mix", "Effect against dry.", "default 50%"],
])}

<h2 id="eq">EQ</h2>
<p>Tone control on a graph. Drag a dot: up and down for gain, sideways for frequency, the wheel for how wide (Q). Ctrl-drag a dot to change its Q. Pressing a dot highlights its sliders. Double-click a dot to reset it. On a phone, tap the graph to open it wide first; in ASTRID, open the card wide to drag the dots. ASTRID's EQ also has its own Modulation rows.</p>
${fx([
  ["Low", "A low shelf: boost or cut everything below Low at.", "−18 to +18 dB · Low at 30 to 600 Hz, default 150 Hz"],
  ["Mid", "A movable middle band.", "−18 to +18 dB · Mid at 200 Hz to 5 kHz · Q 0.3 to 6"],
  ["High", "A high shelf: boost or cut everything above High at.", "−18 to +18 dB · High at 2 to 16 kHz, default 6 kHz"],
  ["Low-mid · High-mid (More)", "Two more bands, each with gain, frequency and Q.", "low-mid 60 Hz to 1.5 kHz · high-mid 800 Hz to 12 kHz"],
])}

<h2 id="drive">Drive</h2>
<p>Saturation and distortion, from warm to crunchy.</p>
${fx([
  ["Drive", "How hard the sound is pushed. 0 is clean.", "clean to +24 dB"],
  ["Output", "The level after the drive, to match the loudness back.", "−12 to +12 dB"],
  ["Mix", "Driven against clean.", "default 100%"],
  ["Curve (More)", "Smooth is warm and keeps the level steady; Acid is harder and rawer.", "default Smooth"],
  ["Tone (More)", "Darkens the driven sound. All the way up is off.", "500 Hz to off"],
  ["Bias (More)", "Makes the distortion lopsided, for warmer, tube-like harmonics. 0% is even.", "0 to 100%"],
  ["Accent → drive · tone (More)", "On OLIVE: extra drive and brightness on accented steps.", "−100 to +100%"],
])}

<h2 id="compressor">Compressor</h2>
<p>Evens out the volume: loud parts are turned down so the sound is tighter. The gauge shows what reaches it (In, with the threshold as a tick), how much it turns down (GR) and what comes out (Out).</p>
${fx([
  ["Threshold", "The level above which it turns the sound down. Lower acts on more of it.", "−60 to 0 dB"],
  ["Ratio", "How strongly it turns down above the threshold. 1:1 does nothing.", "1:1 to 20:1"],
  ["Attack", "How fast it reacts. Slower lets each hit's punch through.", "1 to 100 ms · default 10 ms"],
  ["Release", "How fast it lets go.", "10 to 1000 ms · default 150 ms"],
  ["Makeup", "Turns the result back up.", "0 to +24 dB"],
])}
<h3 id="compressor-presets">Compressor presets</h3>
<p>In the Mix, on a channel or the master, a <span class="ui">Preset</span> menu sits under the meters. Picking one sets every slider; <span class="ui">Undo</span> puts them back. Once you move a slider the menu reads, for example, <span class="ui">Edited · Punchy</span>; pick Punchy again to return to it. Settings that are not a preset read <span class="ui">Custom</span>.</p>
<ul>
<li><strong>Default</strong>: the Compressor as it comes.</li>
<li><strong>Punchy</strong> (Drums): hits jump out, what follows is tucked in.</li>
<li><strong>Smashed</strong> (Drums): flattened and pumping, the quiet parts come up loud.</li>
</ul>

<h2 id="width">Width</h2>
<p>Makes the stereo image narrower or wider, and moves it. A mono sound has no sides, so width leaves it as it is.</p>
${fx([
  ["Width", "100% is unchanged; less narrows toward mono; more widens.", "0 to 200%"],
  ["Balance", "Moves the whole sound left or right.", "L 100 to R 100"],
])}

<h2 id="filter-fx">Filter</h2>
<p>ASTRID's VCF filters, on the whole sound: low pass, high pass or band pass, in the same four models. Its cutoff can stay where you put it or move on its own, slowly for a sound that opens and closes over bars, or fast for a wobble. A small curve shows the filter; when it moves, a dot rides the curve. In ASTRID's Hacks and in the Studio's Mix inserts. (PETRA's and NYX's fixed Filter is a simpler one, unchanged.)</p>
${fx([
  ["Type", "Low pass, high pass or band pass. Hover a picture for its name.", "default low pass"],
  ["Cutoff", "Where the filter starts working (Centre on band pass).", "20 Hz to 20 kHz · default 2 kHz"],
  ["Resonance", "A peak at the cutoff. High settings ring.", "0.1 to 20 · default 1.0"],
  ["Model", "Clean (the plain filter), Ladder, SVF or Punch: the VCF's characters, the same sound.", "default Ladder"],
  ["From", "What moves the cutoff: nothing, its own LFO, or one of the Studio's Global LFOs (in step with every instrument).", "None, Own LFO, Global LFO 1 to 4"],
  ["Shape, Rate, Sync", "How its own LFO moves (shown when From is Own LFO).", "0.01 to 10 Hz, or Sync to a note length up to 32 bars"],
  ["Depth", "How far the cutoff swings each way.", "0 to 4 octaves · default 1"],
  ["Drive (More)", "Pushes the sound into the filter's saturation for grit. Not on Clean.", "0 to 100%"],
  ["Morph (More)", "SVF only: turns low pass through a notch to high pass.", "0 to 100%"],
  ["Mix (More)", "How much filtered sound against the original.", "0 to 100% · default 100%"],
])}
<p>A Ladder at high Resonance comes out louder than the dry sound, as in the VCF: turn the next stage down a little if it jumps.</p>

<h2 id="panner">Panner</h2>
<p>Moves the sound between left and right on its own: slowly and deeply, for a sound that drifts across the room, or quickly, for a ping-pong. A dot on the line shows where it is now. In ASTRID's Hacks and in the Studio's Mix inserts.</p>
${fx([
  ["From", "What moves it: its own LFO, or one of the Studio's Global LFOs (in step with every instrument).", "Own LFO, Global LFO 1 to 4"],
  ["Shape", "How it moves from side to side. Hover a picture for its name.", "Sine, Triangle, Square smoothed, Random smooth"],
  ["Rate", "How fast it moves (its own LFO).", "0.01 to 10 Hz · default 0.10 Hz"],
  ["Sync", "Locks one trip to a note length or up to 32 bars, on the beat. Off: Rate sets it.", "Off, 1/16 to 32 bars"],
  ["Depth", "How far it swings each way from Centre. 0% holds it still.", "0 to 100% · default 60%"],
  ["Centre", "Where it swings around.", "L 100 to R 100"],
  ["Phase (More)", "Where in its trip it starts. Two Panners 180° apart move opposite ways.", "0 to 360°"],
  ["Smooth (More)", "How gently it glides to each new place.", "1 to 500 ms · default 20 ms"],
  ["Stereo in (More)", "For stereo sounds: Move carries the whole image across; Balance fades the far side.", "Move, Balance"],
])}

<h2 id="sidechain">Sidechain</h2>
<p>Makes room in one channel for another: a pad that steps back while a voice sings, or a bass that ducks under the kick. Put it on the channel that should give way and pick the one it listens to. It hears that channel before its effects, fader and mute, so a muted kick can still pump a bass. In the Studio's Mix inserts, on channels.</p>
<p>In the graph, the bars are what it hears and the curve hanging from the top is what it takes away just now. Drag the two lines to set the range it works in. The headphones play only what it hears, to your speakers; Rec, Keep and Grab still get the mix.</p>
${fx([
  ["Preset", "Room for a voice, Kick over bass, Pump, Gentle dip.", ""],
  ["Listens to", "The channel it makes room for.", "Any other channel"],
  ["Carve or Duck", "Carve takes out only the tones the other channel is using. Duck turns the whole sound down.", ""],
  ["Amount", "How much it takes away.", "0 to 100% · default 60%"],
  ["Attack", "How fast it makes room.", "1 to 200 ms · default 12 ms"],
  ["Release", "How fast the sound comes back.", "10 ms to 1.5 s · default 140 ms"],
  ["Works on", "The whole stereo picture, only its middle (where a voice sits), or only its sides.", "All, Middle, Sides"],
  ["From, Up to (More)", "The range as numbers.", "30 Hz to 16 kHz"],
])}

<h2 id="astrid-only">ASTRID only: Juno chorus and Choir</h2>
${fx([
  ["Juno chorus", "The classic Juno-60 chorus: two slowly swept delays, one per side. <strong>Mode</strong>: I and II are slow, lush sweeps; I + II is a fast shimmer. <strong>Hiss</strong>: the faint noise of the original circuit.", ""],
  ["Choir", "Vowel formants over the sound: saws become a choir. <strong>Vowel</strong>: Ah, Oh or Oo. Less Mix blends the plain sound back in.", ""],
])}
<p>Older ASTRID presets may also hold Low-pass, High-pass and Band-pass filter Hacks. They load and play, but are no longer offered in Add.</p>

<h2 id="filter">Filter (PETRA and NYX)</h2>
<p>A filter on the whole instrument. <strong>Mode</strong>: Low pass keeps the lows, High pass the highs, Band pass a band around Cutoff. <strong>Cutoff</strong>: in Low pass, all the way up is open. The curve shows what passes (high) and what is cut (low).</p>

<h2 id="mix-inserts">Mix inserts</h2>
<p>On each channel strip and on the master, <span class="ui">Inserts</span> shows that strip's own effects, applied before its fader and sends. <span class="ui">Add</span> offers the list above. The master starts with none and takes up to three. Inserts save with the Mix and with Scenes.</p>
<p><strong>Plugins.</strong> Add also has a Plugins section for effects from files on your computer: <span class="ui">Load plugin folder…</span> or <span class="ui">Load plugin from files…</span> pick a <code>plugin.json</code> and its file, say who made it, and run only after <span class="ui">Load and run</span>. A copy is kept in this browser. A plugin that crashes is stopped and its card says so; the mix plays on.</p>

<h2 id="sends">Sends</h2>
<p>Each channel's <strong>A</strong> and <strong>B</strong> knobs feed two shared effects: <strong>A · Reverb</strong> and <strong>B · Delay</strong>. Halfway is about half as loud (−10 dB); all the way is 0 dB. The master's <span class="ui">Sends</span> button shows or hides them; it is outlined while a channel sends to them, and they sound either way. Folded, click a column to open it. Sending several instruments to one reverb puts them in the same room.</p>
`,
};
