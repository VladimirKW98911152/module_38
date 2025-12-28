// Решение задачи 7.3
const users = [
    { name: "Anya", age: 22 },
    { name: "Boris", age: 15 },
    { name: "Kristina", age: 18 },
    { name: "Dmitriy", age: 27 }
];

// Фильтрация пользователей старше или равных 18 лет
const adults = users.filter(user => user.age >= 18);
console.log(adults);

// Массив только с именами пользователей
const names = users.map(user => user.name);
console.log(names);