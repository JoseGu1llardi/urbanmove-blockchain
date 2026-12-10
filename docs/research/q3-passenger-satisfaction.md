# Q3 – Passenger Satisfaction, Privacy and Regulatory Compliance

## 1. Diagram Overview

The diagram shows how a blockchain-based taxi service could support passenger satisfaction throughout a booking and journey. It connects the passenger, UrbanMove Taxi Service, privacy and regulatory controls, and the blockchain smart contract.

The diagram represents a proposed service design. It does not mean that every privacy or regulatory control is already implemented in the current Solidity prototype.

## 2. Explanation of Diagram Components

### 2.1 Passenger Booking

The passenger submits a taxi booking request and provides the pickup and destination details needed to arrange the journey. UrbanMove should explain why these details are collected and use them only for appropriate service purposes.

Clear information about the booking and payment process can improve passenger confidence. This supports the GDPR principles of transparency and purpose limitation (European Parliament and Council, 2016, Article 5).

### 2.2 Driver and Vehicle Verification

UrbanMove should verify that the assigned driver and vehicle are properly licensed for Small Public Service Vehicle (SPSV) operation.

In Ireland, An Garda Síochána is responsible for vetting applicants and granting or renewing SPSV driver licences. The National Transport Authority (NTA) is responsible for vehicle licensing. The NTA also administers parts of the driver licensing process and maintains the SPSV driver and vehicle licence register (National Transport Authority, n.d.-a; National Transport Authority, n.d.-b).

This verification can help passengers trust that the service uses properly licensed drivers and vehicles. A blockchain record alone does not prove that a licence is valid. UrbanMove must check reliable and up-to-date licensing information.

### 2.3 Passenger Privacy and Data Minimisation

The service should collect only the personal data necessary to arrange and manage the booking. Pickup and destination details can reveal information about a person's movements, so access should be restricted to people and systems that need the information to provide the service.

The proposed design keeps personal details and precise location information off-chain, in a protected system. The blockchain should contain only the minimum information required to manage booking and payment states. This reduces unnecessary exposure of personal data on a public ledger and supports the GDPR principle of data minimisation (European Parliament and Council, 2016, Article 5).

This is a proposed privacy-aware design, not a feature currently implemented by the prototype. The current contract stores passenger and driver wallet addresses, fare, timestamp and booking status on-chain. Wallet addresses do not directly reveal a person's name, but they should not automatically be considered anonymous. If they can be linked to an identifiable person through other information, they may constitute personal data under the GDPR (European Parliament and Council, 2016, Recital 26).

### 2.4 Data Security

Personal and location data stored off-chain should be protected with appropriate technical and organisational measures, such as encryption, access controls, secure authentication, backups and limited retention.

These measures are consistent with Article 32 of the GDPR, which requires security measures appropriate to the risks involved in processing personal data. The Article includes encryption and pseudonymisation among the measures that may be appropriate (European Parliament and Council, 2016, Article 32).

These controls help reduce the risk of unauthorised access, disclosure, alteration or loss. Blockchain can make recorded transactions difficult to alter, but it does not automatically protect the applications, devices, accounts or off-chain databases connected to it.

### 2.5 Blockchain and Smart Contract

The UrbanMove smart contract creates a booking, holds the passenger's fare and records the booking state. The contract uses a public mapping to expose the current booking details and state through a generated getter function. In the current prototype, the contract runs on a local Ganache network, so access is limited to participants who can connect to that network.

The contract supports two settlement paths:

- If the assigned driver calls `completeBooking()` within 24 hours, the booking changes to `COMPLETED` and the fare is transferred to the driver.
- If the booking remains pending after the 24-hour timeout, the passenger can call `requestRefund()`. The booking changes to `REFUNDED` and the fare is returned to the passenger.

The refund is not automatic. The passenger must submit the refund transaction. The contract also does not independently verify that the physical journey took place. It relies on the assigned driver's completion call and the contract's rules. The prototype records the driver's confirmation of completion, but it does not independently verify the route, GPS location or physical completion of the journey.

These rules can improve payment transparency and reduce uncertainty about how the prototype handles escrowed funds. However, they do not replace complaint handling or dispute resolution.

