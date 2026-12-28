let testPerson = {
  name: "Mohamed",
  age: 25,
  getAgeInDays: function () {
    return this.age * 365;
  },
};

console.log(testPerson);
console.log(testPerson.getAgeInDays());

/************************************************************************************* */

// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }

class Person {
  constructor(name, age, height) {
    this.name = name;
    this.age = age;
    this.height = height;
  }
}

let person1 = new Person("Mostafa", 25);
let person2 = new Person("Ali", 50);

console.log(person1);
console.log(person2);

class Doctor extends Person {
  constructor(name, age, height, title) {
    super(name, age, height);
    this.title = title;
  }
}

let myDoctor = new Doctor("Khaled", 40, 180, "Supervisor");

console.log(myDoctor);

String.prototype.showFullName = function (name) {
  return "hello" + name;
};

console.log("".showFullName("Ahmed"));

const person = {
  firstName: "John",
  lastName: "Doe",
  language: "",
  set lang(lang) {
    this.language = lang;
  },
};

// Set an object property using a setter:
person.lang = "en";











/********************************************* */

const personTest2 = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
};

let id = Symbol('id');
personTest2[id] = 140353;


console.log(personTest2[id])
console.log(personTest2.id)
