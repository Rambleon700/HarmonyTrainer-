const KEYS=[
"C","Db","D","Eb","E","F",
"F#","G","Ab","A","Bb","B"
];

const NUMERALS=[
"I","ii","iii","IV","V","vi","vii°"
];

const QUALITIES=[
"",
"m",
"m",
"",
"",
"m",
"dim"
];

const SCALES={

"C":["C","D","E","F","G","A","B"],
"Db":["Db","Eb","F","Gb","Ab","Bb","C"],
"D":["D","E","F#","G","A","B","C#"],
"Eb":["Eb","F","G","Ab","Bb","C","D"],
"E":["E","F#","G#","A","B","C#","D#"],
"F":["F","G","A","Bb","C","D","E"],
"F#":["F#","G#","A#","B","C#","D#","F"],
"G":["G","A","B","C","D","E","F#"],
"Ab":["Ab","Bb","C","Db","Eb","F","G"],
"A":["A","B","C#","D","E","F#","G#"],
"Bb":["Bb","C","D","Eb","F","G","A"],
"B":["B","C#","D#","E","F#","G#","A#"]

};
const PROGRESSIONS = [

{
name:"I-IV-V",
numerals:[0,3,4],
description:"Classic rock, blues and country."
},

{
name:"I-V-vi-IV",
numerals:[0,4,5,3],
description:"One of the most common modern pop progressions."
},

{
name:"vi-IV-I-V",
numerals:[5,3,0,4],
description:"Emotional and reflective."
},

{
name:"ii-V-I",
numerals:[1,4,0],
description:"The backbone of jazz harmony."
},

{
name:"I-vi-IV-V",
numerals:[0,5,3,4],
description:"Classic 1950s doo-wop progression."
}

];

const CIRCLE_OF_FIFTHS = [

"C",
"G",
"D",
"A",
"E",
"B",
"F#",
"Db",
"Ab",
"Eb",
"Bb",
"F"

];
