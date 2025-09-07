function fetchData() {
    let state = "pending";  // initial state
    console.log("State:", state); // log immediately

    return new Promise((resolve, reject) => {
        console.log("Fetching data...");

        setTimeout(() => {
            let success = true; // change to false to see the error case

            if (success) {
                state = "fulfilled";
                console.log("State:", state);
                resolve(" Data fetched successfully!");
            } else {
                state = "rejected";
                console.log("State:", state);
                reject(" Failed to fetch data.");
            }
        }, 5000);
    });
}


// Using the Promise
fetchData()
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.error(error);
    })
    .finally(() => {
        console.log("Operation completed.");
    });


//using async await
async function getData() {
    try {
        console.log("Starting async function...");
        const result = await fetchData();  // waits until resolve/reject
        console.log(result);
    } catch (error) {
        console.error(error);
    } finally {
        console.log("Operation completed.");
    }
}

getData();