const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

/*for (const key in myObject) {
   //console.log(key)
   console.log(`${key} shortcut is for ${myObject[key]}`)
}*/

const programming = ["js","rb","c++","java","py"]

/*for (const k in programming) {
  // console.log(k)         //it return the keys 
  console.log(programming[k])  //it return the value at particular key
}*/

const map = new Map()  //values will be unique
map.set('IN', "India")
map.set('US',"United States")
map.set('FR', "France")
map.set('IN', "India")

for (const key in map) {  //we can't use forin loop on map
  console.log(key)   
}

/*for in loop is used to iterate in object mainly
for of loop is used to iterate in arrays, strings, maps mainly */

