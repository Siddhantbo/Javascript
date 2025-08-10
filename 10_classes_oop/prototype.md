Q javascript follows prototypical behaviour ?

Yes, JavaScript follows prototypical behavior, which means it uses prototypes to implement inheritance. Instead of classes like in some other object-oriented programming languages, JavaScript objects can inherit properties and methods from other objects through their prototype.

Key Concepts:
Prototype:
Every JavaScript object has an internal link to another object called its prototype.
This prototype object acts as a "template" and provides shared properties or methods to the object.

Prototypal Inheritance:

When you try to access a property or method on an object, JavaScript first looks at the object itself.
If the property or method is not found, it checks the object's prototype.
This process continues up the prototype chain until the property is found or the chain ends (at null).

Example
const animal = {
  eats: true,
  walk() {
    console.log('Animal walks');
  }
};

// Create a new object that inherits from animal
const dog = Object.create(animal);
dog.barks = true;

console.log(dog.eats); // true (inherited from animal)
console.log(dog.barks); // true (own property)
dog.walk(); // "Animal walks" (inherited from animal)

Here:
dog inherits from animal via its prototype.
The dog object does not have an eats property, so JavaScript looks up the prototype chain and finds it in animal.
Prototype Chain:
The prototype chain links objects:

Every object has a hidden [[Prototype]] property (accessible via Object.getPrototypeOf(obj) or obj.__proto__).
If the property or method is not found in the current object, it moves up the chain.