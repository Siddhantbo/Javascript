function SetUsername(username)
{
    this.username=username;
    console.log("called")
}

function createUser(username,email,password)
{
    SetUsername.call(this,username);  // we have to give our own this where the context of setUserName  is stored
                                          //.call is usedd to hold the reference of SetuserName (another function)  call current execution context kisi aur function ko pass kr deta he
    this.email = email;
    this.password=password;
}

const chai =new createUser("chai","chai@google.com",1234);
console.log(chai);  //createUser { email: 'chai@google.com', password: 1234 }