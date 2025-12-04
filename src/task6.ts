// УСЛОВИЕ:
// Reduce: 
// создайте тип Invoice = { id: string; amount: number; status: "paid" | "free" }
// и реализуйте функцию  sumByStatus(invoices: Invoice[]): { paid: number; free: number }
// которая суммирует суммы по статусам paid|free
// без мутаций входного массива. 

type Invoice = {
    id: string;
    amount: number;
    status: "paid" | "free";
};

type InvoiceSummary = {
    paid: number;
    free: number;
};

function sumByStatus(invoices: Invoice[]): InvoiceSummary {
    return invoices.reduce(
        (acc, inv) => {
            if (inv.status === "paid") {
                return { ...acc, paid: acc.paid + inv.amount };
            } else {
                return { ...acc, free: acc.free + inv.amount };
            }
        },
        { paid: 0, free: 0 }
    );
}

// Проверка
const data: Invoice[] = [
    { id: "1", amount: 100, status: "paid" },
    { id: "2", amount: 50, status: "free" },
    { id: "3", amount: 200, status: "paid" },
    { id: "4", amount: 0, status: "free" },
];

console.log(sumByStatus(data));
