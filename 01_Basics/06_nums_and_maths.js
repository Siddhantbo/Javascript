const score=400;
console.log(typeof score);  


const scoreOne = new Number(200)  //explicitely defined 

console.log(scoreOne);  //[Number: 200]
console.log(typeof scoreOne)  //object

console.log(scoreOne.toString());
console.log(scoreOne.toString().length);
console.log(scoreOne.toString().charAt(2));

console.log(scoreOne.toFixed(2)); //200.00


const otherNumber = 23.8966;
console.log(otherNumber.toFixed(2));
console.log(otherNumber.toPrecision(2)) //it returns a string

const hundreds = 1000000;
console.log(hundreds.toLocaleString('en-IN'));

/*************************************************************/
console.log(Math);
console.log(Math.PI);
console.log(Math.abs(-52))  
console.log(Math.round(4.8)) 
console.log(Math.ceil(4.2))  //jara se bhe 4 se jyada hua to direct 5
console.log(Math.floor(4.6))  //lowest value he lege 4.9 ho phir bhi vo tume 4 he dega
console.log(Math.min(4.8,2,1,0,-8))
console.log(Math.max(4.8,2,1,0,-8))

//Math.random

let randomNumber = Math.floor(Math.random()*6)+1;
console.log(randomNumber);

//random value in some range

const min= 10;
const max=20;

console.log(Math.floor(Math.random() *(max-min+1))+min)
