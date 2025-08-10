//see there are two main types of data and ye types on the basis of how the data is stored in memory and how the data is accessed from memory
//1)primitive type
//2)non primitive type

//Primitive Datatypes: they are call by value always
//7 types = strings,number,boolean,null,undefined,bigInt,symbol


//JavaScript is a dynamically typed language You don't need to specify the type of a variable when you declare it

const id=Symbol('123')
const anotherId=Symbol('123')

console.log(id == anotherId)

const score = 100  
const scoreValue =100.56

const isLoggedIn= false   ////typeof =>boolean
const outsideTemp= null  //typeof =>object
let userEmail;          //typeof =>undefined
const bigNumber = 458888888888888888774n  //typeof =>bigint

//Reference(non primitive) they are call by reference
//Array,function,object 

const heros = ["Shaktiman", "ironMan", "speed"]  //typeof =>object


let myObj = {    ////typeof =>object
    name:"siddhant",
    age: 18,
    student:"yes"
}

const myFunction = function()  //typeof =>  object function
{
    console.log("Hello World")
}

console.log(typeof bigNumber);  


/************************************************************* */

//stack(primitive data)   HEAP(non primitive)

let myYoutubename = "siddhantBorhade"

let anothername = myYoutubename

anothername = "chaiaurcode"

console.log(anothername)
console.log(myYoutubename)

//HEAP(non primitive)  pass by reference

let userOne = {
    name:"Siddhant Borhade", 
    upi:"siddhant@ybl"
}
let userTwo = userOne

userTwo.name ="soham"

console.log(userOne.name)
console.log(userTwo.name)