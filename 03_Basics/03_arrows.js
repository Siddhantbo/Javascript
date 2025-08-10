const user = {
     username : "Siddhant",
     price:999,
     welcomeMessage : function()
     {
        console.log(`${this.username}, welcome to website`)    //here this is used to refer the current context
        //console.log(this);
     }
}

/*user.welcomeMessage();
user.username = "Soham"
user.welcomeMessage(); */ //Soham, welcome to website
//user.welcomeMessage();

//console.log(this)  // in node environment this globally refers to empty object while in browser it refers to window object 
                    // browser me global object => window object he

//what if we use this in function

/*function chai()
{
   let username="siddhant"
   console.log(this)
   console.log(this.username)  //undefined
}
chai()*/

/*const chai = () => {
   let username = "siddhnat"
   console.log(this.username)  //undefined
   console.log(this)  //empty object
}
chai()*/

 //arrow function

const addTwo = (num1,num2) => {  //explicit return
     return num1+num2;
}
console.log(addTwo(4,5))

/*const addOne = (num1,num2) =>( num1+num2) 
console.log(addOne(1.5,52))*/

const addOne = (num1,num2) =>({username:"Siddhant"})

console.log(addOne(1,5))


/*Normal Function: Has its own this context,
 which depends on how the function is called.

An arrow function doesn't have its own this. Instead, 
it inherits this from the surrounding context, 
where the function is defined (also called "lexical scoping"). 
*/
