// Решение задания 7.5

function getUniqueSortedNumbers(numbers) {
    return [...new Set(numbers)].sort((a, b) => a - b);
}

const numbers = [5, 2, 8, 2, 3, 5, 8, 1, 9, 11, 3];
const uniqueSorted = getUniqueSortedNumbers(numbers);
console.log(uniqueSorted); // Вывод: [ 1, 2, 3, 5, 8, 9, 11 ]