"use strict";
// УСЛОВИЕ:
// Интерфейсы и абстракции: создайте интерфейсы Repository<T>
// и MemoryRepository<T extends { id: string }>
// с методами create, findById, update, delete.
// Используйте Partial<T> в update.
// Покройте примером с сущностью Book.
Object.defineProperty(exports, "__esModule", { value: true });
class MemoryRepository {
    constructor() {
        this.storage = new Map();
    }
    create(item) {
        if (this.storage.has(item.id)) {
            throw new Error(`Item with id ${item.id} already exists`);
        }
        this.storage.set(item.id, item);
    }
    findById(id) {
        return this.storage.get(id);
    }
    update(id, updates) {
        const item = this.storage.get(id);
        if (!item) {
            throw new Error(`Item with id ${id} not found`);
        }
        const updatedItem = { ...item, ...updates };
        this.storage.set(id, updatedItem);
    }
    delete(id) {
        this.storage.delete(id);
    }
}
const bookRepo = new MemoryRepository();
bookRepo.create({
    id: "1",
    title: "TypeScript Handbook",
    author: "Microsoft",
    year: 2020
});
console.log("Find:", bookRepo.findById("1"));
bookRepo.update("1", { year: 2023 });
console.log("Updated:", bookRepo.findById("1"));
bookRepo.delete("1");
console.log("Deleted:", bookRepo.findById("1")); // Deleted: undefined
//# sourceMappingURL=task8.js.map