export default {
  slug: "layers",
  nav: "LAYLA · Layers",
  title: 'LAYLA <span class="kind">/ Layers</span>',
  description:
    "LAYLA, the TRIKI Studio's Layers module: one keyboard plays up to four instruments at once, each layer with its own instrument, octave, semitones, keys and level; presets.",
  lede: "LAYLA lets one keyboard play up to four of the Studio's instruments at once: two synths and a sampler, or four synths, each with its own octave, keys and level.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Big stacked sounds and keyboard splits. A single note or chord can pull sound from several instruments. Add LAYLA from the Mix's Add list (Layers). It makes no sound itself; it plays the instruments in the Studio. Its own page (<a href="/layers/">/layers/</a>) says to open it in the Studio.</p>

<h2 id="keys">Your keys</h2>
<p>While LAYLA's tab (Layers) shows, your computer keys (<kbd>A</kbd> to <kbd>'</kbd>, with <kbd>Z</kbd> and <kbd>X</kbd> for the octave) and your MIDI keys play every layer. You can also click or drag across the on-screen keys. Each instrument sounds its share as its own keys would: it lights up, sounds, and is recorded there by <a href="/help/lupa/">LUPA</a>.</p>

<h2 id="layer">A layer</h2>
<dl class="controls">
<dt>Plays</dt><dd>The instrument this layer plays. <span class="ui">Add a layer</span> adds one, up to four. Add Synth or Add Sampler adds a new instrument to the Studio for it.</dd>
<dt>On · M · S</dt><dd>A key goes to every layer that is on, not muted (or is soloed).</dd>
<dt>Octave</dt><dd>Moves this layer by whole octaves.<span class="range">−3 to +3</span></dd>
<dt>Semitones</dt><dd>Moves this layer by semitones, for fifths and other intervals.<span class="range">−12 to +12</span></dd>
<dt>Keys</dt><dd>The lowest and highest key this layer plays. Drag a band's ends under the keyboard. Two layers with bands side by side make a split.<span class="range">A0 to C8</span></dd>
<dt>Level</dt><dd>Scales the velocity this layer sends.</dd>
</dl>
<p>Four layers on a chord is four times the voices; watch the Studio's <a href="/help/studio/#load-meter">Load</a> meter.</p>

<h2 id="presets">Presets</h2>
<p>A LAYLA preset is a stack: who plays (by kind of instrument), at what octave, semitones, keys and level. The Favs are ten pads (keys <kbd>1</kbd> to <kbd>0</kbd>) over a library with categories Pads, Keys, Leads, Bass, Splits and Textures, search, and All · Factory · Mine · Shared, as in <a href="/help/astrid/#library">ASTRID</a>.</p>
<ul>
<li><strong>With sounds</strong> (on by default) saves each instrument's sound in the preset too, read from the Studio.</li>
<li>Loading a stack places each layer on an instrument of the right kind, in tab order. If the Studio has none of that kind, the layer waits and says what it wants: add one to play every layer.</li>
</ul>
`,
};
