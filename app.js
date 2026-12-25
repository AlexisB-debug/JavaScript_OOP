console.log("Hello World!\n==========\n");

// Exercise 1 Section
console.log("EXERCISE 1:\n==========\n");
class Person {
    constructor(name, pets, residence, hobbies) {
        this.name = name;
        this.pets = pets;
        this.residence = residence;
        this.hobbies = hobbies;
    }

    addHobby(hobby) {
        this.hobbies.push(hobby);
        // Keeps the hobbies in alphabetical order
        // localeCompare() ensures true alphabetical sorting regardless of capitalization
        this.hobbies.sort((a, b) => a.localeCompare(b));
    }

    removeHobby(hobby) {
        this.hobbies = this.hobbies.filter((h) => h !== hobby);
    }

    info() {}

    soundOff() {
        console.log("Hello fellow person!");
    }
}

// Exercise 2 Section
console.log("EXERCISE 2:\n==========\n");
class Coder extends Person {
    constructor(name, pets, residence, hobbies) {
        super(name, pets, residence, hobbies);
        this.occupation = "Full Stack Web Developer";
    }

    soundOff() {
        console.log("Hello fellow coder!");
    }
}

// Exercise 3 Section
console.log("EXERCISE 3:\n==========\n");
const person = new Person(
    "Nikola Tesla",
    1,
    "New York City, New York, USA",
    ["Electrical experiments", "Feeding pigeons", "Reading", "Walking"],
);
const coder = new Coder(
    "Ada Lovelace",
    2,
    "London, England",
    ["Horseback riding", "Mathematics", "Playing the harp", "Poetry"],
);

// Exercise 4 Section
console.log("EXERCISE 4:\n==========\n");
class Calculator {
    constructor() {
        this.result = 0;
    }

    add(a, b) {
        if (b === undefined) {
            this.result += a;
        } else {
            this.result = a + b;
        }
        return this.result;
    }

    subtract(a, b) {
        if (b === undefined) {
            this.result -= a;
        } else {
            this.result = a - b;
        }
        return this.result;
    }

    multiply(a, b) {
        if (b === undefined) {
            this.result *= a;
        } else {
            this.result = a * b;
        }
        return this.result;
    }

    divide(a, b) {
        if (b === undefined) {
            this.result /= a;
        } else {
            this.result = a / b;
        }
        return this.result;
    }

    modulo(a, b) {
        if (b === undefined) {
            this.result %= a;
        } else {
            this.result = a % b;
        }
        return this.result;
    }

    displayResult() {
        console.log(this.result);
    }
}
