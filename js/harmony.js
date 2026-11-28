function chordFunction(numeral){

if(["I","iii","vi"].includes(numeral))
return "Home";

if(["ii","IV"].includes(numeral))
return "Movement";

return "Tension";

}
