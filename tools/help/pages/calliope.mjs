export default {
  slug: "calliope",
  nav: "CALLIOPE · Generator",
  title: 'CALLIOPE <span class="kind">/ Generator</span>',
  description:
    "CALLIOPE, TRIKI's chords: a chain of chords drawn as flowing voices, a map to draw a progression on, sixteen pads, every chord there is, how they're played and which instruments play them.",
  lede: "CALLIOPE makes no sound of its own. You put chords in a row, and it plays them into the Studio's instruments, in time.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Finding chords that go together, without having to know why. It asks three things, from the top of the page down: <a href="#chain">which chords</a>, <a href="#played">how they're played</a>, and <a href="#who">who plays</a>. <a href="/help/astrid/">ASTRID</a> plays the chords; <a href="/help/olive/">OLIVE</a> and <a href="/help/nyx/">NYX</a> take their roots.</p>
<p>A quick start: press <span class="ui">Play</span>, then click one of the brighter chords on the <span class="ui">Map</span>. It joins the chain and plays from the next bar. Click another. Undo takes back anything.</p>
<p>With <a href="/help/lupa/#chords">LUPA</a> in the Studio, the chords you make are your song's: see <a href="#song">Chords for a song</a>.</p>
<dl class="controls">
<dt>Play</dt><dd>With LUPA: starts the song, chords and all, as LUPA's Start does. Without it: plays the chords, from the one selected. When something else is already playing it says <span class="ui">Play along</span>.</dd>
<dt>Key</dt><dd>The key the choices are made in. Choosing another leaves your chords where they are; <span class="ui">Move them too</span> beside the message moves them.</dd>
<dt>Undo</dt><dd>Takes back the last change, then the one before it. <kbd>⌘Z</kbd> or <kbd>Ctrl+Z</kbd>.</dd>
<dt>Save · Load</dt><dd>Download the chords, pads and settings as a file, or load one. What plays changes on the next beat.</dd>
<dt>Panic</dt><dd>Stops every note CALLIOPE is playing. It plays on from the next step.</dd>
</dl>

<h2 id="song">Chords for a song</h2>
<p>With LUPA in the Studio, every section of the song has its own chords. Its sections are at the top of the page: click one to work on it, here and in LUPA. LUPA plays the chords with the song, and one Undo covers both.</p>
<p>A section with no chords yet opens on the <a href="#choose">map</a>: click a chord to start on it, or drag from chord to chord to draw your own. Or start with one of these:</p>
<dl class="controls">
<dt>Fit what's playing</dt><dd>Chords that go with the bass line you recorded, or with the section's other notes, in the song's key. When it can't tell, it says so.</dd>
<dt>A known progression</dt><dd>One people know, in your key.</dd>
<dt>One chord</dt><dd>Starts at home, or on the chord you just played on a MIDI keyboard. Then find the next one.</dd>
</dl>
<p>Your pads are there too, to play: LUPA records them when Record is on. More chords than the section has bars make it longer; fewer go round. The Key is the song's. How they're played belongs to the section, and Who plays to the whole song.</p>
<p>OLIVE plays the roots only while it is playing: set <span class="ui">Instruments</span> to <span class="ui">Play along</span> in LUPA, or press Play in OLIVE. What you have recorded never changes.</p>
<p>A second CALLIOPE has chords of its own. LUPA records what it plays, as a pass.</p>

<h2 id="chain">The chords</h2>
<p>Each chord is a block, as wide as it is long. Under them every note of every chord is a string, so you see which voices stay and which move, and by how much. The strings are gray until they sound. A line across shows what plays now.</p>
<p>You can play them. Drag up or down through a chord to strum it, string by string; drag sideways to play through the section. On a touch screen, drag sideways. With Record on, LUPA records it as a pass.</p>
<dl class="controls">
<dt>Click a chord</dt><dd>Selects it. Stopped, you hear it. Playing, CALLIOPE goes to it on the next bar.</dd>
<dt>⋯</dt><dd><span class="ui">Lasts</span>: half a bar, or 1 to 8 bars. <span class="ui">Lowest note</span>: Automatic picks what moves least from the chord before; or choose which of its notes is at the bottom. Play it again after, Move earlier or later, Put it on a pad, Remove.</dd>
<dt>Move</dt><dd>Drag a chord along the row, or <kbd>Alt</kbd> with <kbd>←</kbd> <kbd>→</kbd>.</dd>
<dt>Goes round · Waits for me</dt><dd>For chords that aren't a song's. Goes round plays the chain over and over. Waits for me stays on a chord until you click another.</dd>
<dt>Known progressions</dt><dd>Puts a progression people know in place of your chords, in your key. The dots say how adventurous it is.</dd>
</dl>

<h2 id="choose">Choosing a chord</h2>
<p>With the Studio stopped, rest the pointer on any chord here to hear it. Nothing records that.</p>
<dl class="controls">
<dt>Map</dt><dd>Every chord by how far it is from home. Home is in the middle, then the key's own chords, then ones that borrow a note or more. The eight that follow the selected chord best stand out, with a line to each. Click one, or drag from chord to chord, pausing on each, and let go: the path is your progression. Your section's chords are drawn on the map in order. <span class="ui">How rich</span> goes from three notes to six.</dd>
<dt>My pads</dt><dd>Sixteen places for chords you like. Each has its chord's own figure: a ring for each note, with waves from how the notes are tuned to each other, so plain chords look plain and rich ones rich. It lights up and turns while it sounds. The star on any chord puts it on a pad, and an empty pad takes the selected chord. × empties one; drag to reorder. A pad sounds the moment you press it. With Just play, LUPA records it when Record is on.</dd>
<dt>Any chord</dt><dd>Every chord there is, on any root. The ones that belong to your key stand out.</dd>
<dt>Add after · Swap · Just play</dt><dd>What a click does: put the chord after the selected one, put it in its place, or only sound it. With Just play a pad plays while you hold it, over whatever is playing.</dd>
</dl>
<p>Keys: <kbd>1</kbd> to <kbd>8</kbd> choose, <kbd>←</kbd> <kbd>→</kbd> select, <kbd>Delete</kbd> removes. On a MIDI keyboard, the chord you hold sounds and becomes the first choice; its pads are your sixteen.</p>

<h2 id="played">How they're played</h2>
<p>Each button shows one bar of it.</p>
<dl class="controls">
<dt>Held</dt><dd>The notes ring until the chord changes.</dd>
<dt>Drift · Pulse · Push · Strum · Broken · Offbeat · Arp</dt><dd>Slowly changing shapes; repeated with accents; pushed ahead of the bar; like a guitar; one note at a time around the chord; between the beats; climbing.</dd>
<dt>More</dt><dd>Block, four walks through the inversions, Oom-pah, Charleston, Skank, Montuno, One note (the root), Random notes, and Silent.</dd>
<dt>Speed · Note length · Spread</dt><dd>How often it plays, how long each note lasts as a share of its step, and how wide the chord is laid out. Grey when the way you chose has no use for it.</dd>
<dt>Climb · Order</dt><dd>With Arp: how many octaves, and the order of the notes (the same orders as <a href="/help/astrid/#arp">ASTRID's arp</a>). Euclidean adds Hits, Steps and Turn.</dd>
<dt>More options</dt><dd><span class="ui">Extra notes</span>: how often a 9th, 11th or 13th that suits the chord joins it. <span class="ui">Strum</span>: spread the notes in time, down on the beat and up off it. <span class="ui">Octave</span>. <span class="ui">Beat</span>: straight, dotted or triplets. <span class="ui">Voices flow</span> moves each chord as little as it can; <span class="ui">Chords jump</span> plays every one from its root.</dd>
</dl>

<h2 id="who">Who plays</h2>
<p>Every instrument in the Studio that can play from CALLIOPE, with what it takes. A pink light shows when it sounds.</p>
<dl class="controls">
<dt>ASTRID</dt><dd>The chord, its root, its top note, or Off.</dd>
<dt>OLIVE</dt><dd>The root, in its own rhythm: each of its steps plays the root of the chord at that moment.</dd>
<dt>NYX</dt><dd>The root, on the pads you set to follow.</dd>
<dt>Octave</dt><dd>Up to three octaves up or down, for that instrument.</dd>
</dl>
<p>Until you choose yourself, CALLIOPE turns on the best instrument it finds: the first ASTRID, or without one the first OLIVE or NYX. With no ASTRID in the Studio it offers <span class="ui">Add ASTRID</span>. PETRA and LUCY take no notes.</p>
<h3 id="inputs">Moved by ARIA</h3>
<p>Signals from <a href="/help/aria/">ARIA</a> can steer CALLIOPE's own chords; it isn't shown while you work on a song's. Each can move one thing; Ignore leaves it out.</p>
<dl class="controls">
<dt>Ground Energy · Phone Tilt X · Tilt Y · Heading</dt><dd>Raise or lower Speed, Note length, Extra notes, Octave or Strum around where you set them.</dd>
<dt>Phone Shake</dt><dd>Starts a new phrase on the next bar, goes to the next chord, or plays the next pad.</dd>
</dl>

<h2 id="studio">In the Studio and on its own page</h2>
<ul>
<li>CALLIOPE lives in the Studio: it needs instruments to play. Its tab has a pink dot, and each instrument it plays shows a pink dot on its Mix tab. You can add several copies.</li>
<li>ASTRID shows <span class="ui">Played by CALLIOPE</span> with a way to take its notes back; OLIVE and NYX show a line to take the pitch back.</li>
<li>On its own page (<a href="/calliope/">/calliope/</a>) you can set it up and save or load its file, but nothing sounds.</li>
<li>Songs and files from before December 2026 open and sound the same: a progression is now its chords in a row, and a pad you were holding is that one chord.</li>
</ul>

<h2 id="tips">Tips</h2>
<ul>
<li>Set it to Waits for me and Swap, and play the pads like an instrument while PETRA and OLIVE run: each lands on the beat.</li>
<li>If a change feels too big, look for the choice whose lines stay flattest.</li>
<li>Try Held with Spread on Wide for a pad sound, or Strum with a few Extra notes for a rhythm guitar.</li>
</ul>
`,
};
