const orderPrice = 2500;
const commissionRate = 0.12;
let isPaid = false;
let customerName = "John";

let commissionAmount = orderPrice * commissionRate;


function calculateProfit(orderPrice, commissionAmount) {  
    return orderPrice - commissionAmount;
}


console.log("Order price: " + orderPrice);
console.log("Commission rate: " + commissionRate);
console.log("Commission amount: " + commissionAmount);
console.log("Profit: " + calculateProfit(orderPrice, commissionAmount));