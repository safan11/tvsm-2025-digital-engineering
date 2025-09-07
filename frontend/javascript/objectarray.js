let employee = [{ id: 100, name: "John", salary: 50000 },
{ id: 101, name: "Jane", salary: 60000 },
{ id: 102, name: "Doe", salary: 55000 }];

console.log(employee);

console.log(employee[0].id);
console.log(employee[0].name);
console.log(employee[0].salary);

console.log('----');
for (var i = 0; i < employee.length; i++) {
    console.log(employee[i].id);
    console.log(employee[i].name);
    console.log(employee[i].salary);
    console.log('----');
}
