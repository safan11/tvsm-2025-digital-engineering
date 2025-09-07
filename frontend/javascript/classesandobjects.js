class employee
{
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    display() {
        console.log(this.id);
        console.log(this.name);
        console.log(this.salary);
    }

}

let obj = new employee(100, "John", 50000);
obj.display();