export default {
  slug: "calliope",
  nav: "CALLIOPE · Generator",
  title: 'CALLIOPE <span class="kind">/ Generator</span>',
  description:
    "CALLIOPE, TRIKI's chords: a chain of chords drawn as flowing voices, what could come next, sixteen pads, every chord there is, how they're played and which instruments play them.",
  lede: "CALLIOPE makes no sound of its own. You put chords in a row, and it plays them into the Studio's instruments, in time.",
  body: `
<h2 id="overview">What it is for</h2>
<p>Finding chords that go together, without having to know why. It asks three things, from the top of the page down: <a href="#chain">which chords</a>, <a href="#played">how they're played</a>, and <a href="#who">who plays</a>. <a href="/help/astrid/">ASTRID</a> plays the chords; <a href="/help/olive/">OLIVE</a> and <a href="/help/nyx/">NYX</a> take their roots.</p>
<p>A quick start: press <span class="ui">Play</span>, then click one of the eight chords under <span class="ui">Could come next</span>. It joins the chain and plays from the next bar. Click another. Undo takes back anything.</p>
<dl class="controls">
<dt>Play</dt><dd>Plays the chords, from the one selected. While <a href="/help/lupa/">LUPA</a> loops, it keeps what CALLIOPE plays; Stop leaves the loop playing it. When something else is already playing it says <span class="ui">Play along</span>.</dd>
<dt>Key</dt><dd>The key the choices are made in. Choosing another leaves your chords where they are; <span class="ui">Move them too</span> beside the message moves them.</dd>
<dt>Undo</dt><dd>Takes back the last change, then the one before it. <kbd>⌘Z</kbd> or <kbd>Ctrl+Z</kbd>.</dd>
<dt>Save · Load</dt><dd>Download the chords, pads and settings as a file, or load one. What plays changes on the next beat.</dd>
<dt>Panic</dt><dd>Stops every note CALLIOPE is playing. It plays on from the next step.</dd>
</dl>

<h2 id="chain">The chords</h2>
<p>Each chord is a block, as wide as it is long. Under them every note of every chord is a line, so you see which voices stay and which move, and by how much. A line across shows what plays now.</p>
<dl class="controls">
<dt>Click a chord</dt><dd>Selects it. Stopped, you hear it. Playing, CALLIOPE goes to it on the next bar.</dd>
<dt>⋯</dt><dd><span class="ui">Lasts</span>: half a bar, or 1 to 8 bars. <span class="ui">Lowest note</span>: Automatic picks what moves least from the chord before; or choose which of its notes is at the bottom. Play it again after, Move earlier or later, Put it on a pad, Remove.</dd>
<dt>Move</dt><dd>Drag a chord along the row, or <kbd>Alt</kbd> with <kbd>←</kbd> <kbd>→</kbd>.</dd>
<dt>Goes round · Waits for me</dt><dd>Goes round plays the chain over and over. Waits for me stays on a chord until you click another.</dd>
<dt>Known progressions</dt><dd>Puts a progression people know in place of your chords, in your key. The dots say how adventurous it is.</dd>
</dl>

<h2 id="choose">Choosing a chord</h2>
<p>With the Studio stopped, rest the pointer on any chord here to hear it. Nothing records that.</p>
<dl class="controls">
<dt>Could come next</dt><dd>Eight chords that could follow the selected one. Each is drawn: the lines show how its notes come from the chord before. Under it: Home, In key, or how many of its notes are outside the key. <span class="ui">How far to go</span> moves from close to home to surprising; <span class="ui">How rich</span> goes from three notes to six.</dd>
<dt>My pads</dt><dd>Sixteen places for chords you like. The star on any chord puts it on a pad, and an empty pad takes the selected chord. × empties one; drag to reorder. A pad sounds the moment you press it. While LUPA loops and CALLIOPE isn't playing, a pad only plays, and LUPA records it.</dd>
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
<p>Signals from <a href="/help/aria/">ARIA</a> can steer CALLIOPE. Each can move one thing; Ignore leaves it out.</p>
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
