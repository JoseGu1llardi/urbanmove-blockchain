# Q2 — Smart Contract Design Principles

## 1. Observability

### Definition

Observability allows the parties involved in a smart contract to monitor whether contractual obligations are being fulfilled (Szabo, 1996). In the UrbanMove prototype, the public `bookings` mapping stores information such as the passenger address, driver address, fare, creation timestamp and booking status. Anyone can inspect this information because the mapping is public. However, the blockchain cannot independently verify whether a physical taxi journey has actually taken place. The completion of a journey still depends on the assigned driver calling the `completeBooking()` function.

### Application to the UrbanMove Prototype

In the UrbanMove smart contract:

- The booking information can be inspected by anyone because the `bookings` mapping is public.
- Each booking stores the passenger address, driver address, fare, creation timestamp and current status.
- The booking status indicates whether the booking is `PENDING`, `COMPLETED` or `REFUNDED`.

The public mapping makes the information recorded by the contract available for inspection.

### Limitation

The contract makes the recorded digital booking state observable, but it cannot directly observe or prove that a physical taxi journey took place. The completion process still depends on the assigned driver calling `completeBooking()`.

This means that observability of the on-chain record is not the same as independent verification of the real-world journey.

### Relevant Contract Elements

| Contract Element    | Contribution                                                              |
| ------------------- | ------------------------------------------------------------------------- |
| `bookings`          | Allows the stored booking information to be queried.                      |
| `BookingStatus`     | Identifies the current state of a booking.                                |
| `completeBooking()` | Records the driver's confirmation that the booking is completed.          |
| `requestRefund()`   | Records a refund after the defined timeout, if the passenger requests it. |

### Working Paragraph

Observability allows the parties involved in a smart contract to monitor whether contractual obligations are being fulfilled (Szabo, 1996). In the UrbanMove prototype, the public booking mapping stores information such as the passenger address, driver address, fare, creation timestamp and booking status. This allows the parties to inspect the state recorded for a booking. However, the blockchain cannot independently verify whether a physical taxi journey has actually taken place. The completion of a journey still depends on the assigned driver calling the `completeBooking()` function.

## 2. Verifiability

### Definition

Verifiability allows a party to demonstrate to an arbitrator that a contract has been performed or breached (Szabo, 1996). In the UrbanMove prototype, the `require()` statements validate the conditions for booking creation, journey completion and refunds. The booking status and blockchain transaction history provide evidence of the operations performed. Automated tests also verify whether the contract follows its expected rules. However, these mechanisms cannot independently prove that a physical taxi journey took place. The prototype does not include an external arbitrator or a dispute-resolution mechanism to investigate disagreements between passengers and drivers.

In simple terms, verifiability means that there must be sufficient evidence to demonstrate whether the agreed conditions have been fulfilled or violated.

### Application to the UrbanMove Prototype

In the UrbanMove smart contract:

- The contract uses `require()` statements to validate the conditions for creating, completing and refunding a booking.
- The booking status records whether the transaction is `PENDING`, `COMPLETED` or `REFUNDED`.
- The transaction history on the blockchain provides a record of the operations performed.
- Automated tests verify whether the contract behaves according to its defined rules, including successful payments and rejected transactions.

These mechanisms allow the execution of the smart contract rules to be checked against the expected behaviour.

### Limitation

Although the blockchain provides evidence of the transactions and contract state, it cannot independently prove that the physical taxi journey occurred.

For example, the contract can verify that the assigned driver's address called `completeBooking()` and that the payment was transferred. However, it cannot confirm whether the passenger actually reached the destination.

The current prototype also does not include an independent arbitrator or a dispute-resolution mechanism.

### Relevant Contract Elements

| Contract Element    | Contribution                                                                      |
| ------------------- | --------------------------------------------------------------------------------- |
| `require()`         | Validates the conditions that must be satisfied before an operation can continue. |
| `BookingStatus`     | Provides evidence of the recorded booking state.                                  |
| `completeBooking()` | Records the driver's completion confirmation and transfers the fare.              |
| `requestRefund()`   | Checks the timeout conditions before allowing a refund.                           |
| Automated tests     | Verify whether the contract follows its expected rules under different scenarios. |

### Working Paragraph

Verifiability allows a party to demonstrate to an arbitrator that a contract has been performed or breached (Szabo, 1996). In the UrbanMove prototype, the `require()` statements validate the conditions for creating, completing and refunding a booking. The `BookingStatus` value records whether a booking is pending, completed or refunded, while the blockchain transaction history provides evidence of the operations performed. Automated tests also verify whether the contract follows its expected rules, including successful payments and rejected transactions. However, these mechanisms cannot independently prove that a physical taxi journey took place. The prototype also does not include an independent arbitrator or a dispute-resolution mechanism.

## 3. Privity

### Definition

