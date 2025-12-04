// УСЛОВИЕ:
// Условные и сопоставимые типы:
// напишите тип DeepReadonly<T>
// (рекурсивно делает все поля readonly)
// и функцию deepFreeze<T>(obj: T): DeepReadonly<T>.
// Добавьте пример с вложенными объектами и массивами.

type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
    // Проходим по всем ключам P из типа T и делаем их readonly
    // после условника (?): если свойство объекта = объект, 
    // рекурсивно накладываем readonly и его свойствам тоже
};

function deepFreeze<T>(obj: T): DeepReadonly<T> {
    const propNames = Object.getOwnPropertyNames(obj);

    for (const name of propNames) {
        const value = (obj as any)[name];

        // Если значение - объект и не null, замораживаем рекурсивно
        if (value && typeof value === "object") {
            deepFreeze(value);
        }
    }

    return Object.freeze(obj) as DeepReadonly<T>;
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
