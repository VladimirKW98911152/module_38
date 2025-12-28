// Решение задания 7.4

const person = { name: "Alice", age: 25 };

function setFullName(fullName) {
    this.fullName = fullName;
}

const setPersonFullName = setFullName.bind(person);

setPersonFullName("John Smith");

console.log(person.fullName); // Вывод: John Smith