class User {
    constructor(username)
    {
        this.username = username
    }
    logMe()
    {
        console.log(`Username: ${this.username}`);
    }
    static createID()
    {
        return `123`;
    }
}
  //The static keyword in JavaScript is used to define static methods or properties in a class.
  // Static members belong to the class itself rather than instances of the class
const siddhant = new User("siddhant");
//siddhant.logMe();
//console.log(siddhant.createID());

//console.log(siddhant.createID())

class Teacher extends User {
    constructor(username,email)
    {
         
        this.email = email;
    }
}

const soham = new Teacher("Soham","soham@abc");
//console.log(soham)
//soham.logMe();
//console.log(soham.createID());  throws an error