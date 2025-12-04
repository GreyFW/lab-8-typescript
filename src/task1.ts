// УСЛОВИЕ:
// Функции и перегрузки:
// реализуйте функцию formatInput,
// которая по перегрузкам принимает number | string | Date
//  и возвращает строку в разных форматах.
// Используйте сужение типов и never для проверки полноты switch.

function formatInput(input: number): string;
function formatInput(input: string): string;
function formatInput(input: Date): string;

function formatInput(input: number | string | Date): string {
    switch (true) {
        case typeof input === 'number':
            return `Number: ${input.toFixed(2)}`;
        case typeof input === 'string':
            return `String: "${input.trim()}"`;
        case input instanceof Date:
            return `Date: ${input.toLocaleDateString('ru-RU')}`;
        default:
            const _exhaustiveCheck: never = input;
            return _exhaustiveCheck;
    }
}

console.log(formatInput(123.4567));
console.log(formatInput("  Who Am I  "));
console.log(formatInput(new Date()));
