const url = "https://jsonplaceholder.typicode.com/users";
const username = "Bret";
const userId = 1;

const params = new URLSearchParams({
    username: username,
    id: userId
});

console.log(params.toString());

async function getUser() {
    try {
        const response = await fetch(`${url}?${params}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
            const users = await response.json();
            console.log("count of Users:", users.length);
            for (const user of users) {
                console.log("username:", user.username);
            }
    } catch (error) {
        console.error("Error fetching users:", error.message);
    }
}

getUser();