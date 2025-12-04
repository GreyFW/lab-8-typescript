"use strict";
// УСЛОВИЕ: 
// Иммутабельные операции: 
// напишите функции addTag, removeTag, mergeTags
// которые работают с массивом строк без мутаций исходника.
// Продемонстрируйте использование readonly string[]
// и операторов расширения.
Object.defineProperty(exports, "__esModule", { value: true });
function addTag(tags, newTag) {
    return [...tags, newTag];
}
function removeTag(tags, tagToRemove) {
    return tags.filter(tag => tag !== tagToRemove);
}
function mergeTags(tags1, tags2) {
    return [...tags1, ...tags2];
}
// Проверка
const initialTags = ["news", "code"];
const withNew = addTag(initialTags, "typescript");
const withoutNews = removeTag(withNew, "news");
const additionalTags = ["Spider-Man", "Arcane"];
const mergingCheck = mergeTags(initialTags, additionalTags);
console.log("Initial:", initialTags); // ["news", "code"]
console.log("Added:", withNew); // ["news", "code", "typescript"]
console.log("Removed:", withoutNews); // ["code", "typescript"]
console.log("Merged:", mergingCheck); // ["code", "typescript"]
//# sourceMappingURL=task4.js.map