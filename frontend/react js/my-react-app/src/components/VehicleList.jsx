import React from 'react'

const VehicleList = () => {

    const vehicles = [
        { name: "Jupiter", price: 150000, year: 2023, brand: "TVS Motors", category: "Scooter", engine: "110cc", color: "Blue" },
        { name: "Apache RTR 160", price: 120000, year: 2022, brand: "TVS Motors", category: "Motorbike", engine: "160cc", color: "Red" },
        { name: "Apache RTR 200 4V", price: 145000, year: 2023, brand: "TVS Motors", category: "Motorbike", engine: "200cc", color: "Black" },
        { name: "Apache RR 310", price: 270000, year: 2024, brand: "TVS Motors", category: "Sports Bike", engine: "310cc", color: "Red-Black" },
        { name: "Ntorq 125", price: 95000, year: 2024, brand: "TVS Motors", category: "Scooter", engine: "125cc", color: "Yellow" },
        { name: "XL 100", price: 65000, year: 2023, brand: "TVS Motors", category: "Moped", engine: "100cc", color: "Green" },
        { name: "Radeon", price: 72000, year: 2022, brand: "TVS Motors", category: "Commuter Bike", engine: "110cc", color: "Brown" },
        { name: "Sport", price: 60000, year: 2023, brand: "TVS Motors", category: "Commuter Bike", engine: "100cc", color: "Black" },
        { name: "Ronin", price: 180000, year: 2023, brand: "TVS Motors", category: "Cruiser", engine: "225cc", color: "Gray" },
        { name: "iQube Electric", price: 135000, year: 2024, brand: "TVS Motors", category: "Electric Scooter", engine: "Electric", color: "White" }
    ];



    return (
        <div>
            {/** display all vehcile */}

            <h1>Vehicle List</h1>
            {
                vehicles.map((vehicle, index) => (
                    <div key={index} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
                        <h2>{vehicle.name} - {vehicle.brand}</h2>
                        <p>Category: {vehicle.category}</p>
                        <p>Engine: {vehicle.engine}</p>
                        <p>Color: {vehicle.color}</p>
                        <p>Year: {vehicle.year}</p>
                        <p>Price: ₹{vehicle.price.toLocaleString()}</p>
                    </div>
                ))
            }

            {/** display in table format with bootstrap style */}
            <h1>Vehicle List - Table Format</h1>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Brand</th>
                        <th>Category</th>
                        <th>Engine</th>
                        <th>Color</th>
                        <th>Year</th>
                        <th>Price (₹)</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        vehicles.map((vehicle, index) => (
                            <tr key={index}>
                                <td>{vehicle.name}</td>
                                <td>{vehicle.brand}</td>
                                <td>{vehicle.category}</td>
                                <td>{vehicle.engine}</td>
                                <td>{vehicle.color}</td>
                                <td>{vehicle.year}</td>
                                <td>{vehicle.price.toLocaleString()}</td>
                            </tr>
                        ))
                    }

                </tbody>
            </table>

            {/** display only just print in p tag with basic style */}
            <h1>Vehicle List - Simple Format</h1>
            {
                vehicles.map((vehicle, index) => (
                    <p key={index} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>

                        {vehicle.name} ({vehicle.brand}) - {vehicle.category}, {vehicle.engine}, {vehicle.color}, {vehicle.year}, ₹{vehicle.price.toLocaleString()}

                    </p>
                ))
            }


            {/** filter vehilce based on category and display in p */}
            <h1>Filtered Vehicle List - Scooters</h1>
            {
                vehicles.filter(vehicle => vehicle.category === "Scooter").map((vehicle, index) => (
                    <p key={index} style={{ border: '1px solid gray', margin: '10px', padding: '10px', backgroundColor: '#f0f0f0' }}>
                        {vehicle.name} ({vehicle.brand}) - {vehicle.category}, {vehicle.engine}, {vehicle.color}, {vehicle.year}, ₹{vehicle.price.toLocaleString()}
                    </p>
                ))
            }




        </div>
    )
}

export default VehicleList