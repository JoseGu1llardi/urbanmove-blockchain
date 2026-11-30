const fs = require("fs");
const path = require("path");
const solc = require("solc");
const ganache = require("ganache");
const { ethers } = require("ethers");

// Compiles the contract and prepares a local blockchain for testing.
async function deployContract() {
  const contractPath = path.join(
    __dirname,
    "../../contracts/UrbanMoveBooking.sol",
  );

  const source = fs.readFileSync(contractPath, "utf8");

  const input = {
    language: "Solidity",
    sources: {
      "UrbanMoveBooking.sol": { content: source },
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

  const errors = (output.errors || []).filter(
    (error) => error.severity === "error",
  );

  if (errors.length > 0) {
    throw new Error(errors.map((error) => error.formattedMessage).join("\n"));
  }

  const artifact = output.contracts["UrbanMoveBooking.sol"]["UrbanMoveBooking"];

  // Keeps the Ganache instance available for cleanup after testing.
  const ganacheProvider = ganache.provider();
  const provider = new ethers.BrowserProvider(ganacheProvider);

  const passenger = await provider.getSigner(0);
  const driver = await provider.getSigner(1);

  const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.evm.bytecode.object,
    passenger,
  );

  const contract = await factory.deploy();
  await contract.waitForDeployment();

  return {
    provider,
    ganacheProvider,
    passenger,
    driver,
    contract,
  };
}

module.exports = { deployContract };
