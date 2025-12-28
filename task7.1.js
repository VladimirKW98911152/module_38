// Решение задания 7.1
function printInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
}

const person = {
    name: "Alice",
    age: 25
};

printInfo.call(person);