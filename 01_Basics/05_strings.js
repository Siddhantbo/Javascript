 const name= "Siddhant Borhade"
 const repoCount = 52

 //console.log(name+repoCount + " value") // outdated

 //rather than this use string interpolation

 console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);
 const nameOne = new String('Siddhant')
 console.log(nameOne)
 console.log(typeof(nameOne))
 //string can be defined by this way also
 const gameNew =new String('Siddh-ant')
 console.log(gameNew[0]); 
 console.log(gameNew.__proto__);
 console.log(gameNew.length);
 console.log(gameNew.toUpperCase());
 console.log(gameNew.toLowerCase())
 console.log(gameNew.charAt(2));
 console.log(gameNew.indexOf('i'));

 const newString = gameNew.substring(0,4)
 console.log(newString);

 const anotheString = gameNew.slice(-8,4)  //only in slice we can use negative numbers 
 console.log(anotheString)

const newStringOne = "  Siddhant  "
console.log(newStringOne);

const url = "https://siddhant.com/siddhant%20borhade"

console.log(url.replace('%20', '-'));
console.log(url.includes('siddhant'));
console.log(gameNew.split('-'));

