const order ={
    customerName: "John",
    orderPrice: 2500,
    commissionRate: 0.12,
    isPaid: false,
    currensy: "USD"
}
console.log("Customer Name: " + order.customerName);
console.log("Order Price: " + order.orderPrice);
console.log("is Paid: " + order.isPaid);
let commissionAmount = order.orderPrice * order.commissionRate;
console.log("commissionAmount: " + commissionAmount);
let profit = order.orderPrice - commissionAmount;
console.log("profit: " + profit);
order.isPaid = true;
console.log("paid status: " + order.isPaid);