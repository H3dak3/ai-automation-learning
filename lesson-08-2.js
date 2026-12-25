const customer = {
    id: 15,
    name: "Alex",
    age: 30,
    isActive: true,
    email: undefined,
    balance: null,
    tags: ["VIP", "Regular"]
};

const jsonCustomer = JSON.stringify(customer);
console.log("JSON Customer:", jsonCustomer);
const parsedCustomer = JSON.parse(jsonCustomer);
console.log("name of Parsed Customer:", parsedCustomer.name);
console.log("balance of Parsed Customer:", parsedCustomer.balance);
console.log("tags of Parsed Customer:", parsedCustomer.tags);
if ("email" in parsedCustomer) {
console.log("email of Parsed Customer:", parsedCustomer.email);
}
