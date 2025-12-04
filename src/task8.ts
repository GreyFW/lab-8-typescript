// УСЛОВИЕ:
// Интерфейсы и абстракции: создайте интерфейсы Repository<T>
// и MemoryRepository<T extends { id: string }>
// с методами create, findById, update, delete.
// Используйте Partial<T> в update.
// Покройте примером с сущностью Book.

interface Repository<T> {
    create(item: T): void;
    findById(id: string): T | undefined;
    update(id: string, item: Partial<T>): void;
    delete(id: string): void;
}

class MemoryRepository<T extends { id: string }> implements Repository<T> {
    private storage: Map<string, T> = new Map();

    create(item: T): void {
        if (this.storage.has(item.id)) {
            throw new Error(`Item with id ${item.id} already exists`);
        }
        this.storage.set(item.id, item);
    }

    findById(id: string): T | undefined {
        return this.storage.get(id);
    }

    update(id: string, updates: Partial<T>): void {
        const item = this.storage.get(id);
        if (!item) {
            throw new Error(`Item with id ${id} not found`);
        }
        const updatedItem = { ...item, ...updates };
        this.storage.set(id, updatedItem);
    }

    delete(id: string): void {
        this.storage.delete(id);
    }
}

// Пример с Book
type Book = { 
    id:  string;
    title: string;
    author: string;
    year: number
};

const bookRepo = new MemoryRepository<Book>();
bookRepo.create({ 
    id:"1",
    title: "TypeScript Handbook",
    author: "Microsoft",
    year: 2020 
});

console.log("Find:", bookRepo.findById("1"));

bookRepo.update("1", { year: 2023 });
console.log("Updated:", bookRepo.findById("1"));

bookRepo.delete("1");
console.log("Deleted:", bookRepo.findById("1")); // Deleted: undefined
