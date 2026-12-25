async function getData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return await response.json();
}

const initialDelay = 1000;
const maxDelay = 8000;
const attempt = 5;


async function getDataWithRetry(attempt, initialDelay, maxDelay) {
    for (let i = 0; i < attempt; i++) {

        try {
            const data = await getData();
            console.log("data:", data);
            return data;
        }
        catch (error) {
            if (i === attempt - 1) {
                console.error("Error fetching data:", error.message);
                throw error;
            }
            const delay = Math.min(
                initialDelay * 2 ** i,
                maxDelay
            );
            const jitter = Math.random() * 1000;
            const actualDelay = delay + jitter;

            console.log(`Waiting ${actualDelay.toFixed(0)} ms...`);
            await sleep(actualDelay);
        }
    }
}

getDataWithRetry(attempt, initialDelay, maxDelay).catch(error => {
    console.error("Final error:", error.message);
});