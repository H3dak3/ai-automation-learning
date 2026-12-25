const url = "https://jsonplaceholder.typicode.com/posts/1";
const updateTitle = {
    title: "Updated Title"
};

async function updatePost() {
    try {
        const response = await fetch(url, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updateTitle)
        });
        if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`);
          } 
        const responseJson = await response.json();   
        console.log(`HTTP response status: ${response.status}`);
        console.log('Updated Title:', responseJson.title);
    } catch (error) {
        console.error("Error:", error.message);
    }
}

updatePost();

async function deletePost() {
    try {
        const response = await fetch(url, {
            method: "DELETE"
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        } 
        console.log(`HTTP response status: ${response.status}`);
        console.log('Post deleted successfully.');
    } catch (error) {
        console.error("Error:", error.message);
    }
}

deletePost();