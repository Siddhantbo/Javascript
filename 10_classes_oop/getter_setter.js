class User{
    constructor(email,password)
    {
        this.email = email;
        this.password = password;
    }
    get email()
    {
        return this._email.toUpperCase();
    }
    set email(value)
    {
        this._email = value;
    }
    get password()
    {
      return `${this._password}Siddhant`
    }
    set password(value)
    {
       this._password =value        //value to hum ye stor kar rahe he pr koi dusara chaye to hyum alag value usko de rahe he
    }
}

const siddhant = new User("siddhant@2211", "abc");
console.log(siddhant.password);
console.log(siddhant.email)
//agar getter define karoge to setter bhi define karna pdega
