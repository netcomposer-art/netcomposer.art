export default {
  slug: "vane",
  nav: "VANE · Arp",
  title: 'VANE <span class="kind">/ Arp</span>',
  description:
    "VANE, TRIKI's arp module: up to four lanes that never restart, each with its own notes, instrument, rate and time signature; the Drone lane, the Catcher and Modulation.",
  lede: "VANE plays up to four arp lanes into the Studio's instruments. Lanes never restart, so lanes at different rates and time signatures drift apart and meet again.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Patterns that weave. Each lane is an arpeggiator with its own notes (a chord, a scale, or the keys you hold), its own instrument, rate and time signature. A lane in 5/4 against one in 7/8 makes patterns no single arp would. VANE makes no sound itself: it plays the instruments you pick. Every change lands on the next step; the pattern keeps its place.</p>
<p>Add VANE from the Mix's Add list (Arp). It plays only in the Studio; its own page (<a href="/vane/">/vane/</a>) shows the controls and says <span class="ui">Open VANE in the Studio to play it</span>.</p>

<h2 id="views">Views</h2>
<p>Three views across the top: <span class="ui">Lanes</span> (the lanes and their settings), <span class="ui">Catcher</span> (what VANE listens for when lanes cross) and <span class="ui">Modulation</span> (what moves the lanes). <span class="ui">Add lane ▾</span> adds an <a href="#lanes">Arp</a> lane (a chord, scale or keys, in a shape) or a <a href="#drone">Drone</a> lane (one note, a pulse; filter and sends).</p>
<p><strong>The weave</strong> draws what the lanes play together over the last two bars. Each lane also draws its own notes, two bars around now; the faint notes are what comes next.</p>

<h2 id="lanes">An Arp lane</h2>
<p>Click a lane to select it. Double-click its name to rename it. Under the settings, <span class="ui">What it's doing</span> says what the lane plays in a sentence, for example <span class="ui">Climbs the C major chord (3 notes) within one octave, playing every eighth, notes a little short, the first of each bar louder.</span></p>
<dl class="controls">
<dt>Plays</dt><dd>The instrument in the Studio this lane plays.</dd>
<dt>From</dt><dd>What the lane plays from: a <span class="ui">Chord</span> (root, chord type and octave), a <span class="ui">Scale</span>, or the <span class="ui">Keys</span> you hold on an instrument. With Keys, <strong>Hold</strong> keeps the last keys playing after you let go. Played keys come from your hands or MIDI, never from what a lane sends, so a lane never hears itself.</dd>
<dt>Rate</dt><dd>How often the lane steps: 1/2 to 1/32, with dotted and triplet values.</dd>
<dt>Time</dt><dd>The lane's own time signature, from 2/4 to 15/16. Lanes in different times drift against each other and meet again.</dd>
<dt>Clear lane · Delete lane</dt><dd>Clear puts the lane's notes, Rate, Time, sliders and Shape stops back to a new lane's; it keeps its instrument, name, Level, Mute and Solo. Undo takes it back. Delete takes the lane out (the last lane is cleared instead).</dd>
</dl>
<h3 id="sliders">The seven sliders</h3>
<p>Each slider shows a word and a small picture of what it does. They are numbered K1 to K7.</p>
<dl class="controls">
<dt>Shape (K1)</dt><dd>The order the lane walks its notes: Up, Down, Pendulum, Outside-In and others. <span class="ui">Shape moves through ▸</span> sets up to four orders; the slider moves between them.</dd>
<dt>Density (K2)</dt><dd>How many steps of each bar play, spread evenly (for example, 6 of every 8). All plays every step.</dd>
<dt>Range (K3)</dt><dd>How many octaves the lane climbs through, one to four.</dd>
<dt>Rotate (K4)</dt><dd>Which note the lane starts on.</dd>
<dt>Gate (K5)</dt><dd>How long each note lasts, from short to held.<span class="range">10 to 100%</span></dd>
<dt>Velocity (K6)</dt><dd>How hard the notes play.</dd>
<dt>Accent (K7)</dt><dd>Makes the first note of each bar louder, by this much. None is off.</dd>
<dt>Level · M · S</dt><dd>The lane's level, mute and solo.</dd>
</dl>
<p>At the foot, a row per lane shows all its settings at a glance, so you can compare lanes.</p>

<h2 id="drone">The Drone lane</h2>
<p>A Drone plays the key's root as a pulse, on every eighth note at the Studio's tempo by default. Each Drone gets its own instrument (VANE offers a new Synth for it).</p>
<dl class="controls">
<dt>Rate</dt><dd>How fast the pulse runs, down to 1/2; faster values stutter. Straight, Dotted + triplet, or Free.</dd>
<dt>Note</dt><dd>Which note, in the scale or chromatic.</dd>
<dt>Gate</dt><dd>How long each pulse lasts.</dd>
<dt>Filter</dt><dd>LP, BP, HP or off, with Cutoff and Resonance. VANE moves the Drone instrument's own filter and High-pass.</dd>
<dt>Sends</dt><dd>Reverb (A) and Delay (B), on the Drone instrument's Mix strip. Delay B's Time is shared by every instrument that sends to B.</dd>
</dl>
<p>If the Drone's instrument has Hacks or inserts, their controls show here too.</p>

<h2 id="catcher">Catcher</h2>
<p>When lanes cross, some notes land together and make chords nobody wrote. The Catcher listens to everything the lanes play together and catches those chords. Caught notes are ringed in the weave, and each catch is named where it landed.</p>
<dl class="controls">
<dt>What to listen for</dt><dd>What the Catcher catches. Today it catches chords.</dd>
<dt>Harvest arp</dt><dd>Arpeggiates the latest catch until the next one, for at most the Hold. <strong>Harvest plays</strong> picks its instrument, <strong>Harvest rate</strong> its speed.</dd>
<dt>Sources heard · silent</dt><dd>Silent: the lanes play for the Catcher only, so you hear only the catches.</dd>
</dl>

<h2 id="modulation">Modulation</h2>
<p>Signals that move the lanes' sliders around where you set them, never past their ends.</p>
<ul>
<li><strong>ARIA</strong>: the ground's energy and your phone's tilt may move all seven sliders. A phone <strong>shake</strong> is an event: on the next bar, the next Shape order, a Rotate step, or one accented bar. Needs <a href="/help/aria/">ARIA</a> in the Studio.</li>
<li><strong>Global LFOs</strong>: the Studio's four <a href="/help/olga/">OLGA</a> LFOs may move all seven, exactly as shaped.</li>
<li><strong>PETRA's drums</strong>: the last bar of each drum in PETRA's pattern can shape a slider. A drum that isn't playing moves nothing.</li>
<li><strong>Place</strong>: where you are on Earth, measured from Shelter Island (see <a href="/help/astrid/#place">Place</a>), colours how the lanes are played, never what they play: Gate, Velocity and Accent only. At Shelter Island a lane plays exactly as set. Place belongs to your browser, never to a song or a link.</li>
</ul>

<h2 id="studio">In the Studio</h2>
<ul>
<li>VANE's own Play plays VANE's lanes alone. The Studio's Play plays everything.</li>
<li>While <a href="/help/lupa/">LUPA</a> loops, VANE can <span class="ui">Play along</span> to come in.</li>
<li><kbd>Ctrl+Shift+1</kbd> shows VANE.</li>
</ul>

<h2 id="tips">Tips</h2>
<ul>
<li>Two lanes on the same chord, one in 4/4 at 1/8 and one in 7/8 at 1/16, on two different synths.</li>
<li>Turn the sources silent and let the Harvest arp play only what the Catcher finds.</li>
<li>Low Density with high Accent makes sparse, punctuated lines.</li>
</ul>
`,
};
