/*let myName= "Siddhant    "
//console.log(myName.length);



let myHeros = ["thor","spiderman"];

let heroPower = {
     thor:"hammer",
     spiderman:"sling",

     getSpiderManPower : function()
     {
         console.log(`Spidey power is ${this.spiderman}`);
     } 
}

Object.prototype.siddhant = function()
{
    console.log(`Siddhant is present in all objects`)
}

Array.prototype.heySiddhant = function()
{
    console.log(`siddhant says hello`)
}
heroPower.siddhant();
myHeros.siddhant();
myHeros.heySiddhant();
//heroPower.heySiddhant(); don't have acces to heropower


//inheritance
const User = {
    name:"chai",
    email:"chai@google.com"
}

const Teacher = {
    makeVideo:true
}
const TeachingSupport = {
    isAvailable :false
}
const TASupport ={
    makeAssignment : 'JS Assignment',
    fullTime:true,
    __proto__:TeachingSupport  //old style for inheritance
}
 //modern syntax
 Object.setPrototypeOf(TeachingSupport,Teacher)

let anotherUserName = "ChaiAurCode    "

String.prototype.trueLength = function()
{
    console.log(`${this}`)
    console.log(`True length is:${this.trim().length}`);
}

anotherUserName.trueLength();

"Hitesh".trueLength()
"iceTea".trueLength()*/