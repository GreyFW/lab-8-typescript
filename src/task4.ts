// УСЛОВИЕ: 
// Иммутабельные операции: 
// напишите функции addTag, removeTag, mergeTags
// которые работают с массивом строк без мутаций исходника.
// Продемонстрируйте использование readonly string[]
// и операторов расширения.

function addTag(tags: readonly string[], newTag: string): readonly string[] {
    return [...tags, newTag];
}

function removeTag(tags: readonly string[], tagToRemove: string): readonly string[] {
    return tags.filter(tag => tag !== tagToRemove);
}

function mergeTags(tags1: readonly string[], tags2: readonly string[]): readonly string[] {
    return [...tags1, ...tags2];
}

// Проверка
const initialTags: readonly string[] = ["news", "code"];
const withNew = addTag(initialTags, "typescript");
const withoutNews = removeTag(withNew, "news");

const additionalTags: readonly string[] = ["Spider-Man", "Arcane"]
const mergingCheck = mergeTags(initialTags, additionalTags);

console.log("Initial:", initialTags); // ["news", "code"]
console.log("Added:", withNew);       // ["news", "code", "typescript"]
console.log("Removed:", withoutNews); // ["code", "typescript"]
console.log("Merged:", mergingCheck); // ["code", "typescript"]
