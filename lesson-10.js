const url = "https://jsonplaceholder.typicode.com/users";
const newUser = {
    name: "Alex",
    email: "alex@example.com",
    username: "alex123"
};

async function addUser() {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        });
        if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`);
          } else {
        const user = await response.json();   
        console.log(`HTTP response status: ${response.status}`);
        console.log(`ID of the new user: ${user.id}`);
        console.log(`Name of the new user: ${user.name}`);
        }
    } catch (error) {
        console.error("Error fetching users:", error.message);
    }
}

addUser();