let vehicle = { name: 'jupiter', model: 2022, type: 'scooter' };

console.log(vehicle)
console.log(vehicle.name);

//object destructing
let { name, model, type } = vehicle
console.log(name);
console.log(model);
console.log(type);