const CHORD_SHAPES={

"C":{
frets:["X","3","2","0","1","0"],
notes:["C","E","G"]
},

"G":{
frets:["3","2","0","0","0","3"],
notes:["G","B","D"]
},

"Am":{
frets:["X","0","2","2","1","0"],
notes:["A","C","E"]
},

"Em":{
frets:["0","2","2","0","0","0"],
notes:["E","G","B"]
},

"F":{
frets:["1","3","3","2","1","1"],
notes:["F","A","C"]
},

"Dm":{
frets:["X","X","0","2","3","1"],
notes:["D","F","A"]
},

"D":{
frets:["X","X","0","2","3","2"],
notes:["D","F#","A"]
},

"A":{
frets:["X","0","2","2","2","0"],
notes:["A","C#","E"]
},

"E":{
frets:["0","2","2","1","0","0"],
notes:["E","G#","B"]
}

};

function renderFretboard(frets){

let svg=
`
<svg class="fretSVG" viewBox="0 0 220 260">
`;

for(let s=0;s<6;s++){

svg+=`
<line
x1="${30+s*32}"
y1="40"
x2="${30+s*32}"
y2="220"
stroke="black"/>
`;

}

for(let f=0;f<6;f++){

svg+=`
<line
x1="30"
y1="${40+f*36}"
x2="190"
y2="${40+f*36}"
stroke="black"
stroke-width="${f===0?3:1}"/>
`;

}

frets.forEach((f,i)=>{

const x=30+i*32;

if(f==="X"){

svg+=`
<text
x="${x}"
y="20"
text-anchor="middle">
X
</text>
`;

}

else if(f==="0"){

svg+=`
<text
x="${x}"
y="20"
text-anchor="middle">
O
</text>
`;

}

else{

svg+=`
<circle
cx="${x}"
cy="${58+(Number(f)-1)*36}"
r="10"
fill="#c2410c"/>
`;

}

});

svg+="</svg>";

return svg;

}
