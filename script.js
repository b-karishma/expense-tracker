let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

function updateUI() {
    let list = document.getElementById("list");
    let total = document.getElementById("total");

    list.innerHTML = "";
    let sum = 0;

    expenses.forEach((exp, index) => {
        sum += exp.amount;

        let li = document.createElement("li");
        li.innerHTML = `
            <strong>₹${exp.amount}</strong> - ${exp.desc}<br>
            <small>${exp.category} | ${exp.date}</small><br>
            <button onclick="editExpense(${index})">Edit</button>
            <button onclick="deleteExpense(${index})">Delete</button>
        `;
        list.appendChild(li);
    });

    total.innerText = sum;
    localStorage.setItem("expenses", JSON.stringify(expenses));

    updateChart();
}

function addExpense() {
    let amount = document.getElementById("amount").value;
    let desc = document.getElementById("desc").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (amount === "" || desc === "" || date === "") {
        alert("Please fill all fields");
        return;
    }

    expenses.push({
        amount: Number(amount),
        desc: desc,
        category: category,
        date: date
    });

    updateUI();

    document.getElementById("amount").value = "";
    document.getElementById("desc").value = "";
    document.getElementById("date").value = "";
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    updateUI();
}

function editExpense(index) {
    let exp = expenses[index];

    document.getElementById("amount").value = exp.amount;
    document.getElementById("desc").value = exp.desc;
    document.getElementById("category").value = exp.category;
    document.getElementById("date").value = exp.date;

    expenses.splice(index, 1);
    updateUI();
}

function updateChart() {
    let categories = {
        Food: 0,
        Travel: 0,
        Shopping: 0,
        Other: 0
    };

    expenses.forEach(exp => {
        categories[exp.category] += exp.amount;
    });

    let data = Object.values(categories);

    if (chart) {
        chart.destroy();
    }

    let ctx = document.getElementById("chart").getContext("2d");

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: Object.keys(categories),
            datasets: [{
                data: data
            }]
        }
    });
}

updateUI();