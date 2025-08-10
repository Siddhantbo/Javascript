let score =undefined

//console.log(typeof score);
//console.log(typeof(score));

let valueInNumber = Number(score);
//console.log(typeof(valueInNumber));
//console.log(valueInNumber)


//"33" => 33
//"33abc" => NaN /not a number 
//true => 1  false => 0
//null => 0
//undefined =>  NaN
//""=> 0

let isLoggedIn = 1

let valueInBoolean= Boolean(isLoggedIn)
//console.log(typeof(valueInBoolean))

//1 => true 0 => false
//"" => false
//"siddhant" => true

let someNumber = 33

let valueInString = String(someNumber);
//console.log(valueInString)
//console.log(typeof valueInString)

/**************Operations in Js*****************/

//console.log(2*2);
//console.log(2**3) // 2^3

let str1="Hello"
let str2=" Siddhant"

//console.log(str1+str2);

//console.log("1"+2)  //12
//console.log(1+"2")  //12 
//console.log("1"+2+3)  //123
//console.log(1+2+"3")  //33

//console.log(+true) // 1
//console.log(+"") //0

let gameCounter=100;
//gameCounter++;  //postfix increment
++gameCounter; //prefix increment
//console.log(gameCounter);

//example of prefix and postfix
/*let x = 3;
const y = x++;  //postfix increment

console.log(`x:${x}, y:${y}`);

// Expected output: "x:4, y:3"

let a = 3;
const b = ++a;

console.log(`a:${a}, b:${b}`);
// Expected output: "a:4, b:4" */

console.log("1">2)
console.log("1"<2)

console.log(null>0)   //false
console.log(null == 0)  //false
console.log(null>=0)  //true

console.log(undefined>0)        //O/p False     

console.log(undefined<0)    //O/p False

console.log(undefined==0)    //O/p False */

//strict check === here it checks the datatype also    

console.log("1" === 1)  //false
console.log("1" == 1)  //true