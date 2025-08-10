//can we change the value of Math.pi which is 3.14 can we change?
console.log(Math.PI);
Math.PI = 5;
console.log(Math.PI);    //3.141592653589793

/*const descriptor = Object.getOwnPropertyDescriptor(Math,"PI");
console.log(descriptor);*/

const chai = {
    name : "Ginger chai",
    price : 250,
    isAvailable : true,
    orderChai : function()
    {
        console.log("chai nahi bani");
    }
}
console.log(chai);
console.log(Object.getOwnPropertyDescriptor(chai,"name"))

Object.defineProperty(chai,'name', {
    writable : false,
    enumerable : false  //it means we can not iterate on object now
})



console.log(Object.getOwnPropertyDescriptor(chai,"name"))


for (let [key,value] of Object.entries(chai)) {
    if(typeof value != 'function')
    {
        console.log(`${key}: ${value}`);
    }
  
}