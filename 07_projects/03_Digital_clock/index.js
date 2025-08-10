const clock=document.querySelector('#clock');
let newDate = new Date()
let time = newDate.toLocaleTimeString();




setInterval(function() {
let newDate = new Date();
let time = newDate.toLocaleTimeString();
//console.log(time);
clock.innerHTML = `${time}`
},100)

//setInterval() is a JavaScript function used to repeatedly execute a specified 
//function or block of code at a fixed time interval (in milliseconds)

