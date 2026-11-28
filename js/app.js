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
