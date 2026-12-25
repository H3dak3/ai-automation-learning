const processedOrders = new Set();
const http = require("http");
const server = http.createServer((req, res) => {
    console.log("Request received");
    console.log("Method:", req.method);
    console.log("URL:", req.url);

    if (req.method === "POST") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);

                if (!Number.isFinite(data.orderId) || !(typeof data.customer === "string" && data.customer.trim() !== "") || !(Number.isFinite(data.amount) && data.amount > 0) || !(data.status==="paid" || data.status==="pending")) {
                    throw new Error("Invalid order data");
                }
                if (processedOrders.has(data.orderId)) {
                    res.writeHead(200, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "Order already processed" }));
                    return;
                } else {
                    processedOrders.add(data.orderId);
                }   
                console.log("order ID:", data.orderId);
                console.log("Customer:", data.customer);
                console.log("Amount:", data.amount);
                console.log('Status:', data.status);
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Webhook received" }));
            }
            catch (error) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Invalid order data" }));
            }
        });

    } else {
        res.writeHead(405, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Method Not Allowed" }));
    }
});

server.listen(3000, () => {
    console.log("Webhook server running on port 3000");
});

// Logging feature branch