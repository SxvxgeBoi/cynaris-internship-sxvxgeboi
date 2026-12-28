
const expenseForm = document.querySelector("#expenseForm");
const expenseTitle = document.querySelector("#expenseTitle");
const expenseAmount = document.querySelector("#expenseAmount");
const expenseCategory = document.querySelector("#expenseCategory");
const expenseDate = document.querySelector("#expenseDate");
const expenseList = document.querySelector("#expenseList");
const categoryFilter = document.querySelector("#categoryFilter");
const clearAllButton = document.querySelector("#clearAllButton");

const totalExpenses = document.querySelector("#totalExpenses");
const transactionCount = document.querySelector("#transactionCount");
const averageExpense = document.querySelector("#averageExpense");
const visibleCount = document.querySelector("#visibleCount");
const todayDate = document.querySelector("#todayDate");

let expenses = [];

try {
    const savedExpenses = JSON.parse(
        localStorage.getItem("pennywiseExpenses") || "[]"
    );

    if (Array.isArray(savedExpenses)) {
        expenses = savedExpenses.filter(expense =>
            expense &&
            typeof expense.id === "string" &&
            typeof expense.title === "string" &&
            Number.isFinite(expense.amount) &&
            expense.amount > 0 &&
            typeof expense.category === "string" &&
            typeof expense.date === "string"
        );
    }
} catch (error) {
    console.error("Could not load saved expenses:", error);
}

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
});

function formatCurrency(amount) {
    return currencyFormatter.format(amount);
}

function saveExpenses() {
    try {
        localStorage.setItem(
            "pennywiseExpenses",
            JSON.stringify(expenses)
        );
    } catch (error) {
        alert("Unable to save expenses. Browser storage may be unavailable or full.");
        console.error("Storage error:", error);
    }
}

function updateSummary() {
    const total = expenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    const count = expenses.length;
    const average = count > 0 ? total / count : 0;

    totalExpenses.textContent = formatCurrency(total);
    transactionCount.textContent = count;
    averageExpense.textContent = formatCurrency(average);
}

function createExpenseElement(expense) {
    const item = document.createElement("article");
    item.classList.add("expense-item");

    const info = document.createElement("div");
    info.classList.add("expense-info");

    const title = document.createElement("h3");
    title.textContent = expense.title;

    const meta = document.createElement("p");
    meta.classList.add("expense-meta");
    meta.textContent = `${expense.category} · ${expense.date}`;

    info.appendChild(title);
    info.appendChild(meta);

    const rightSection = document.createElement("div");
    rightSection.classList.add("expense-right");

    const amount = document.createElement("span");
    amount.classList.add("expense-amount");
    amount.textContent = formatCurrency(expense.amount);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-button");
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = expense.id;
    deleteButton.setAttribute(
        "aria-label",
        `Delete expense ${expense.title}`
    );

    rightSection.appendChild(amount);
    rightSection.appendChild(deleteButton);

    item.appendChild(info);
    item.appendChild(rightSection);

    return item;
}

function renderExpenses() {
    expenseList.innerHTML = "";

    const selectedCategory = categoryFilter.value;

    const filteredExpenses = expenses.filter(expense =>
        selectedCategory === "All" ||
        expense.category === selectedCategory
    );

    filteredExpenses.sort((a, b) =>
        b.date.localeCompare(a.date) || b.id.localeCompare(a.id)
    );

    if (filteredExpenses.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.classList.add("empty-state");
        emptyMessage.textContent = expenses.length === 0
            ? "No expenses recorded yet. Add your first expense!"
            : "No expenses found in this category.";

        expenseList.appendChild(emptyMessage);
    } else {
        filteredExpenses.forEach(expense => {
            expenseList.appendChild(createExpenseElement(expense));
        });
    }

    visibleCount.textContent =
        `Showing ${filteredExpenses.length} of ${expenses.length} transactions`;

    updateSummary();
}

function addExpense(event) {
    event.preventDefault();

    const title = expenseTitle.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    const date = expenseDate.value;

    if (!title || !Number.isFinite(amount) || amount <= 0 || !date) {
        alert("Please enter a valid expense name, amount, and date.");
        return;
    }

    if (amount > 1000000000) {
        alert("Please enter a smaller amount.");
        return;
    }

    const newExpense = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        title,
        amount,
        category,
        date
    };

    expenses.push(newExpense);

    saveExpenses();
    renderExpenses();

    expenseForm.reset();
    expenseDate.value = getLocalDate();
    expenseTitle.focus();
}

function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);

    saveExpenses();
    renderExpenses();
}

function clearExpenses() {
    if (expenses.length === 0) {
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to delete all expenses?"
    );

    if (!confirmed) {
        return;
    }

    expenses = [];

    saveExpenses();
    renderExpenses();
}

// Event delegation handles delete buttons created dynamically.
expenseList.addEventListener("click", event => {
    const deleteButton = event.target.closest(
        'button[data-action="delete"]'
    );

    if (!deleteButton || !expenseList.contains(deleteButton)) {
        return;
    }

    deleteExpense(deleteButton.dataset.id);
});

function getLocalDate() {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;

    return new Date(now.getTime() - offset)
        .toISOString()
        .slice(0, 10);
}

expenseForm.addEventListener("submit", addExpense);

categoryFilter.addEventListener("change", renderExpenses);

clearAllButton.addEventListener("click", clearExpenses);

todayDate.textContent = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

expenseDate.value = getLocalDate();

renderExpenses();
