/*function addTwoNumbers(number1, number2)
{
    console.log(number1+number2);
} 
addTwoNumbers(4,5)*/ 

function addTwoNumbers(number1,number2)
{
    let result= number1+number2;
    return result;
}
const ans= addTwoNumbers(10,2);
console.log(ans); 

function loginUserMessage(username = "sam")
{
    if(username === undefined)
    {
        console.log("Enter a userName please")
        return ;
    }
    return `${username} just logged in`
}

//console.log(loginUserMessage("Siddahnt"))

//console.log(loginUserMessage(""))  // just logged in
//console.log(loginUserMessage()) //undefined just logged in


//in shopping cart scenario we don't know how much arguments are going to come

function calculateCartPrice(val1,val2, ...num1)  
{
    return val1, num1;   //This line uses the comma operator, which evaluates both val1 and num1, but returns only the last expression → num1

                               //✅ So even though val1 is evaluated, it gets discarded.
}
console.log(calculateCartPrice(25,45,85,754,85)); 

/*Rest Operator(...)
The rest operator allows you to represent an indefinite number of arguments as an array
Spread Operator (...)
The spread operator takes an array or an object and "spreads" its elements or properties out into individual items. 
It's like unpacking the items from a box and laying them out.*/ 

//passing object as parameter to a function
const user = {
    username : "Siddhant",
    price : 200
}

function handleObject(anyObject)
{
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`)
}

//handleObject(user);
handleObject({
    username : "Siddhant",
    price : 200
})

//passing array as parameter to a function

const arr=[200,300,400]

function handleArray(getarray)
{
   return getarray[1];
}

//console.log(handleArray(arr));
console.log(handleArray([200,300,400]));