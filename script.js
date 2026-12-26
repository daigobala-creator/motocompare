const bikes = [
    {
        name: "Yamaha R15 V4",
        power: "18.4 PS",
        torque: "14.2 Nm",
        mileage: "45 km/l",
        price: "₹1.85 lakh",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600"
    },
    {
        name: "Bajaj Pulsar RS200",
        power: "24.5 PS",
        torque: "18.7 Nm",
        mileage: "35 km/l",
        price: "₹1.75 lakh",
        image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600"
    },
    {
        name: "Bajaj Pulsar NS200",
        power: "24.5 PS",
        torque: "18.7 Nm",
        mileage: "35 km/l",
        price: "₹1.60 lakh",
        image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600"
    },
    {
        name: "Royal Enfield GT 650",
        power: "47 PS",
        torque: "52.3 Nm",
        mileage: "25 km/l",
        price: "₹3.50 lakh",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600"
    }
];

let selectedBikes = [];

const bikeList = document.getElementById("bike-list");
const comparison = document.getElementById("comparison");

function displayBikes(list) {
    bikeList.innerHTML = "";

    list.forEach(bike => {
        const index = bikes.indexOf(bike);
        const selected = selectedBikes.includes(index);

        bikeList.innerHTML += `
            <div class="bike-card">
                <img src="${bike.image}" alt="${bike.name}">
                <div class="bike-info">
                    <h3>${bike.name}</h3>
                    <p>Power: <strong>${bike.power}</strong></p>
                    <p>Torque: ${bike.torque}</p>
                    <p>Mileage: ${bike.mileage}</p>
                    <p>Price: ${bike.price}</p>
                    <button onclick="toggleCompare(${index})">
                        ${selected ? "Remove from Compare" : "Add to Compare"}
                    </button>
                </div>
            </div>
        `;
    });
}

function toggleCompare(index) {
    if (selectedBikes.includes(index)) {
        selectedBikes = selectedBikes.filter(id => id !== index);
    } else {
        if (selectedBikes.length >= 2) {
            alert("You can compare only two bikes!");
            return;
        }
        selectedBikes.push(index);
    }

    displayBikes(filteredBikes);
    showComparison();
}

function showComparison() {
    if (selectedBikes.length === 0) {
        comparison.innerHTML = "<p>No bikes selected yet.</p>";
        return;
    }

    const chosen = selectedBikes.map(id => bikes[id]);

    const rows = [
        ["Power", "power"],
        ["Torque", "torque"],
        ["Mileage", "mileage"],
        ["Price", "price"]
    ];

    comparison.innerHTML = `
        <table class="compare-table">
            <tr>
                <th>Specifications</th>
                ${chosen.map(b => `<th>${b.name}</th>`).join("")}
            </tr>
            ${rows.map(([label, key]) => `
                <tr>
                    <td>${label}</td>
                    ${chosen.map(b => `<td>${b[key]}</td>`).join("")}
                </tr>
            `).join("")}
        </table>
    `;
}

let filteredBikes = bikes;

document.getElementById("search").addEventListener("input", function() {
    filteredBikes = bikes.filter(bike =>
        bike.name.toLowerCase().includes(this.value.toLowerCase())
    );

    displayBikes(filteredBikes);
});

displayBikes(bikes);
showComparison();

