import React, { useState } from "react";
import { ethers } from "ethers";
import "./App.css";
import { CONTRACT_ADDRESS, ABI } from "./contract";

function App() {

  const [account, setAccount] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setAccount(accounts[0]);
  }

  async function sendGreeting() {
    try {
      setStatus("Transaction Processing...");

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        signer
      );

      const tx = await contract.addGreeting(message);

      await tx.wait();

      setStatus("Greeting Added Successfully");
      setMessage("");
    } catch (error) {
      console.log(error);
      setStatus("Transaction Failed");
    }
  }

  return (
    <div className="container">
      <h1>Smart Contract Greeting</h1>

      <button onClick={connectWallet}>
        {account ? "Wallet Connected" : "Connect Wallet"}
      </button>

      <input
        type="text"
        placeholder="Enter Greeting"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendGreeting}>Send Greeting</button>

      <p>{status}</p>
    </div>
  );
}

export default App;