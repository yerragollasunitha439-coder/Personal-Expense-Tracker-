let expenses = JSON.parse(
    localStorage.getItem("expenses") || "[]"
);

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function displayExpenses() {
    const list = document.getElementById("expenseList");
    const total = document.getElementById("total");
    list.innerHTML = "";

    let sum = 0;

    expenses.forEach((expense, index) => {
        sum += expense.amount;

        const li = document.createElement("li");
        const details = document.createElement("span");
        details.textContent =
            `${expense.name} - ${expense.category}: ₹${expense.amount}`;

        const btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.className = "delete-btn";
        btn.onclick = () => deleteExpense(index);

        li.appendChild(details);
        li.appendChild(btn);
        list.appendChild(li);
    });

    total.textContent = "₹" + sum.toFixed(2);
}

function addExpense() {
    const name = document.getElementById("name").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if (!name || !Number.isFinite(amount) || amount <= 0 || !category) {
        alert("Please enter valid expense details!");
        return;
    }

    expenses.push({ name, amount, category });
    saveExpenses();
    displayExpenses();

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveExpenses();
    displayExpenses();
}

displayExpenses();
