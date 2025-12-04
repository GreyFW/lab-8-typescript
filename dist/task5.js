"use strict";
// УСЛОВИЕ:
// Высшие функции: 
// реализуйте applyPipeline<T>(value: T, ...fns: Array<(arg: any) => any>): unknown
// которая последовательно применяет функции.
// Покройте примером с разными типами шагов и generics.
// Например одна функция считает квадрат числа,
// другая конвертирует в строку,
// третья формирует "красивую" строку с ответом для вывода.
Object.defineProperty(exports, "__esModule", { value: true });
function applyPipeline(value, ...fns) {
    return fns.reduce((acc, fn) => fn(acc), value);
}
const square = (x) => x * x;
const toString = (x) => `Result is ${x}`;
const toUpperCase = (x) => x.toUpperCase();
// Проверка
const result = applyPipeline(2, square, toString, toUpperCase);
console.log(result);
//# sourceMappingURL=task5.js.map