Privity is the principle that knowledge and control over the contents and performance of a contract should be distributed among the parties only to the extent necessary for its execution (Szabo, 1996).

It also aims to protect contractual information from unnecessary third-party observation or interference. Privacy and confidentiality are important aspects of this principle.

### Application to the UrbanMove Prototype

In the UrbanMove smart contract:

- The contract uses blockchain addresses instead of storing passengers' and drivers' personal names.
- It does not store sensitive passenger information, such as home addresses, phone numbers or GPS location data.
- The booking information is limited to the passenger address, driver address, fare, creation timestamp and booking status.

This reduces the amount of personal information directly stored in the smart contract.

### Limitation

The current prototype uses a public blockchain environment, where the booking information stored in the public mapping can be inspected by anyone.

Although blockchain addresses do not directly reveal a person's real identity, they are pseudonymous rather than fully anonymous. Transaction history and payment patterns may allow someone to link an address to an individual.

Therefore, the current implementation does not provide complete confidentiality or privacy.

A production system would need additional privacy measures, such as keeping personal information off-chain and storing only the minimum information required on the blockchain.

### Relevant Contract Elements

| Contract Element | Contribution                                                                  |
| ---------------- | ----------------------------------------------------------------------------- |
| `Booking` struct | Stores only the information required to manage a booking.                     |
| `passenger`      | Uses a blockchain address instead of a passenger's real name.                 |
| `driver`         | Uses a blockchain address instead of storing personal identity details.       |
| `bookings`       | Makes booking information publicly accessible, creating a privacy limitation. |

### Working Paragraph

Privity is the principle that knowledge and control over a contract should be distributed only among the parties who need this information to perform the agreement (Szabo, 1996). In the UrbanMove prototype, blockchain addresses are used instead of storing passengers' and drivers' personal names. The contract also avoids storing sensitive information such as phone numbers and GPS locations. However, the public booking mapping allows anyone to inspect the recorded booking information. Blockchain addresses are pseudonymous rather than fully anonymous, meaning that transaction patterns may potentially be linked to real identities. Therefore, additional privacy measures would be required before using this system in a real taxi service.

## 4. Enforceability

### Definition

Enforceability is the objective of making contractual obligations effective while minimising the need for external enforcement (Szabo, 1996).

Smart contracts can support this objective through automated execution, built-in incentives, self-enforcing protocols and verifiable records.

### Application to the UrbanMove Prototype

In the UrbanMove smart contract:

- The passenger sends the fare when creating a booking.
- The contract holds the payment while the booking is pending.
- Only the assigned driver can call `completeBooking()`.
- When the conditions are satisfied, the contract changes the booking status to `COMPLETED` and transfers the fare to the driver.
- If the driver does not complete the booking within 24 hours, the passenger can call `requestRefund()` to receive the payment back.

These rules automate the payment process and reduce the need for UrbanMove to manually manage each payment.

### Limitation

The smart contract can enforce the rules programmed into its code, but it cannot enforce every aspect of a real-world taxi agreement.

For example:

- The contract cannot independently confirm whether the journey actually happened.
- The refund is not automatic. The passenger must call `requestRefund()` after the timeout.
- The prototype does not include a dispute-resolution mechanism if the passenger and driver disagree.
- The contract does not replace legal procedures or guarantee that every real-world obligation can be enforced.

Therefore, the prototype automates specific booking and payment obligations, but it does not provide complete enforcement of the taxi service agreement.

### Relevant Contract Elements

| Contract Element    | Contribution                                                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `createBooking()`   | Receives and holds the passenger's payment.                                                                                             |
| `completeBooking()` | Allows the assigned driver to complete the booking and receive payment.                                                                 |
| `requestRefund()`   | Allows the passenger to recover the payment after the timeout.                                                                          |
| `require()`         | Prevents operations when the defined conditions are not satisfied.                                                                      |
| `BookingStatus`     | Records the booking state. Together with the `require()` checks, it prevents a booking from being completed or refunded more than once. |

### Working Paragraph

Enforceability aims to make contractual obligations effective while minimising the need for external enforcement (Szabo, 1996). In the UrbanMove prototype, the smart contract automatically holds the passenger's payment when a booking is created. Once the assigned driver calls `completeBooking()` and satisfies the required conditions, the contract releases the payment. If the booking remains pending after 24 hours, the passenger can request a refund through `requestRefund()`. However, the contract cannot independently confirm whether the physical journey took place, and the refund process requires the passenger to initiate the transaction. The prototype therefore automates specific payment obligations but does not provide complete enforcement of the real-world taxi agreement.

## References

Szabo, N. (1996) ‘Smart Contracts: Building Blocks for Digital Markets’, _Extropy_, 16. Available at: https://nakamotoinstitute.org/library/smart-contracts-building-blocks-for-digital-markets/ (Accessed: 4 December 2026).
