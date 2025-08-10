 /*JavaScript arrays are resizable and can contain a mix of different data types. 
A shallow copy of an object is a copy whose properties share the same references
A deep copy of an object is a copy whose properties do not share the same references
javscript array copy operations create shallow copies*/
const myArr=[1,2,3,4,5,true,2,"Siddhant"]  //storing a collection of multiple items under a single variable name,
//console.log(myArr[5]);

//const myArr2 = new Array(1,2,5,8);
//console.log(myArr2[0])
//Array methods

/*myArr.push(6);
myArr.push(10);
console.log(myArr)*/

/*myArr.unshift(10);
console.log(myArr);
myArr.shift();
console.log(myArr);*/

console.log(myArr.includes(2))
console.log(myArr.indexOf(2))


const newArray = myArr.join()    //converts array in string
console.log(myArr)
console.log(newArray)
console.log(typeof newArray) 

//slice and splice
console.log("A ",  myArr);

console.log(myArr.slice(2,4))

console.log("B ", myArr);

console.log(myArr.splice(2,4))

console.log("C ", myArr)

/*Slice: Does not modify the original array
 Splice:Modifies original array  (It removes elements from the array and can also add new ones)*/

 // Shallow copy and Deep Copy
 //A shallow copy of an object is a copy whose properties share the same references
 /*
let original = { name: "John", hobbies: ["reading", "gaming"] };
let shallowCopy = { ...original };  // Copies only the top level

shallowCopy.hobbies.push("swimming");  // Changes the shared array

console.log(original.hobbies);  // ["reading", "gaming", "swimming"]
console.log(shallowCopy.hobbies);  // ["reading", "gaming", "swimming"]
 */
//Deep Copy :A deep copy of an object is a copy whose properties do not share the same references
/*
let original = { name: "John", hobbies: ["reading", "gaming"] };
let copy = JSON.parse(JSON.stringify(original));  // Deep copy

copy.hobbies.push("swimming");

console.log(original); // Original stays the same
console.log(copy);     // Only copy is changed
 */

