function chordFunction(numeral){

if(["I","iii","vi"].includes(numeral))
return "Home";

if(["ii","IV"].includes(numeral))
return "Movement";

return "Tension";

}
function resolutionAdvice(numeral){

if(numeral==="ii")
return "Usually moves to V";

if(numeral==="V")
return "Strong pull back to I";

if(numeral==="vi")
return "Relative minor centre";

if(numeral==="vii°")
return "Strongest pull to I";

return "Stable harmonic function";

}

function showChord(chord,numeral){

const explorer=
document.getElementById("chordExplorer");

const data=
CHORD_SHAPES[chord];

if(!data){

explorer.innerHTML=
`
<h3>${chord}</h3>

<p>
No fretboard shape available yet.
</p>
`;

return;

}

explorer.innerHTML=
`

<h2>${chord}</h2>

${renderFretboard(data.frets)}

<h3>Chord Notes</h3>

${data.notes.map(note=>
`
<span class="noteChip">
${note}
</span>
`
).join('')}

<p>

<strong>Roman Numeral:</strong>
${numeral}

</p>

<p>

<strong>Function:</strong>
${chordFunction(numeral)}

</p>

<p>

<strong>Resolution:</strong>
${resolutionAdvice(numeral)}

</p>

`;

}
