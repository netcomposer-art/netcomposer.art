export default {
  slug: "aria",
  nav: "ARIA · Situation",
  title: 'ARIA <span class="kind">/ Situation</span>',
  description:
    "ARIA, the TRIKI Studio's Situation module: a live seismometer as the Ground table and Energy, and your phone's motion as Tilt, Shake and Heading signals.",
  lede: "ARIA makes no sound. It listens to the world, a live seismometer and the phone in your hand, and turns it into signals the instruments answer.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Influence without intention. The ground's motion becomes a wavetable ASTRID can play and an Energy level that can move settings. Your phone's tilt, shake and heading can move settings too. ARIA works whether the Studio is playing or stopped. There is one per Studio. Add it from the Mix's Add list (Situation).</p>
<p>In the header: <span class="ui">Hold</span> freezes what ARIA sends (the Ground table, Energy and your phone's motion) until you release it. <span class="ui">Save</span> and <span class="ui">Load</span> download or open ARIA's settings (the station and Smoothing).</p>

<h2 id="station">Station</h2>
<dl class="controls">
<dt>Station</dt><dd>The seismometer ARIA listens to, live from EarthScope. Six are ready: Albuquerque, New Mexico (the default), Harvard, Massachusetts, between Mauna Loa and Mauna Kea (volcanic), Axial Seamount on the sea floor, the South Pole (the quietest site) and Taipei (a busy city). <span class="ui">Other station…</span> takes any station EarthScope streams, as NET STA LOC CHA (for example <code>IU ANMO 00 BHZ</code>).</dd>
<dt>Status</dt><dd><span class="ui">Live</span>: data is arriving. <span class="ui">Quiet</span>: connected, nothing for two minutes. <span class="ui">Offline</span>: reconnecting. Offline, or until live data arrives, ARIA plays ten minutes recorded at Albuquerque on 27 February 2010.</dd>
<dt>Waveform</dt><dd>The last ten minutes at this station. The line is where ARIA is playing; the shaded slice is the table.</dd>
</dl>
<p>The Studio header shows ARIA's station and how far behind live it is, for example <span class="ui">ARIA 1 · IU.ANMO · 24 s behind</span>.</p>

<h2 id="signals">Signals</h2>
<dl class="controls">
<dt>Ground table</dt><dd>One cycle of ground motion, mirrored so it loops, sent five times a second. ASTRID plays it as its Ground wavetable (see <a href="/help/astrid/#vco">ASTRID's VCO</a>).</dd>
<dt>Energy</dt><dd>How much the ground moves against this station's last 30 minutes; its normal reads 0.5. Instruments see it as <span class="ui">Ground Energy</span>, a modulation source in ASTRID, CALLIOPE, NYX and VANE.</dd>
<dt>Smoothing</dt><dd>How slowly Energy follows the ground, in seconds.<span class="range">default 5.0 s</span></dd>
</dl>

<h2 id="phone">My phone</h2>
<p>Your phone's motion as four signals. Motion stays on the phone and goes only to the Studio's instruments.</p>
<dl class="controls">
<dt>Motion from</dt><dd><span class="ui">This device</span>: the sensors of the device ARIA runs on (open the Studio on your phone). <span class="ui">A phone with this Studio</span>: pair a phone, and its motion drives the Studio on your computer.</dd>
<dt>Allow motion</dt><dd>The phone asks once.</dd>
<dt>Tilt X</dt><dd>Tip the phone left or right. Centre is 0; full tilt is −1 or +1. Instruments see it as Phone Tilt X.</dd>
<dt>Tilt Y</dt><dd>Tip the top of the phone away from you or toward you. Instruments see it as Phone Tilt Y.</dd>
<dt>Shake</dt><dd>Jumps on a shake, then falls away. Each shake is also an event, for example a new phrase in CALLIOPE.</dd>
<dt>Heading</dt><dd>Which way the phone points, 0 to 360°. It changes slowly.</dd>
<dt>Smooth</dt><dd>How gently the signals follow your hand. 0% is instant and jittery; 100% glides.</dd>
<dt>Hold still to centre</dt><dd>Hold the phone the way you'll play it and keep it still for two seconds. That angle becomes 0.</dd>
<dt>Invert Tilt X · Tilt Y</dt><dd>Flips the direction.</dd>
<dt>Turn motion off</dt><dd>Stops reading motion. Instruments hold their last value.</dd>
</dl>
<h3 id="pairing">Pairing a phone</h3>
<p>Choose <span class="ui">A phone with this Studio</span>. ARIA shows a code and a QR. On the phone, open the code's link (<a href="/remote/">netcomposer.art/remote</a>) and tap Allow motion. The phone's page has <span class="ui">Tap = Shake</span>, which sends a shake, and Hold. Both screens show the delay. <span class="ui">End pairing</span> on either side ends it; the instruments hold their last value. A pairing lasts for this tab only; a Scene never keeps it.</p>

<h2 id="studio">In the Studio</h2>
<ul>
<li>ARIA's sources appear in Modulation rows only when ARIA is in the Studio.</li>
<li>With no connection, ARIA plays its 2010 recording, so the Ground table still moves.</li>
<li>Data: Global Seismograph Network, Albuquerque Seismological Laboratory / USGS, in real time via EarthScope Consortium.</li>
</ul>
`,
};
