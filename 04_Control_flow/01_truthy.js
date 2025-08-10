//const userEmail="Siddhant@gmail.com"
//const userEmail="" //Don't have user's email
const userEmail=[]  //Got your Email

if (userEmail) {
    console.log("Got your Email")
}
else{
    console.log("Don't have user's email")
}

//falsy values
/* false, 0 , -0, BigInt 0n, "", null, undefined,NaN*/
//Truthy values
/* "0", 'false', " ", [], {}, function(){} */

const arrOne = [1,2,5]

if(arrOne.length === 0)
{
    console.log("array is empty")
}
else{
    console.log("arr is not empty")
}

const emptyObject = {}

if(Object.keys(emptyObject).length === 0)
{
    console.log("Object is empty")
}
else{
    console.log("object is not empty")
}
 
//Nullish Coalescing Operators (??) : null undefined

let val1;

val1 = undefined ?? 10;
console.log(val1); // 👉 10 (because undefined)

val1 = null ?? 10;
console.log(val1); // 👉 10 (because null)

val1 = 5 ?? 10;
console.log(val1); // 👉 5 (because it's a valid value)
/*💡 When to Use What?
Sometimes we want to give a default value only when the actual value is missing (null/undefined), not when it's 0, false, or ''.
Use || when you want to replace falsy values like 0, false, or "".

Use ?? when you only want to replace null or undefined, and keep 0, false, etc. as valid values. */
//Ternary operator
//condition ? true:false
let age = 18;
let result = age >= 18 ? "Adult" : "Minor";
console.log(result); // 👉 Adult