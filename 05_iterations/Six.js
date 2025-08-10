//reduce method

const myNums = [1,2,3]

const myTotal = myNums.reduce(function(acc,currNum) {
    console.log(`acc: ${acc} and currval: ${currNum}`)
    return acc+currNum
},0)

//const myTotal = myNums.reduce((acc,curr) => acc+curr,0)

console.log(myTotal)

const shoppingCart = [
    {
        itemName: "jsCourse",
        price: 2999
    },
    {
        itemName: "python Course",
        price: 999
    },
    {
        itemName: " app dev Course",
        price: 4999
    },
    {
        itemName: " data science Course",
        price: 5999
    },
]

const totalBill=shoppingCart.reduce((acc,item)=>acc+item.price,0)
console.log(totalBill)

/*The reduce() method in JavaScript is used to accumulate or 
combine all items in an array into a single value. It processes each element and applies a
 function to "reduce" the array to a final result. */
