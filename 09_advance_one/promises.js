/*It is used to handle asynchronous tasks like fetching data from a server.
A Promise in JavaScript is an object that represents the eventual completion (or failure) 
of an asynchronous operation and its resulting value
Before Promises, JavaScript handled asynchronous operations using callbacks. However, callbacks had a major issue 
called callback hell—a situation where multiple nested callbacks make the code difficult to read and maintain.
States of a Promise:
A Promise has three possible states:
Pending → The operation has started but isn’t completed.
Fulfilled (Resolved) → The operation completed successfully.
Rejected → The operation failed.
*/

const promiseOne = new Promise(function(resolve,reject)
{
    //DO an async task
    //DB Calls,Cryptography,network

    setTimeout(function(){
        console.log('Async task is completed')
        resolve();
    },2000)
}) 
promiseOne.then(function()
{
    console.log("Promise Consumed")
})

/*new Promise(function(resolve,reject)
{
    setTimeout(function()
    {
      console.log("Async task 2");
      resolve();
    },1000)
}).then(function()
{
    console.log("Async 2 resolved");
})
*/

/*const promiseThree = new Promise(function(resolve,reject)
{
    setTimeout(function(){
        console.log("data passing");
       resolve({username:"siddhant", email:"siddhantborhade18.7@gmail.com"})              //yaha e data pass kya jata he mainly in object you can use anything
    },1000)
})

promiseThree.then(function(user)
{
   console.log(user);
})*/

/*const promiseFour = new Promise(function(resolve,reject)
{
    setTimeout(function(){
        let error =false;
        if(!error)
        {
            resolve({username:"Sidddhant",password:"123"})
        }
        else{
            reject('ERROR: Something went wrong');
        }
    },1000)
})

promiseFour
.then((user)=>
{
    console.log(user);
    return user.username
})
.then((usernameOne) =>{
   console.log(usernameOne)
})
.catch((error) => {
    console.log(error);
}).finally(()=> console.log("The promise is either resolved or rejected"))*/  /*finally always runs, whether the Promise resolves or rejects.. It is useful when you need to run cleanup tasks like hiding a loading spinner, closing a connection */



//using async and await
/*const promiseFive = new Promise(function(resolve,reject) {
    setTimeout(function(){
        let error =false;
        if(!error)
        {
            resolve({username:"Javascript",password:"1456"})
        }
        else{
            reject('ERROR: Something went wrong');
        }
    },1000)
})

async function consumePromiseFive(){
    try {
        const response= await promiseFive;
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}
consumePromiseFive();
*/
/*
async function getAllUsers()
{
    try {
        const response=await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json();  //converting the response body to JSON is an asynchronous operation.
        console.log(data);
    } catch (error) {
        console.log("E:",error); 
    }
}

getAllUsers();*/

/*fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=> {
   return response.json() 
})
.then((data) =>
{
    console.log(data);
})
.catch((error) =>
{
    console.log(error);
}) */



/*fetch('https://api.github.com/users/SiddhantBo')
.then((response)=> {
   return response.json() 
})
.then((data) =>
{
    console.log(data);
})
.catch((error) =>
{
    console.log(error);
}) */