export default {
  slug: "index",
  nav: "Help home",
  title: "TRIKI Help",
  description:
    "How to use TRIKI, the free music studio in the browser: the Studio, every instrument and module, effects, a glossary and troubleshooting.",
  lede: "TRIKI is a free music studio that runs in your browser. Drums, bass, synth, sampler, audio, a chord generator, arps and a looper play together on one clock and one mixer.",
  body: `
<h2 id="what">What TRIKI is</h2>
<p>TRIKI is a groovebox more than a DAW. You start a pattern, let it run, and change things while it plays. When something good happens you can record it, or keep the last few minutes after the fact.</p>
<p>Everything happens in one page, the <a href="/studio/">Studio</a>. Each instrument and module sits on its own tab under a mixer, the Mix. They all follow the Studio's tempo, start on the Studio's Play and go to the same master output. Every part also runs on its own page, for example <a href="/synth/">/synth/</a> for ASTRID.</p>
<p>Nothing is installed and you need no account. Your work is kept in this browser on this computer. To move it elsewhere, export a file or share a link (see <a href="/help/studio/#saves">Where your work is kept</a>).</p>

<figure class="diagram" aria-labelledby="fig-flow">
<svg viewBox="0 0 640 200" role="img" aria-labelledby="fig-flow-t">
<title id="fig-flow-t">Modules send notes or signals to instruments; instruments play into their Mix channels; the channels meet at the master.</title>
<text class="t-sub" x="0" y="16">Modules</text>
<rect class="box-sub" x="0" y="28" width="150" height="34"/><text class="t" x="12" y="50">CALLIOPE · VANE</text>
<rect class="box-sub" x="0" y="72" width="150" height="34"/><text class="t" x="12" y="94">LUPA · LAYLA</text>
<rect class="box-sub" x="0" y="116" width="150" height="34"/><text class="t" x="12" y="138">ARIA · OLGA</text>
<text class="t-sub" x="220" y="16">Instruments</text>
<rect class="box" x="220" y="28" width="170" height="122"/>
<text class="t" x="234" y="52">ASTRID  Synth</text><text class="t" x="234" y="74">PETRA  Rhythm</text><text class="t" x="234" y="96">OLIVE  Bass</text><text class="t" x="234" y="118">NYX  Sampler</text><text class="t" x="234" y="140">LUCY  Audio</text>
<path class="wire" d="M150 45 H220 M150 89 H220 M150 133 H220"/>
<text class="t-sub" x="460" y="16">Mix</text>
<rect class="box" x="460" y="28" width="80" height="122"/><text class="t" x="472" y="94">Channels</text>
<path class="wire-acc" d="M390 89 H460 M540 89 H580"/>
<rect class="box" x="580" y="70" width="60" height="38"/><text class="t" x="588" y="94">Master</text>
<circle class="dot" cx="610" cy="130" r="4"/><text class="t-sub" x="560" y="170">Rec · Keep</text>
</svg>
<figcaption>Modules make no sound. They send notes or signals to the instruments, which play into the Mix.</figcaption>
</figure>

<h2 id="start">Get started in five steps</h2>
<ol class="steps">
<li><strong>Open the Studio.</strong> Go to <a href="/studio/">netcomposer.art/studio</a>. Chrome is the best choice: it has everything, including MIDI keyboards (see <a href="/help/troubleshooting/#browsers">Browsers</a>). Turn the sound up and use headphones or good speakers.</li>
<li><strong>Start from the demo, or from scratch.</strong> On a first visit the Mix shows <span class="ui">New here?</span> Press <span class="ui">Start with the demo</span> to load a ready Scene with drums, bass, synth, a sampler and an arp. Press <span class="ui">Start from scratch</span> to keep the blank Studio: one ASTRID synth, with CALLIOPE (Generator) and LUPA (Looper) beside it. The demo stays at the top of your Scenes list (<a href="/help/studio/#first-visit">First visit and the demo</a>).</li>
<li><strong>Add an instrument.</strong> Press <span class="ui">+ Add</span> in the Mix, or the <span class="ui">+</span> after the tabs, and pick one: Rhythm, Bass, Synth, Audio, Sampler, or a module such as Generator or Looper (<a href="/help/studio/#adding">Adding and removing</a>).</li>
<li><strong>Play and record.</strong> Press <span class="ui">Play</span> (or <kbd>Space</kbd>). The small menu next to Play says what Play starts: <span class="ui">STUDIO</span> plays every instrument's own pattern; <span class="ui">LUPA</span> starts LUPA's loop, which records what you play into passes (<a href="/help/studio/#play-mode">What Play plays</a>). Play the synth from your computer keys or a MIDI keyboard. Press <span class="ui">Rec</span> to record the master to a WAV file, or press <span class="ui">Keep</span> afterwards to save the last minutes you played (<a href="/help/studio/#rec-keep">Rec and Keep</a>).</li>
<li><strong>Save a Scene, then share it.</strong> Press <kbd>⌘S</kbd> (<kbd>Ctrl+S</kbd> on Windows) to save the whole Studio as a Scene in this browser. Use Export in the Scenes panel to get a file you can send to someone. To share one instrument's sound, copy its link from its Presets (<a href="/help/studio/#scenes">Scenes</a>, <a href="/help/studio/#sharing">Sharing</a>).</li>
</ol>

<h2 id="contents">Contents</h2>
<ul class="contents">
<li><a href="/help/studio/">Studio</a><span>Header, Mix, transport and tempo, Scenes, MIDI, keys, offline.</span></li>
<li><a href="/help/astrid/">ASTRID · Synth</a><span>The core synth: oscillators, filter, amp, arp, modulation, Hacks.</span></li>
<li><a href="/help/petra/">PETRA · Rhythm</a><span>The drum machine: eleven lanes, kits, moves and effects.</span></li>
<li><a href="/help/olive/">OLIVE · Bass</a><span>The bass line sequencer with the Acid and Deep voices.</span></li>
<li><a href="/help/nyx/">NYX · Sampler</a><span>Sixteen pads, a step grid, the Library, chopping and Instrument mode.</span></li>
<li><a href="/help/lucy/">LUCY · Audio</a><span>Record loops from your mic, your computer or the Studio's master.</span></li>
<li><a href="/help/calliope/">CALLIOPE · Generator</a><span>Chord pads, progressions, rhythm styles and an arp that play other instruments.</span></li>
<li><a href="/help/vane/">VANE · Arp</a><span>Up to four arp lanes that never restart, a Drone lane and the Catcher.</span></li>
<li><a href="/help/lupa/">LUPA · Looper</a><span>Play in laps; every lap becomes a pass you can edit. Sections, songs, MIDI export.</span></li>
<li><a href="/help/olga/">OLGA · LFO</a><span>Four Global LFOs that every instrument can use.</span></li>
<li><a href="/help/layers/">LAYLA · Layers</a><span>One keyboard plays up to four instruments at once.</span></li>
<li><a href="/help/aria/">ARIA · Situation</a><span>A live seismometer and your phone's motion as signals.</span></li>
<li><a href="/help/effects/">Effects</a><span>Every Hack and Mix insert, and what each control does.</span></li>
<li><a href="/help/glossary/">Glossary</a><span>The words TRIKI uses, in one place.</span></li>
<li><a href="/help/troubleshooting/">Troubleshooting</a><span>No sound, latency, saves and browsers.</span></li>
</ul>

<h2 id="help-in-the-studio">Help inside the Studio</h2>
<p>The Studio has its own short help. Press the <span class="ui">?</span> at the right of the header (or the <kbd>?</kbd> key). While it is on, point at any control to read what it does. Press <kbd>?</kbd> again, <kbd>Esc</kbd> or <span class="ui">Done</span> to turn it off. On a touch screen, a tap shows the words instead of pressing the control.</p>
<p>These pages say the same things at more length, with the ranges, the defaults and how the parts work together.</p>
`,
};
