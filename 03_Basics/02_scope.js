var c=500;
if(true)
{
let a=10;
const b=50;
var c = 30;

}
//console.log(a) give error
//console.log(b) //give error
console.log(c) //30 that's why we don't use var in most cases

function one()
{
    const username = "siddhant"

    function two()
    {
        const website="youtube"
        console.log(username)   //lexical scoping
    }
    //console.log(website)  can not acces it child can access the parent's properties but parent can not access child's properties

    two()
}
one()

// scope in if else
 
if(true)
{
    const username="Siddhant"
    if(true)
    {
        const website=" youtube"
        console.log(username+website)
    }
    //console.log(website)
}
//console.log(username)



//+++++++++++++++++++++++++++++++interesting+++++++++++++++ hoisting concept
console.log(addone(5));
function addone(num)
{
    return num+1
}
//console.log(addTwo(5));  // throws an error
const addTwo = function(num)
{
    return num+2
}
console.log(addTwo(5));