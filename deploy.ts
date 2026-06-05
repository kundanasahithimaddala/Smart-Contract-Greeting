import { network } from "hardhat";
import GreetingModule from "../ignition/modules/Greeting";

async function main() {
  console.log("Greeting contract deployment script ready");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});