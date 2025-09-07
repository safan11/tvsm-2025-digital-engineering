async function demo() {
    console.log("line 1");

    await new Promise(resolve => {
        setTimeout(() => {
            console.log("promise resolved---line 2");
            resolve();
        }, 7000);
    });

    console.log("line 3");
    console.log("line 4");
    console.log("line 5");
}

demo();
