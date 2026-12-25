const url = "https://this-domain-does-not-exist-12345.com";

async function getPost() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const responseJson = await response.json();
        console.log('Title:', responseJson.title);
    } catch (error) {
        if (error.name === "TypeError") {
            console.log("Network error detected");
        } else if (error.name === "Error") {
            console.log("Application or HTTP error detected");
        } else {
            console.log("Unknown error");
        }
    }
}

getPost();


async function getPost() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        if (error.name === "TypeError") {
            console.log("Network error detected");
        } else if (error.name === "Error") {
            console.log("Application or HTTP error detected");
        } else if (error.name === "SyntaxError") {
            console.log("JSON parsing error detected");

        } else {
            console.log("Unknown error");
        }
    }
}

getPost();