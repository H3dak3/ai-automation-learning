const orders = [
    { id: 1, customerName: "Alex", orderPrice: 1000, isPaid: true },
    { id: 2, customerName: "John", orderPrice: 2500, isPaid: false },
    { id: 3, customerName: "Michael", orderPrice: 750, isPaid: true },
    { id: 4, customerName: "Sarah", orderPrice: 4000, isPaid: true },
    { id: 5, customerName: "David", orderPrice: 1800, isPaid: false }
];

const paidOrders = orders.filter(order => order.isPaid);
const nonPaidOrders = orders.filter(order => !order.isPaid);
const customersWithPaidOrders = paidOrders.map(order => order.customerName);
const SarahOrder = orders.find(order => order.customerName === "Sarah");
const ordersWithCommission = orders.map(order => {
    const commission = 0.15 * order.orderPrice;
    return { ...order, commission };
});
console.log("Paid Orders:", paidOrders);
console.log("Non-Paid Orders:", nonPaidOrders);
console.log("Customers with Paid Orders:", customersWithPaidOrders);
console.log("Sarah's Order:", SarahOrder);
console.log("Orders with Commission:", ordersWithCommission);