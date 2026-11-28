const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categoryInput = document.getElementById("expense-category");
const expenseList = document.getElementById("expense-list");
const totalAmountEl = document.getElementById("total-amount");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveAndRender() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
}

function renderExpenses() {
  expenseList.innerHTML = "";
  let total = 0;

  expenses.forEach((item, index) => {
    total += Number(item.amount);

    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong> (${item.category}) - ₹${item.amount}
      </div>
      <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
    `;
    expenseList.appendChild(li);
  });

  totalAmountEl.textContent = "₹" + total;
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveAndRender();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newExpense = {
    name: nameInput.value.trim(),
    amount: Number(amountInput.value),
    category: categoryInput.value,
  };

  expenses.push(newExpense);
  saveAndRender();

  form.reset();
  nameInput.focus();
});

renderExpenses();