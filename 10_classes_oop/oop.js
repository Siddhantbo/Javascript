const user = {                    //basic unit of js //also called Object Literal
     username :"Siddhant",
     loginCount: 8,
     signedIn: true,
     getUserDetails: function()
     {
        //console.log("Got users data from DB");
        //console.log(`username: ${this.username}`);
        console.log(this);
     }
}

//console.log(user.getUserDetails());
//console.log(this);   //{} it return empty object in global execution

//constructor function

/*const promiseOne= new Promise()  here new is the constructor function which allows us to create multiple instances from single object  //naya context create krr ke data he
const date = new Date()*/

function User(username,loginCount,isLoggedIn){  // User is constructor function.
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;
    this.greeting = function()  //constructor
    {
        console.log(`Welcome ${this.username}`);
    }
    //return this;  // don't need to return it implicitely return this
}
/*const userOne = User("siddhant",12,true);
const userTwo = User("soham",11,false);  //if we don't use new keyword then the values gets overwrite
console.log(userOne);
*/

const userOne = new User("Siddhant",12,true);
const userTwo = new User("Soham",11,false);
console.log(userOne.constructor);  //o/p : [Function: User]
console.log(userTwo);

/*when ever we use new keyword one empty object is created called instance
  uske bad constructor function call hota he new keyword ke karan `this` referring to the new object
  uske bad sb arguments this me inject ho jate he
  Finally, the new object is returned implicitly.*/
