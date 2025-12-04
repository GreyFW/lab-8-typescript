"use strict";
// УСЛОВИЕ:
// Условные и сопоставимые типы:
// напишите тип DeepReadonly<T>
// (рекурсивно делает все поля readonly)
// и функцию deepFreeze<T>(obj: T): DeepReadonly<T>.
// Добавьте пример с вложенными объектами и массивами.
Object.defineProperty(exports, "__esModule", { value: true });
function deepFreeze(obj) {
    const propNames = Object.getOwnPropertyNames(obj);
    for (const name of propNames) {
        const value = obj[name];
        // Если значение - объект и не null, замораживаем рекурсивно
        if (value && typeof value === "object") {
            deepFreeze(value);
        }
    }
    return Object.freeze(obj);
}
// Пример
const settings = {
    theme: "dark",
    notifications: {
        email: true,
        push: false,
        channels: ["sms", "app"]
    }
};
const frozenSettings = deepFreeze(settings);
console.log(frozenSettings);
//# sourceMappingURL=task9.js.map