// УСЛОВИЕ:
// Высшие функции: 
// реализуйте applyPipeline<T>(value: T, ...fns: Array<(arg: any) => any>): unknown
// которая последовательно применяет функции.
// Покройте примером с разными типами шагов и generics.
// Например одна функция считает квадрат числа,
// другая конвертирует в строку,
// третья формирует "красивую" строку с ответом для вывода.

function applyPipeline<T>(value: T, ...fns: Array<(arg: any) => any>): unknown {
    return fns.reduce((acc, fn) => fn(acc), value);
}

const square = (x: number) => x * x;
const toString = (x: number) => `Result is ${x}`;
const toUpperCase = (x: string) => x.toUpperCase();

// Проверка
const result = applyPipeline(
    2, 
    square,
    toString,
    toUpperCase
);

console.log(result);
