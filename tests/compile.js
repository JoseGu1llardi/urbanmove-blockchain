const fs = require("fs");
const path = require("path");
const solc = require("solc");

// Reads and compiles the UrbanMoveBooking Solidity contract.
const contractPath = path.join(__dirname, "../contracts/UrbanMoveBooking.sol");
const source = fs.readFileSync(contractPath, "utf8");

const input = {
  language: "Solidity",
  sources: {
    "UrbanMoveBooking.sol": {
      content: source,
    },
  },
  settings: {
    outputSelection: {
      "*": {
        "*": ["abi", "evm.bytecode"],
      },
    },
  },
};

const output = JSON.parse(solc.compile(JSON.stringify(input)));

if (output.errors) {
  const errors = output.errors.filter((error) => error.severity === "error");

  errors.forEach((error) => console.error(error.formattedMessage));

  if (errors.length > 0) {
    process.exit(1);
  }
}

const contract = output.contracts["UrbanMoveBooking.sol"]["UrbanMoveBooking"];

console.log("Compilation successful.");
console.log("ABI entries:", contract.abi.length);
console.log("Bytecode generated:", contract.evm.bytecode.object.length > 0);
