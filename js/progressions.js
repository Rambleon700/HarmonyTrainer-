function renderProgressionButtons(){

document.getElementById('progressionButtons').innerHTML=

PROGRESSIONS.map((p,index)=>`

<button onclick="showProgression(${index})">

${p.name}

</button>

`).join('');

}
