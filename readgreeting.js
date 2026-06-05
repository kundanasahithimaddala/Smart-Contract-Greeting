import { ethers } from "ethers";

async function main() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const abi = [
    "function getGreeting() view returns (string)"
  ];

  const contract = new ethers.Contract(contractAddress, abi, provider);

  const greeting = await contract.getGreeting();

  console.log("Greeting:", greeting);
}

main().catch(console.error);