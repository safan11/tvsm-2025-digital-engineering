const fetchData = new Promise((resolve, reject) => {
    let success = false;
    if (success) {
        resolve("Data fetched successfully");
    } else {
        reject("Error fetching data");
    }
});

fetchData.then(res => console.log(res))
    .catch(err => console.log(err));