### 2.6 Legal and Regulatory Compliance

The design should consider the following legal requirements:

- **GDPR:** Article 5 establishes principles including lawfulness, fairness and transparency, purpose limitation, data minimisation, accuracy, storage limitation, integrity and confidentiality, and accountability (European Parliament and Council, 2016, Article 5).
- **Data Protection Act 2018:** This is part of Ireland's data protection legislative framework and operates alongside the GDPR. It gives further effect to the GDPR in Irish law (Ireland, 2018; Data Protection Commission, n.d.).
- **Taxi and SPSV regulation:** The Taxi Regulation Act 2013 and applicable SPSV regulations provide the regulatory framework for small public service vehicles. UrbanMove should ensure that drivers and vehicles meet the relevant licensing requirements (Ireland, 2013; National Transport Authority, 2025).

Blockchain adoption does not itself establish GDPR compliance or taxi regulatory compliance. UrbanMove remains responsible for identifying its legal obligations, selecting an appropriate lawful basis for processing personal data, providing privacy information, limiting data retention and protecting personal data. The lawful basis for processing must be assessed in accordance with Article 6 of the GDPR (European Parliament and Council, 2016, Article 6).

### 2.7 Passenger Satisfaction

The proposed design aims to improve passenger satisfaction through clearer booking and payment records, checks of driver and vehicle licensing, protection of personal information and predictable smart-contract payment rules.

These benefits depend on correct implementation, reliable off-chain systems, accurate licensing checks and an effective process for complaints and disputes. Blockchain can support trust and transparency, but it cannot guarantee passenger safety or satisfaction on its own.

## 3. Relationship Between the Prototype and the Proposed Design

The following table distinguishes the features implemented in the current Solidity prototype from improvements proposed for a more complete taxi service.

| Area                            | Current prototype                                                  | Proposed design                                               |
| ------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------- |
| Booking and payment             | Stores booking details and holds the fare in the contract.         | Retain only the minimum necessary on-chain information.       |
| Passenger privacy               | Wallet addresses are stored on-chain.                              | Keep personal details and precise location data off-chain.    |
| Data security                   | Relies on the blockchain execution environment and contract rules. | Add encryption, access controls and secure off-chain storage. |
| Driver and vehicle verification | Driver address is supplied when a booking is created.              | Check current SPSV driver and vehicle licensing information.  |
| Journey completion              | Assigned driver calls `completeBooking()`.                         | Consider additional evidence and a fair dispute process.      |
| Refund                          | Passenger can request a refund after 24 hours.                     | Explain refund conditions and provide support for disputes.   |

The comparison shows that the prototype demonstrates the booking and payment logic, while privacy controls, licensing verification and dispute handling would require additional components outside the current smart contract.

## 4. References

Data Protection Commission (n.d.) _Data Protection Legislation_. Available at: https://www.dataprotection.ie/en/who-we-are/data-protection-legislation (Accessed: 10 December 2026).

European Parliament and Council (2016) _Regulation (EU) 2016/679 (General Data Protection Regulation)_. Available at: https://eur-lex.europa.eu/eli/reg/2016/679/ (Accessed: 10 December 2026).

Ireland (2013) _Taxi Regulation Act 2013_. Available at: https://www.irishstatutebook.ie/eli/isbc/2013_37.html (Accessed: 10 December 2026).

Ireland (2018) _Data Protection Act 2018_. Available at: https://www.irishstatutebook.ie/eli/isbc/2018_7.html (Accessed: 10 December 2026).

National Transport Authority (n.d.-a) _Driver Licensing_. Available at: https://www.nationaltransport.ie/taxi/driver-licensing/ (Accessed: 10 December 2026).

National Transport Authority (n.d.-b) _Vehicle Licensing_. Available at: https://www.nationaltransport.ie/taxi/vehicle-licensing/ (Accessed: 10 December 2026).

National Transport Authority (2025) _The Official Manual for Operating in the SPSV Industry_. Edition 8.0. Available at: https://www.nationaltransport.ie/wp-content/uploads/2025/09/NTA_SPSV_OfficialManual_v0.14.pdf (Accessed: 10 December 2026).
