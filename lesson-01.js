const customerName = "Alex";
const orderPrice = 1000;
const commissionRate = 0.15;
let isPaid = true;

function commissionAmount(price, commissionRate) {
    return price * commissionRate;
}

function calculateProfit(price, commission) {
    return price - commission;
}

if (isPaid === true) {
    console.log("Customer Name:", customerName);
    console.log("Order Price:", orderPrice);
    console.log("Commission Rate:", commissionRate*100 + "%");
    console.log("Commission Amount:", commissionAmount(orderPrice, commissionRate));
    console.log("Profit:", calculateProfit(orderPrice, commissionAmount(orderPrice, commissionRate)));
    console.log("Paid Status:", isPaid);
}