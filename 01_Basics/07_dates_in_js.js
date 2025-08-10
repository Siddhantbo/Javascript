let myDate=new Date()
console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toISOString());
console.log(myDate.toDateString());
console.log(myDate.toLocaleString());
console.log(typeof myDate)

//let myCreatedDate=new Date(2023,0,23)  //0 => jan  .....
//let myCreatedDate=new Date(2023,0,23,5,3)  
let myCreatedDate = new Date("01-14-2023");
//console.log(myCreatedDate.toLocaleString())

let myTimeStamp = Date.now()  // .now is static method only called by class
console.log(myTimeStamp);  //value in milliseconds

//console.log(myCreatedDate.getTime()); //value in milliseconds  //instance method

//imp millisecond to second
console.log(Math.floor(Date.now()/1000))

let newDate = new Date();
console.log(newDate);
console.log(newDate.getDate());
console.log(newDate.getFullYear());
console.log(newDate.getTime());  


newDate.toLocaleString('default',{
    weekday : "long",
})