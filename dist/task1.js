"use strict";
// УСЛОВИЕ:
// Функции и перегрузки:
// реализуйте функцию formatInput,
// которая по перегрузкам принимает number | string | Date
//  и возвращает строку в разных форматах.
// Используйте сужение типов и never для проверки полноты switch.
Object.defineProperty(exports, "__esModule", { value: true });
function formatInput(input) {
    switch (true) {
        case typeof input === 'number':
            return `Number: ${input.toFixed(2)}`;
        case typeof input === 'string':
            return `String: "${input.trim()}"`;
        case input instanceof Date:
            return `Date: ${input.toLocaleDateString('ru-RU')}`;
        default:
            const _exhaustiveCheck = input;
            return _exhaustiveCheck;
    }
}
console.log(formatInput(123.4567));
console.log(formatInput("  Who Am I  "));
console.log(formatInput(new Date()));
//# sourceMappingURL=task1.js.map