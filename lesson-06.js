const orders = [
    { customerName: "Alex", orderPrice: 1000, isPaid: true },
    { customerName: "John", orderPrice: 2500, isPaid: false },
    { customerName: "Michael", orderPrice: 750, isPaid: true }
];
let totalRevenue = 0;
let paidOrders = 0;
for (const order of orders) {
    console.log("Customer Name: " + order.customerName);
    console.log("Order Price: " + order.orderPrice);
    totalRevenue += order.orderPrice;
    if (order.isPaid) {
        paidOrders++;
    }
}
console.log("Total Revenue: " + totalRevenue);
console.log("Count of Paid Orders: " + paidOrders);
