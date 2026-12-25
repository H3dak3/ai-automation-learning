require("dotenv").config();
const token = process.env.API_TOKEN;

if (!token) {
    throw new Error("API_TOKEN is missing!");
}

console.log("Token loaded:", token);

const url = "https://httpbin.org/headers";

const headers = {
    "Authorization": `Bearer ${token}`,
    "Accept": "application/json",
    "X-Custom-App": "MyAutomation"
};

async function getHeaders() {
   try {
        const response = await fetch(url, {
            method: "GET",
            headers: headers
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log("Authorization Header from Response:", data.headers.Authorization);
        console.log("Accept Header from Response:", data.headers.Accept);
        console.log("X-Custom-App Header from Response:", data.headers["X-Custom-App"]);
    } catch (error) {
        console.error("Error fetching headers:", error.message);
    }
}

getHeaders();