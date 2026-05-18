import { useState } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, text: "Salary", amount: 3000 },
    { id: 2, text: "Groceries", amount: -200 },
    { id: 3, text: "Freelance Work", amount: 1200 },
    { id: 4, text: "Netflix", amount: -15 },
  ]);

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const income = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expenses = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

  const balance = income - expenses;

  const addTransaction = () => {
    if (text.trim() === "" || amount.trim() === "") {
      alert("Please enter a transaction name and amount.");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      text: text,
      amount: Number(amount),
    };

    setTransactions([newTransaction, ...transactions]);
    setText("");
    setAmount("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1>💰 Personal Finance Tracker</h1>
      <p>Track your expenses and income easily.</p>

      <div style={cardsContainer}>
        <div style={cardStyle}>
          <h2>💵 Balance</h2>
          <h1>${balance}</h1>
        </div>

        <div style={cardStyle}>
          <h2>📈 Income</h2>
          <h1>${income}</h1>
        </div>

        <div style={cardStyle}>
          <h2>📉 Expenses</h2>
          <h1>${expenses}</h1>
        </div>
      </div>

      <div style={formStyle}>
        <h2>Add Transaction</h2>

        <input
          style={inputStyle}
          type="text"
          placeholder="Transaction Name"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          style={inputStyle}
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button style={buttonStyle} onClick={addTransaction}>
          Add Transaction
        </button>
      </div>

      <div style={listStyle}>
        <h2>Recent Transactions</h2>

        {transactions.map((transaction) => (
          <div key={transaction.id} style={transactionStyle}>
            <span>{transaction.text}</span>

            <span
              style={{
                color: transaction.amount > 0 ? "#22c55e" : "#ef4444",
                fontWeight: "bold",
              }}
            >
              {transaction.amount > 0 ? "+" : ""}
              ${transaction.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const cardsContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  marginTop: "40px",
  flexWrap: "wrap",
};

const cardStyle = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "16px",
  width: "230px",
};

const formStyle = {
  marginTop: "40px",
  background: "#1e293b",
  padding: "20px",
  borderRadius: "16px",
  maxWidth: "500px",
  marginInline: "auto",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "10px",
  border: "none",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "#22c55e",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

const listStyle = {
  marginTop: "40px",
  maxWidth: "600px",
  marginInline: "auto",
  textAlign: "left",
};

const transactionStyle = {
  background: "#1e293b",
  padding: "15px",
  borderRadius: "12px",
  marginBottom: "10px",
  display: "flex",
  justifyContent: "space-between",
};

export default App;