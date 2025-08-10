//see javascript follows prototypical inheritance

/* Arrays --> object 
String -->  Object
Function --> Object 
 in javascrit all are objects.. see ex: "function function he he and object bhi he" agar hum chaye to function ko bhe object ke tarah behave karawa skte ho no problem*/

 /*function multiplyBy5(num)
 {
    return num*5;
 }
 multiplyBy5.sidd = 45;
 console.log(multiplyBy5(5));  //25
 console.log(multiplyBy5.sidd); //45
 console.log(multiplyBy5.prototype);*/ //{}


 function createUser(username, score)
 {
     this.username = username;
     this.score = score;
 }

 createUser.prototype.increment = function()
 {
    this.score++;
 }
 createUser.prototype.printMe = function()
 {
    console.log(`Price is ${this.score}`);
 }

 const userOne = new createUser("siddhant",25);
 const userTwo = new createUser("Soham", 250);
 userOne.printMe();
 userTwo.increment();
 userTwo.printMe(); 

 /*

Here's what happens behind the scenes when the new keyword is used:

A new object is created: The new keyword initiates the creation of a new JavaScript object.

A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties and methods defined on the constructor's prototype.

The constructor is called: The constructor function is called with the specified arguments and this is bound to the newly created object. If no explicit return value is specified from the constructor, JavaScript assumes this, the newly created object, to be the intended return value.

The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object, array, function, etc.), the newly created object is returned.

*/
 

