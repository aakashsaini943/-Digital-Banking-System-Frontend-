let balance = 10000;

const balanceEl = document.getElementById("balance");
const messageEl = document.getElementById("message");
const historyEl = document.getElementById("transactions");

function updateBalance() {
  balanceEl.innerText = balance;
}

function showMessage(msg, color) {
  messageEl.innerText = msg;
  messageEl.style.color = color;
}

function addTransaction(type, amount) {
  const li = document.createElement("li");
  const time = new Date().toLocaleString();
  li.innerText = `${type} ₹${amount} • ${time}`;
  historyEl.prepend(li);
}

function deposit() {
  const amount = Number(document.getElementById("amount").value);

  if (!amount || amount <= 0) {
    showMessage("Enter a valid amount", "#f59e0b");
    return;
  }

  balance += amount;
  updateBalance();
  addTransaction("Deposit", amount);
  showMessage("Amount deposited successfully", "#22c55e");
}

function withdraw() {
  const amount = Number(document.getElementById("amount").value);

  if (!amount || amount <= 0) {
    showMessage("Enter a valid amount", "#f59e0b");
    return;
  }

  if (amount > balance) {
    showMessage("Insufficient balance", "#ef4444");
    return;
  }

  balance -= amount;
  updateBalance();
  addTransaction("Withdraw", amount);
  showMessage("Withdrawal successful", "#22c55e");
}
