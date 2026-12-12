# UrbanMove Blockchain

## Project Overview

I developed a Blockchain-based taxi booking
and payment prototype for UrbanMove Taxi Services.

My goal was to explore how Blockchain technology
can improve taxi booking and payment processes.

The prototype uses a Solidity smart contract that holds
the passenger's fare in escrow, releases it to the assigned
driver when the journey is completed, or returns it to the
passenger after a 24-hour timeout.

## Project Objectives

- I researched how Blockchain can support taxi services.
- I designed and developed a smart contract using Solidity.
- I implemented taxi booking, payment and refund functionality.
- I tested the contract on a local Ganache blockchain.
- I evaluated security, privacy and legal requirements.

## Smart Contract

The `UrbanMoveBooking` contract is stored in
`contracts/UrbanMoveBooking.sol`.

| Function            | Caller             | Behaviour                                                                   |
| ------------------- | ------------------ | --------------------------------------------------------------------------- |
| `createBooking()`   | Passenger          | Creates a booking and holds the fare in the contract. Status: `PENDING`.    |
| `completeBooking()` | Assigned driver    | Completes the booking within 24 hours and transfers the fare to the driver. |
| `requestRefund()`   | Original passenger | Returns the fare after the 24-hour timeout if the booking is still pending. |

A booking can only move from `PENDING` to `COMPLETED` or `REFUNDED`.
Both final states cannot be processed again.

The contract uses `require()` checks, `msg.sender` access control
and the Checks-Effects-Interactions pattern. It stores only wallet
addresses, fare, timestamp and status. It does not store names,
phone numbers or GPS data.

## Technologies

| Technology      | Version | Purpose                                  |
| --------------- | ------- | ---------------------------------------- |
| Solidity        | ^0.8.20 | Smart contract language                  |
| Remix IDE       | -       | Manual compilation, deployment and tests |
| Ganache         | 7.9.2   | Local Ethereum blockchain                |
| Node.js         | 24      | Test runtime                             |
| solc (npm)      | 0.8.39  | Contract compilation in the test suite   |
| Mocha and Chai  | 12 / 6  | Automated testing                        |
| Ethers.js       | 6       | Contract interaction in tests            |
| PlantUML        | -       | Q3 diagram                               |

## Project Structure

| Directory     | Purpose                                                    |
| ------------- | ---------------------------------------------------------- |
| contracts/    | Solidity smart contract.                                   |
| tests/        | Automated test suite and compilation script.               |
| evidence/     | Screenshots from manual testing in Remix and Ganache.      |
| docs/         | Technical decisions, research, diagrams and test results.  |
| poster/       | Academic poster.                                           |
| report/       | Reserved for the academic report.                          |
| scripts/      | Reserved for automation scripts.                           |

### Documentation

| Document                                                     | Content                                             |
| ------------------------------------------------------------ | --------------------------------------------------- |
| `docs/research/q1-blockchain-purpose.md`                     | Q1: Blockchain purpose, applications and implications |
| `docs/research/q2-blockchain-features.md`                    | Q2: Immutability, transparency and decentralisation |
| `docs/research/q2-smart-contract-design-principles.md`       | Q2: Szabo's smart contract design principles        |
| `docs/research/q3-passenger-satisfaction.md`                 | Q3: Passenger satisfaction, privacy and regulation  |
| `docs/diagrams/q3-passenger-satisfaction.*`                  | Q3 diagram (PlantUML source, PNG and SVG)           |
| `docs/decisions/`                                            | Architecture decision records 0001 to 0004          |
| `docs/testing/smart-contract-test-results.md`                | Manual and automated test results                   |

## Running the Tests

Install the dependencies:

```bash
npm install
```

Compile the contract:

```bash
node tests/compile.js
```

Run the automated test suite:

```bash
npm test
```

Each test compiles the contract and deploys it to a fresh
in-memory Ganache blockchain. Ganache time manipulation
simulates the 24-hour timeout.

For manual testing, I started Ganache locally:

```bash
npx ganache \
  --server.host 127.0.0.1 \
  --server.port 8545 \
  --wallet.totalAccounts 10 \
  --chain.chainId 1337
```

## Test Results

- **Automated:** 12 tests passing.
- **Manual:** 9 scenarios tested in Remix on Ganache.
- The contract balance was 0 ETH after the completion and refund scenarios.

The full results are in `docs/testing/smart-contract-test-results.md`
and the screenshots are in `evidence/screenshots/`.

## Limitations

- The contract cannot verify that a physical journey took place.
- Refunds are not automatic. The passenger must call `requestRefund()`.
- There is no dispute-resolution mechanism or administrator role.
- The contract has not undergone a formal security audit.
- The prototype was only tested on a local Ganache network,
  not on a public blockchain.
- Off-chain encryption and access controls are proposed design
  measures. They are not implemented in the Solidity contract.

## Development Status

The project is complete. The smart contract, automated tests,
manual test evidence, research documentation and academic
poster have been finished.

## Academic Context

Jose Wellington Ribeiro: 2024521
Course: BSc (Hons) in Computing in IT
Year: 3
Module: Distributed Digital Transactions
Assessment: CA2
Institution: CCT College Dublin
