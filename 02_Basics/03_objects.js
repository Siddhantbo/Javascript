//object.create  //object creation using constructor
//singleton object

//object literals

const mysym = Symbol("key1")  //now we have to use symbol as a key inside object ?
const JsUser = {
    name: "Siddhant",
    age : 18,
    "full-name" : "Siddhant Borhade",  // to access the we can't use dot
    [mysym] : "mykey1",
    location:"pune",
    email: "siddhantborhade18.7@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday","Saturday"]
}

console.log(JsUser.name);
//there is one more way to access an object
console.log(JsUser["name"]);
console.log(JsUser["isLoggedIn"])
console.log(JsUser["full-name"])
console.log(JsUser[mysym]);
console.log(JsUser)

/*JsUser.email = "Siddhant@gmail.com "
console.log(JsUser.email)
Object.freeze(JsUser)
JsUser.email = "borhade@gmail.com "
console.log(JsUser.email);*/

JsUser.greeting =  function()
{
    console.log("Hello Js User");
}
JsUser.greetingTwo =  function()
{
    console.log(`Hello Js User, ${this.name}`);
}
console.log(JsUser.greeting());  //function is executed
console.log(JsUser.greeting)  //function return back a function execute nhi hoga he only uska reference aaya he
console.log(JsUser.greetingTwo()); 
console.log("Siddhant Nitin Borhade");
JsUser.namaste = function()
{
    console.log("Hi from India");
}
console.log(JsUser.namaste)


