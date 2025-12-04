"use strict";
// УСЛОВИЕ: 
// Разбиение массива:
// создайте функцию chunkArray<T>(items: readonly T[], chunkSize: number): T[][]
// которая делит массив на подмассивы фиксированного размера.
// Добавьте проверку на корректность chunkSize
Object.defineProperty(exports, "__esModule", { value: true });
function chunkArray(items, chunkSize) {
    if (chunkSize <= 0) {
        throw new Error("chunkSize must be greater than 0");
    }
    const result = [];
    for (let i = 0; i < items.length; i += chunkSize) {
        result.push(items.slice(i, i + chunkSize));
    }
    return result;
}
// Проверка
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(chunkArray(numbers, 3));
//# sourceMappingURL=task7.js.map