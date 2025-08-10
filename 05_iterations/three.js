//for each loop

const programming = ["js","rb","c++","java","py"]

programming.forEach((value)=> {
    console.log(value) 
})


/*function printMe(item)
{
    console.log(item)
}
programming.forEach(printMe)*/

programming.forEach((value,index,arr)=> {
    console.log(value,index,arr) 
})



const myCoding = [
    {
        languageName:"javascript",
        languageFileName:"js"
    },
    {
        languageName:"java",
        languageFileName:"java"
    },
    {
        languageName:"python",
        languageFileName:"py"
    },
]
myCoding.forEach((item)=>
{
    console.log(item.languageName)
})
