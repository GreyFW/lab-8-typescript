"use strict";
// УСЛОВИЕ:
// Псевдонимы типов и защитники типов:
// создайте брэндированный тип 
// UserId = string & { readonly brand: unique symbol }
//  и функцию‑сторож isUserId(value: unknown): value is UserId
// которая валидирует строку UUID. 
// Покажите пример использования сторожа с getUserProfile(id: UserId)
Object.defineProperty(exports, "__esModule", { value: true });
// Функция-сторож (Type Guard)
function isUserId(value) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return typeof value === 'string' && uuidRegex.test(value);
}
function getUserProfile(id) {
    console.log(`Fetching profile for user: ${id}`);
}
const validUuid = "550e8400-e29b-41d4-a716-446655440000";
const invalidString = "user-123";
if (isUserId(validUuid)) {
    getUserProfile(validUuid); // тип засчитан как юзер айди
}
else {
    console.log("Invalid UUID format");
}
// getUserProfile(invalidString);
// Ошибка компиляции: Argument of type 'string'
// is not assignable to parameter of type 'UserId'.
//# sourceMappingURL=task3.js.map