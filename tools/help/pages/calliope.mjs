export default {
  slug: "calliope",
  nav: "CALLIOPE · Generator",
  title: 'CALLIOPE <span class="kind">/ Generator</span>',
  description:
    "CALLIOPE, TRIKI's note generator: modes, the chord library, sixteen chord pads, progressions, rhythm styles and the arp, targets and ARIA inputs.",
  lede: "CALLIOPE makes no sound of its own. It plays chords, progressions, rhythms and arps into the Studio's instruments, on the Studio clock.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Harmony and patterns without playing them by hand. Pick a chord or a progression, choose how it is played, and send it to <a href="/help/astrid/">ASTRID</a> as chords, to <a href="/help/olive/">OLIVE</a> or <a href="/help/nyx/">NYX</a> as roots. Click chord pads to change the harmony live.</p>
<p>The page has <a href="#mode">Mode</a> (01), <a href="#chord">Chord</a> (01a), <a href="#pads">Chord pads</a> (02), <a href="#rhythm">Rhythm</a> (03) and <a href="#targets">Targets</a> (04).</p>
<dl class="controls">
<dt>Play</dt><dd>Plays CALLIOPE: its targets play what you set here. While LUPA records, it keeps what CALLIOPE plays; Stop leaves the loop playing it.</dd>
<dt>Save · Load</dt><dd>Download CALLIOPE's settings, pads and targets as a file, or load one. What plays changes on the next beat.</dd>
<dt>Panic</dt><dd>Stops every note CALLIOPE is playing. It plays on from the next step.</dd>
</dl>

<h2 id="mode">Mode</h2>
<dl class="controls">
<dt>Mode</dt><dd><span class="ui">Off</span> rests. <span class="ui">Single</span> plays the Note. <span class="ui">Chord</span> plays the chord, pads and progression. <span class="ui">Random</span> picks notes from the Octave up (Range sets how many octaves).</dd>
<dt>Note</dt><dd>The root note, and the key of a progression.</dd>
<dt>Octave</dt><dd>The octave the notes start from (C3 is the octave below middle C).<span class="range">1 to 6</span></dd>
</dl>

<h2 id="chord">Chord</h2>
<p>Choose chords here. What you pick goes to one of three places, and the line under the title says which:</p>
<ul>
<li><strong>Changing pad 5:</strong> the pad you clicked last, outlined. Note, Category, the list, Shape and Pad octave change it, and you hear each choice. <span class="ui">Done</span> or <kbd>Esc</kbd> leaves the pad as it is.</li>
<li><strong>Changing the middle of the rings:</strong> on the <a href="#rings">Rings</a> tab. The rings form around what you pick.</li>
<li><strong>Click a pad to change it:</strong> no pad is chosen, so a chord you pick only plays. It plays when no pad holds and no progression runs.</li>
</ul>
<p><span class="ui">Undo</span> puts back the chord that was there before. The column shows its name, family and notes, for example <span class="ui">Am7 · Minor 7 · Seventh · A3 C4 E4 G4</span>.</p>
<dl class="controls">
<dt>Library</dt><dd>Opens the chord library: <strong>Category</strong> (Favorites, Essential, Seventh, Extended, Altered, Experimental), <strong>Search</strong> by name or symbol across every category, and a ★ on each chord to make it a favorite.</dd>
<dt>Shape</dt><dd>Which note of the chord is lowest: <span class="ui">Root</span>, <span class="ui">1st</span>, <span class="ui">2nd</span> and so on, as plain numbers for big chords. It plays that way every time, and the notes are listed above. <span class="ui">Auto</span> takes the shape closest to the chord before, so it can sound different from one click to the next. <span class="ui">Random</span> takes another shape each time you press the pad, and stays around the same octave. Big chords keep their lowest note and move only one or two of the others. The shape holds until you press the pad again.</dd>
<dt>Pad octave</dt><dd>The chosen pad an octave lower or higher.</dd>
</dl>

<h2 id="pads">Chord pads</h2>
<p>Two tabs: <span class="ui">Pads</span> and <a href="#rings">Rings</a>. Pads are sixteen chords of yours. Click a pad: its chord plays when <a href="#starts">Play starts</a> says, and holds. To change a pad, click it and pick from <a href="#chord">Chord</a>; an empty one works the same way. A held pad pauses the Progression; click a Progression step to go back to it.</p>
<dl class="controls">
<dt>Root</dt><dd><span class="ui">Pad root</span>: each pad plays its own root. <span class="ui">Follow root</span>: pads keep only the chord type and play on the Note.</dd>
<dt>⋯</dt><dd>A pad's menu: its chord, root and shape, or empty it.</dd>
<dt>On each pad</dt><dd>Its chord, then its shape and lowest note: <span class="ui">1st · A3</span>. <span class="ui">Auto</span> and <span class="ui">Random</span> have no fixed notes. New pads start on Root; pads from before stay on Auto until you choose a shape.</dd>
<dt>Favorites</dt><dd>Star a chord in the list and it goes on the first empty pad, or over a starter chord when none is empty, so sixteen fit. Pads you chose stay. Your stars are kept in this browser with the root they had: a new Generator, or one after a Reset, starts with them on its pads.</dd>
<dt>Reorder</dt><dd>Drag a pad, or <kbd>Alt</kbd> with the arrow keys.</dd>
</dl>
<h3 id="starts">Play starts</h3>
<p>When a pad or a chord of the rings comes in while music plays. A waiting chord has a dashed edge.</p>
<ul>
<li><strong>At once:</strong> as you press it.</li>
<li><strong>Next beat:</strong> on the next beat. Where it starts out.</li>
<li><strong>Next bar:</strong> on the next bar line.</li>
</ul>
<p>With everything stopped, a press always plays at once. While LUPA records, the chord goes into the loop where you hear it.</p>
<h3 id="rings">Rings</h3>
<p>The <span class="ui">Rings</span> tab, where the pads are, shows the chords near the one in the middle. Click one to hear it. The direction says how it moves from the middle:</p>
<dl class="controls">
<dt>Up: melodic</dt><dd>By a step, like a tune climbing or falling.</dd>
<dt>Down: harmonic</dt><dd>By a fifth, the strongest pull there is.</dd>
<dt>Left: close</dt><dd>By a third, sharing most of its notes.</dd>
<dt>Right: color</dt><dd>The same root with another chord on it, brighter or darker.</dd>
<dt>Outward</dt><dd>Further from the key. The first ring is nearly always in the key, the next usually has one note outside it, and the outer ring has the surprises.</dd>
<dt>Key</dt><dd>The key the rings are drawn in. <span class="ui">Song</span> follows LUPA's key.</dd>
<dt>Middle</dt><dd><span class="ui">Stays</span>: double-click a chord to put it in the middle (<kbd>M</kbd> on the keyboard). <span class="ui">Moves</span>: every chord you play goes there and the rings form around it.</dd>
<dt>Voicing</dt><dd><span class="ui">Smooth</span>: each chord moves as little as it can from the one before, so the same chord can sound different each time you play it. <span class="ui">Fixed</span>: always from its root up. It is the same setting as Voice leading on the Pads tab.</dd>
<dt>Notes</dt><dd><span class="ui">Together</span>: all of a chord's notes at once. <span class="ui">One by one</span>: an arp, in the <span class="ui">Order</span> you choose (Up, Down, Random and more) at the <span class="ui">Speed</span> you choose. These are Rhythm's Arp, Note order and Grid.</dd>
<dt>Enlarge</dt><dd>The arrows beside the tabs, on a wide screen: the rings across the whole Generator, with each chord's notes and a keyboard. <kbd>Esc</kbd> brings the rest back.</dd>
</dl>
<h3 id="played">Played</h3>
<p>The chords you play on the rings collect in a row, each with the notes you heard. It keeps the last sixteen: after that, each new chord goes on the end and the oldest drops off the front. To keep a progression, send it to LUPA or put it on pads. Play these and Send to LUPA use those same notes. Drag a chord's right edge to make it last 1, 2 or 4 bars. Click one to hear it; × takes it out.</p>
<dl class="controls">
<dt>Play these</dt><dd>Plays the row round and round, with your Rhythm, into the Targets that are on.</dd>
<dt>Send to LUPA</dt><dd>Adds the row to <a href="/help/lupa/">LUPA</a>'s song as a pass, as each Synth in Targets plays it. An empty song becomes as long as the chords; a loop that doesn't fit them gets longer. OLIVE and NYX aren't part of the pass.</dd>
<dt>Put on pads</dt><dd>Puts the chords on your empty pads, shaped as you heard them when a pad can play that, otherwise on Root.</dd>
<dt>Clear</dt><dd>Empties the row, and the next chord starts fresh. Undo clear brings it back.</dd>
</dl>
<h3 id="progression">Progression</h3>
<dl class="controls">
<dt>Progression</dt><dd>A chord progression in the Note's key, from simple (I–V–vi–IV) to advanced (Giant Steps cycle). Dots show how adventurous each is (●○○ to ●●●). ◀ ▶ step through them. Click a chord in the strip to play from it on the next bar line. Off plays the single Chord.</dd>
<dt>Bars</dt><dd>How long each chord lasts. As written keeps the progression's own lengths.</dd>
<dt>Voice leading</dt><dd>For progressions, the rings and pads on Auto. <span class="ui">Smooth</span> moves each chord to the nearest voicing, so changes move a step instead of jumping. <span class="ui">Fixed</span> keeps each chord in its own shape.</dd>
</dl>

<h2 id="rhythm">Rhythm</h2>
<dl class="controls">
<dt>Style</dt><dd>How the chord is played across the bar: Block, Inversion walk (up, down, up-down, random), Oom-pah, Alberti, Pulse + accents, Charleston, Skank, House stab, Montuno, Push, Strum, Voicing drift. The roll below shows one bar of it on the current chord.</dd>
<dt>Grid</dt><dd>How often a step plays: from 1/1 to 1/32, with dotted and triplet values.</dd>
<dt>Arp</dt><dd>Plays the chord one note at a time instead of the Style. With the Studio stopped, turning it on or changing a setting plays one bar at once, so you hear it; Play runs it in time. <strong>latch</strong> on: a pad press holds the pad; off, a pad plays while you press it. <strong>Note order</strong> (the same orders as <a href="/help/astrid/#arp">ASTRID's arp</a>; Euclidean adds Hits, Steps and Rotate), <strong>Octaves</strong> (1 to 4), <strong>Spread</strong> (Compact, Wide, Wider, Maximum) and <strong>Rate</strong> (the Grid and the tempo).</dd>
<dt>Strum</dt><dd>Spreads the chord's notes in time like a guitar: down on the beat, up off it. Off plays them together.</dd>
<dt>Tension</dt><dd>How often a colour tone (a 9th, 11th or 13th that suits the chord) joins it.</dd>
<dt>Gate</dt><dd>How long each note lasts, as a share of its step.<span class="range">default 75%</span></dd>
</dl>
<p>With no Synth in the Studio, the Arp says <span class="ui">Add a Synth to hear the arp</span> with an Add Synth button.</p>

<h2 id="targets">Targets</h2>
<p><span class="ui">Now playing</span> shows the chord now and what comes next. Under it, every instrument in the Studio has a row:</p>
<dl class="controls">
<dt>On</dt><dd>Plays this instrument from CALLIOPE. Off, it plays its own part again.</dd>
<dt>Role</dt><dd><span class="ui">Chord</span>: every note. <span class="ui">Root</span>: the chord's root only. <span class="ui">Top</span>: the top note only. OLIVE and NYX take the root only and keep their own rhythm: each OLIVE step plays the root of the chord at that beat; NYX's following pads are tuned to it.</dd>
<dt>Octave</dt><dd>Moves what this instrument gets up or down by whole octaves.<span class="range">−3 to +3</span></dd>
</dl>
<p>Until you switch a target on or off yourself, CALLIOPE turns on the best instrument it finds: the first Synth, as Chord; with no Synth, the first Bass or Sampler, as Root. PETRA and LUCY take no notes and aren't listed.</p>
<h3 id="inputs">Inputs</h3>
<p>Signals from <a href="/help/aria/">ARIA</a> that steer CALLIOPE. Each can set one thing; Ignore leaves it out. They need ARIA in the Studio.</p>
<dl class="controls">
<dt>Ground Energy</dt><dd>How much the ground moves. Its normal keeps the Rhythm as set.</dd>
<dt>Phone Tilt X · Tilt Y · Heading</dt><dd>Tip the phone left or right, forward or back, or turn it, to raise or lower Density, Gate, Tension, Octave or Strum. Centre (or south, for Heading) keeps the Rhythm as set.</dd>
<dt>Phone Shake</dt><dd>Each shake starts a new phrase, moves to the next chord, or plays the next pad, on the next bar.</dd>
</dl>

<h2 id="studio">In the Studio and on its own page</h2>
<ul>
<li>CALLIOPE lives in the Studio: it needs instruments to play. Its tab has a pink dot, and each instrument it plays shows a pink dot on its Mix tab. You can add several copies.</li>
<li>ASTRID shows <span class="ui">Played by CALLIOPE</span> with a way to take its notes back; OLIVE and NYX show a line to take the pitch back.</li>
<li>On its own page (<a href="/calliope/">/calliope/</a>) you can set it up and save or load its file. What it plays are the Studio's instruments.</li>
</ul>

<h2 id="tips">Tips</h2>
<ul>
<li>Fill the pads with the chords of a song, then play the song by clicking pads while PETRA and OLIVE run.</li>
<li>Send the same progression to ASTRID as Chord and to OLIVE as Root, an octave down.</li>
<li>Style Strum plus a little Tension sounds like a rhythm guitar on a plucked ASTRID patch.</li>
</ul>
`,
};
