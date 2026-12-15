export default {
  slug: "olga",
  nav: "OLGA · LFO",
  title: 'OLGA <span class="kind">/ LFO</span>',
  description:
    "OLGA, the TRIKI Studio's four Global LFOs: waveform, rate in Hz or synced to the bar, grid, amount and offset, and which instruments use them.",
  lede: "OLGA holds the Studio's four Global LFOs. Set them once; every instrument in the Studio can pick them in its Modulation rows, always in phase.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Slow, shared movement. When ASTRID's filter, NYX's start point and a VANE lane all follow Global LFO 2, they move together. OLGA makes no sound. Add it from the Mix's Add list (LFO); there is one per Studio. Its own page (<a href="/lfo/">/lfo/</a>) shows the LFOs, but they live in the Studio.</p>

<h2 id="lfo">Each LFO</h2>
<dl class="controls">
<dt>Waveform</dt><dd>Sine, Triangle, Saw up, Saw down, Square, Random S&amp;H (a new random value each cycle, held) or Random smooth (random, gliding).</dd>
<dt>Rate · Hz or Sync</dt><dd><span class="ui">Hz</span> runs free of the tempo. <span class="ui">Sync</span> sets one cycle per 1/16 up to 16 bars, locked to the bar on Play.<span class="range">Hz: 0.01 to 20 Hz · Sync: 1/16 to 16 bars</span></dd>
<dt>Grid · sample and hold</dt><dd>Samples the output and holds it on a grid from 1 bar to 1/16 triplets, as ASTRID's LFO grid does. Off is continuous. Grids step while stopped too.</dd>
<dt>Now · Range</dt><dd>The value now, and the range it swings through.</dd>
<dt>Amount</dt><dd>How far it swings, for every instrument.<span class="range">default 100%</span></dd>
<dt>Offset</dt><dd>Where it swings around.<span class="range">default 0%</span></dd>
<dt>Used by</dt><dd>Every Modulation row that picks this LFO, so nothing moves without you knowing why.</dd>
</dl>
<p>The four start as: LFO 1 Sine at 0.25 Hz, LFO 2 Triangle over 4 bars, LFO 3 Random S&amp;H at 1.20 Hz, LFO 4 Random smooth over 16 bars.</p>

<h2 id="using">Using a Global LFO</h2>
<p>In an instrument's Modulation row, choose <span class="ui">Global LFO 1</span> to <span class="ui">4</span> as the Source. Rows list them with their settings, for example <span class="ui">Global LFO 2 · Triangle 4 bars</span>. They are offered in <a href="/help/astrid/#modulation">ASTRID</a>, <a href="/help/olive/#modulation">OLIVE</a>, <a href="/help/nyx/#modulation">NYX</a> and <a href="/help/vane/#modulation">VANE</a>.</p>
<p>The LFOs are saved with the Studio. <kbd>Ctrl+Shift+5</kbd> shows OLGA.</p>
`,
};
