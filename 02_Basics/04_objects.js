const tinderObject = new Object();  //singleton object (constructor use kiya he)
const tinderObjectOne = {}  //literal object

//console.log(tinderObject)   //{}
//console.log(tinderObjectOne)  //{}

tinderObjectOne.name ="siddhant";
tinderObjectOne.id="123abc";
tinderObjectOne.isLoggedIn = false;
console.log(tinderObjectOne)

const regularUser = {
    email : "Siddhant@gmail.com",
    fullname:{
        userFullName:{
            Fname:"Siddhant",
            Lname:"Borhade"
        }
    }
}

//console.log(regularUser.fullname.userFullName.Fname)

//how to add two objects

const objOne = {1:"a",2:"b"}
const objTwo = {3:"c",4:"d"}
const objThree = {5:"e",6:"f"}

//const newObject = {objOne,objTwo}
//console.log(newObject)   //{ objOne: { '1': 'a', '2': 'b' }, objTwo: { '3': 'c', '4': 'd' } }

const newObjectOne = Object.assign({}, objOne,objTwo,objThree);
console.log(newObjectOne)

//use spread operator

const newObjectTwo = {...objOne, ...objTwo, ...objThree}
console.log(newObjectTwo)

//databases jo value atte he vo kuch is prakar hote he

const users = [
    {
        id:1,
        email:"a@gmail.com"
    },
    {
        id:1,
        email:"a@gmail.com"
    },
    {
        id:1,
        email:"a@gmail.com"
    },
    {
        id:1,
        email:"a@gmail.com"
    }
]

console.log(users[0].email);

console.log(tinderObjectOne)
console.log(Object.keys(tinderObjectOne))  //o/p is in arrray [ 'name', 'id', 'isLoggedIn' ]
console.log(Object.values(tinderObjectOne))  //o/p is in array [ 'siddhant', '123abc', false ]
console.log(Object.entries(tinderObjectOne))

console.log(tinderObjectOne.hasOwnProperty('name'))

//destructuring of an object

const course = {
    coursename : "js in hindi",
    price: 999,
    courseInstructor : "hitesh"
}

const {courseInstructor:teacher} = course;

console.log(teacher)