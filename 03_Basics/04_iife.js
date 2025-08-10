//immediately invoked function Expression

//()() in first bracket we define our function while in second bracket we execute that function

(function chai()
{
    //named iife
    console.log(`DB CONNECTED`)
})();

//why we use iife , iife means it executes the function immediately
//we usee iife : somtimes there is problem due to global scopes pollution so to remove that we use iife

(function aurCode()
{
    //named iife
    console.log(`DB CONNECTED`)
})();   //; it mandatory here to tell function where to stop the execution

( ()=> {   //unnamed iife
    console.log(`DB CONNECTED TWO `)
})();

( (name)=> {
    console.log(`DB CONNECTED TWO ${name}`)
})('Siddhant')

/*Why to use IIFE?
 it Encapsulate variables to avoid polluting the global scope.
 IIFEs allow you to encapsulate logic and data, creating 
 private members that are only accessible within the IIFE's scope*/