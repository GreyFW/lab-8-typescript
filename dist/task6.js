"use strict";
// УСЛОВИЕ:
// Reduce: 
// создайте тип Invoice = { id: string; amount: number; status: "paid" | "free" }
// и реализуйте функцию  sumByStatus(invoices: Invoice[]): { paid: number; free: number }
// которая суммирует суммы по статусам paid|free
// без мутаций входного массива. 
Object.defineProperty(exports, "__esModule", { value: true });
function sumByStatus(invoices) {
    return invoices.reduce((acc, inv) => {
        if (inv.status === "paid") {
            return { ...acc, paid: acc.paid + inv.amount };
        }
        else {
            return { ...acc, free: acc.free + inv.amount };
        }
    }, { paid: 0, free: 0 });
}
// Проверка
const data = [
    { id: "1", amount: 100, status: "paid" },
    { id: "2", amount: 50, status: "free" },
    { id: "3", amount: 200, status: "paid" },
    { id: "4", amount: 0, status: "free" },
];
console.log(sumByStatus(data));
//# sourceMappingURL=task6.js.map