const orders = [
    {
        customerName: "Alex",
        orderPrice: 1000,
        isPaid: true
    },
    {
        customerName: "John",
        orderPrice: 2500,
        isPaid: false
    },
    {
        customerName: "Michael",
        orderPrice: 750,
        isPaid: true
    }
];
console.log(orders);
console.log("Customer Name of Order 1: " + orders[0].customerName);
console.log("Order Price of Order 2: " + orders[1].orderPrice);
console.log("Is Paid of Order 3: " + orders[2].isPaid);
orders[1].isPaid = true;
console.log("Order count: " + orders.length);