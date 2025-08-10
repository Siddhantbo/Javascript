//loops for array and objects

//["",""," "]
//[{}, {}, {}]
const myarr = [22,85,7,9]

for(const num of myarr)
{
   // console.log(num);
}


const greetings = "Hello World"

for (const greet of greetings) {
   //console.log(`Each char is: ${greet}`)
}

const map = new Map()  //values will be unique
map.set('IN', "India")
map.set('US',"United States")
map.set('FR', "France")
map.set('IN', "India")

 
console.log(map)
for (const [key,value] of map) {
   console.log(key, ':-',value)
}


const myObj = {
   'game1' : 'NFS',
   'game2' : 'Spiderman'
}

/*for (const [key,value] of myObj) {  //throws an error we can't iterate in object by forof loop
   console.log(key, ':-',value)
}*/
//For of for in for each map reduce 
//for of loop is used to iterate in string array and map