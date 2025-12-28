// Решение задания 7.2
function calculate(a, b, operator) {
    switch (operator) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return a / b;
        default: throw new Error('Неизвестный оператор');
    }
}

const result = calculate.apply(null, [2, 5, '+']);
const result1 = calculate.apply(null, [6, 1, '-']);
const result2 = calculate.apply(null, [4, 7, '*']);
const result3 = calculate.apply(null, [9, 3, '/']);

console.log(result);
console.log(result1);
console.log(result2);
console.log(result3);