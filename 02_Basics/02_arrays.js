const marvel_heros=["thor","iron-man","spiderman"]
const dc_heros=["superman","flash","batman"]

//marvel_heros.push(dc_heros)
//console.log(marvel_heros)  //[ 'thor', 'iron-man', 'spiderman', [ 'superman', 'flash', 'batman' ] ]

//console.log(marvel_heros[3])
//console.log(marvel_heros[3][1])

//const newArray = marvel_heros.concat(dc_heros);  
//console.log(newArray) //[ 'thor', 'iron-man', 'spiderman', 'superman', 'flash', 'batman' ] 

 //spread operator
const allHeros = [...marvel_heros, ...dc_heros]
console.log(allHeros) //[ 'thor', 'iron-man', 'spiderman', 'superman', 'flash', 'batman' ]

const another_array=[1,2,3,[4,5,6],7,[6,7, [4,5]]];

const real_another_array = another_array.flat(Infinity)
console.log(real_another_array);

console.log(Array.isArray("Siddhant"));
console.log(Array.from("Siddhant")) //converts string into array
//interesting  o/p [] empty array 
console.log(Array.from({name:"Siddhant"})) 


let score1=100;
let score2=200;
let score3=300;

console.log(Array.of(score1,score2,score3,score1))
console.log(typeof "Siddhant")
