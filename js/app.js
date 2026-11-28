let currentKey="C";

function renderKeys(){

document.getElementById("keys").innerHTML=
KEYS.map(key=>`

<button
class="${key===currentKey?'active':''}"
onclick="changeKey('${key}')">

${key}

</button>

`).join('');

}

function changeKey(key){

currentKey=key;

render();

}

function render(){

renderKeys();

const scale=SCALES[currentKey];

document.getElementById("scaleRow").innerHTML=

scale.map(note=>
`<div class="note">${note}</div>`
).join('');

document.getElementById("chordGrid").innerHTML=

scale.map((n,i)=>{

const name=n+QUALITIES[i];

let cls='major';

if(QUALITIES[i]==='m')
cls='minor';

if(QUALITIES[i]==='dim')
cls='dim';

return `

<div
class="chordCard ${cls}"
onclick="showChord('${name}','${NUMERALS[i]}')">

${NUMERALS[i]}
<br>
${name}

</div>

`;

}).join('');

}

render();
function renderRelativeMinor(scale){

document.getElementById("relativeMinor").innerHTML=

`
<h3>${scale[5]}m</h3>

<p>

The relative minor of
<strong>${currentKey}</strong>

is

<strong>${scale[5]}m</strong>

</p>

<p>

Both scales use exactly the same notes.

</p>

`;

}
function renderNashville(scale){

document.getElementById("nashville").innerHTML=

`

<div class="noteChip">
1 = ${scale[0]}
</div>

<div class="noteChip">
4 = ${scale[3]}
</div>

<div class="noteChip">
5 = ${scale[4]}
</div>

<div class="noteChip">
6m = ${scale[5]}m
</div>

<p>

Songs often stay the same numerically
even when the key changes.

</p>

`;

}
function renderHarmonyMap(){

document.getElementById("harmonyMap").innerHTML=

`

<div class="chordCard home">

🟩 HOME

<br>

I • iii • vi

</div>

<div class="chordCard move">

🟦 MOVEMENT

<br>

ii • IV

</div>

<div class="chordCard tension">

🟥 TENSION

<br>

V • vii°

</div>

`;

document.getElementById("functionInfo").innerHTML=

`

<p>

Most songs move:

</p>

<p>

HOME → MOVEMENT → TENSION → HOME

</p>

`;

}
function renderCircle(){

document.getElementById("circle").innerHTML=

CIRCLE_OF_FIFTHS.map(key=>`

<span class="noteChip">

${key}

</span>

`).join('');

}
function showProgression(index){

const prog=
PROGRESSIONS[index];

const scale=
SCALES[currentKey];

document.getElementById("progressionDisplay").innerHTML=

prog.numerals.map(i=>`

<div class="chordCard">

${NUMERALS[i]}

<br>

${scale[i]}${QUALITIES[i]}

</div>

`).join('');

document.getElementById("progressionInfo").innerHTML=

`

<h3>

${prog.name}

</h3>

<p>

${prog.description}

</p>

`;

}
function render(){

renderKeys();

const scale=SCALES[currentKey];

document.getElementById("scaleRow").innerHTML=

scale.map(note=>
`
<div class="note">
${note}
</div>
`
).join('');

document.getElementById("chordGrid").innerHTML=

scale.map((n,i)=>{

const name=n+QUALITIES[i];

let cls='major';

if(QUALITIES[i]==='m')
cls='minor';

if(QUALITIES[i]==='dim')
cls='dim';

return `

<div

class="chordCard ${cls}"

onclick="showChord(
'${name}',
'${NUMERALS[i]}'
)">

${NUMERALS[i]}

<br>

${name}

</div>

`;

}).join('');

renderHarmonyMap();

renderRelativeMinor(scale);

renderNashville(scale);

renderCircle();

renderProgressionButtons();

showProgression(1);

}
