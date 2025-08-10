//reverse a String
/*1. Reverse the whole string (character-wise):
I am boy => yob ma I
 */

/*const name = "I am Boy"

let reverseStr = name.split("").reverse().join("");

console.log(reverseStr);*/

/*2. Reverse each word but keep the order:
I am boy  => I ma yob
 */

/*let reverseString = name.split(" ").map((word)=>(word.split("").reverse().join(""))).join(" ");

console.log(reverseString)*/

/*3. Reverse the order of words (not characters):
I am boy => boy am I */

/*let reversedStr = name.split(" ").reverse().join(" "); 

console.log(reversedStr);*/

//problem 02 compare two arrays:

const arrOne = [1,2,3];

const arrTwo = [1,2,3];

console.log(arrOne.join("") === arrTwo.join(""));

//we can also use json.stringify


