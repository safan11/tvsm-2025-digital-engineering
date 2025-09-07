function demo() {
    console.log("line 1");

    new Promise((resolve, reject) => {
        console.log("inside promise---line 2");
        setTimeout(() => {
            console.log("inside setTimeout--- line 2");
        }, 4000);
        resolve("done");
    });

    console.log("line 3");
    console.log("line 4");
    console.log("line 5");
}

demo();
