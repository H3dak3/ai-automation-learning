const order = {
    id: 501,
    customerName: "David",
    orderPrice: 3500,
    isPaid: false,
    currency: "UAH"
};

const jsonOrder = JSON.stringify(order);
console.log("JSON Order:", jsonOrder);
console.log("Type of JSON Order:", typeof jsonOrder);
const parsedOrder = JSON.parse(jsonOrder);
console.log("Parsed Order:", parsedOrder);
console.log("customerName of Parsed Order:", parsedOrder.customerName);
console.log("type of Parsed Order:", typeof parsedOrder);