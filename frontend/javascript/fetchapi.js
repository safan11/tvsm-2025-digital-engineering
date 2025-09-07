fetch('https://jsonplaceholder.typicode.com/todos/1111')
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(json => console.log(json))
    .catch(error => {
        console.error('Fetch error:', error);
    });
