# Q2 - Blockchain Features

## 1. Immutability

Immutability means that information recorded on a blockchain is designed to be difficult to change or remove after it has been confirmed. Each block is cryptographically linked to the previous block. Changing an earlier record would affect the following links and would require the network to accept the change. Therefore, blockchain records are considered tamper-evident and tamper-resistant rather than absolutely impossible to modify (Yaga et al., 2018).

In my UrbanMove prototype, booking information is recorded through blockchain transactions. When a booking is created, the transaction is added to the blockchain history. Later, when the booking status changes from `PENDING` to `COMPLETED` or `REFUNDED`, another transaction updates the contract state. The `bookings` mapping shows the current status, while the transaction history provides a record of the operations that changed it.

This provides a record of booking and payment activity that can help users review what happened during a transaction.

However, immutability also creates a limitation. If incorrect information is recorded, it cannot simply be removed from the blockchain. For this reason, I validate important inputs before creating a booking. The contract checks that the driver's address is not zero, that the driver is not the passenger, and that the payment amount is greater than zero.

## 2. Transparency

Transparency means that blockchain transactions and relevant contract data can be inspected and independently verified by participants who have access to the network. On public blockchains, transaction information is generally visible to anyone. This can improve accountability because users do not need to rely only on a company's private records (Ethereum.org, n.d.).

In my UrbanMove prototype, the `bookings` mapping is public. This allows anyone with access to the blockchain network to inspect booking information, including the passenger address, driver address, fare, creation timestamp and current status.

This can help passengers and drivers verify payment-related information and check whether a booking was completed or refunded.

However, transparency creates privacy risks. Public blockchain addresses are pseudonymous, not necessarily anonymous. Transaction patterns and publicly available information may allow someone to associate an address with a real person (Ethereum.org, n.d.).

To reduce unnecessary exposure, my prototype does not store passenger names, phone numbers or GPS coordinates in the smart contract. However, on a public blockchain, passenger and driver addresses, fare amounts and booking information would be publicly accessible. In my current Ganache environment, this information is available within the local test network rather than a public blockchain.

## 3. Decentralisation

Decentralisation means that a blockchain does not depend on one central organisation to maintain and validate its records. Instead, multiple network participants, known as nodes, maintain and validate the distributed ledger according to shared consensus rules (Yaga et al., 2018).

In a taxi booking system, this could reduce dependence on a single company's private database for recording bookings and payments. Passengers and drivers could interact with a smart contract whose rules are executed by the blockchain network.

For example, the UrbanMove smart contract defines the conditions for creating a booking, completing a journey and requesting a refund. On a suitable public blockchain, network participants would validate transactions and maintain the shared contract state.

However, my current implementation uses Ganache as a local development blockchain. Ganache allows me to deploy and test the smart contract locally, but it does not demonstrate a production decentralised network with independent participants.

Therefore, I consider decentralisation a potential characteristic of a future deployment of UrbanMove, rather than a feature fully demonstrated by my current prototype.

## References

Ethereum.org (n.d.) 'Privacy on Ethereum'. Available at: https://ethereum.org/privacy/ethereum/ (Accessed: 4 December 2026).

Yaga, D., Mell, P., Roby, N. and Scarfone, K. (2018) _Blockchain Technology Overview_. NIST Interagency/Internal Report 8202. National Institute of Standards and Technology. Available at: https://doi.org/10.6028/NIST.IR.8202 (Accessed: 4 December 2026).
