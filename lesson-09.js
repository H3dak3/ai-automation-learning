const url = "https://jsonplaceholder.typicode.com/users";

async function getUsers() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          } else {
        const users = await response.json();
        console.log("count of Users:", users.length);
        }
    } catch (error) {
        console.error("Error fetching users:", error.message);
    }
}

getUsers();