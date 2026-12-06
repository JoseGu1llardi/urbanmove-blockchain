# Q1 – Blockchain Purpose, Applications and Implications in Taxi Services

## 1. Purpose of Blockchain Technology

Blockchain is a type of Distributed Ledger Technology (DLT) that allows transaction records to be shared and maintained across multiple computers within a network. Instead of relying on one central authority to manage the database, participating computers maintain copies of the ledger and follow agreed rules to validate transactions.

Transactions are grouped into blocks, which are linked using cryptographic hashes. Each block contains a reference to the previous block, creating a chronological chain of records. This structure makes unauthorised changes to previously confirmed records difficult to perform without detection.

Blockchain networks use consensus mechanisms to agree on which transactions should be added to the ledger. Depending on the network, these mechanisms can involve different validation and participation rules.

There are different types of blockchain networks:

- **Public blockchains:** Anyone can generally participate in the network and inspect publicly available transaction records.
- **Permissioned blockchains:** Access and participation are restricted to authorised organisations or users.

The main purpose of blockchain is to provide a shared and verifiable record of transactions between participants who may not fully trust one another. It can improve transparency, traceability and resistance to unauthorised modification (Yaga et al., 2018).

Within UrbanMove Taxi Services, blockchain could provide a shared record of passenger bookings, payment transactions and journey-related confirmations. For example, when a passenger creates a booking, the transaction could be recorded on the blockchain. The passenger and driver could then verify the booking status without depending entirely on a single central database.

However, blockchain is not suitable for every type of data or business process. It can introduce additional costs, transaction delays and technical complexity. It also does not guarantee that the information originally submitted to the network is accurate.

Therefore, I consider blockchain most useful when UrbanMove needs verifiable transaction records between different participants, rather than as a complete replacement for its existing operational systems.

## 2. Potential Applications in Taxi Services

Blockchain could support several activities within the taxi service sector. Its potential applications include passenger booking management, payment processing, driver and vehicle verification, journey records and dispute resolution.

### 2.1 Passenger Booking Management

Blockchain could provide a shared record of passenger bookings. When a passenger requests a taxi, the booking details could be registered as a transaction and assigned a unique identifier.

The passenger and driver could use this record to verify that a booking has been created and confirmed. This could reduce disagreements about booking details and provide a reliable history of booking changes.

However, blockchain does not automatically improve the process of matching passengers with available drivers. UrbanMove would still require an application or another booking interface to manage passenger requests and driver availability.

### 2.2 Payment Processing

Blockchain could support digital payments between passengers and drivers through smart contracts.

For example, a passenger could submit a payment when creating a booking. The smart contract could hold the payment until the driver confirms that the journey has been completed. Once the required conditions are satisfied, the payment could be released to the driver.

This approach could reduce the need for manual payment confirmation and provide a verifiable transaction record.

However, cryptocurrency payments may create practical challenges, including price volatility, transaction fees and the need for users to manage digital wallets. A blockchain-based payment system would also need to consider how it integrates with conventional payment methods.

### 2.3 Driver and Vehicle Verification

Blockchain could provide additional verification records relating to driver and vehicle information.

For example, an authorised organisation could issue a digital verification record confirming that a driver or vehicle has passed a particular verification process. Other authorised participants could then check whether the record is valid.

This could improve the traceability of verification information and reduce dependence on manually exchanged documents.

However, blockchain cannot independently determine whether a driver is legally qualified to operate a taxi. In Ireland, official licensing remains the responsibility of the relevant authorities. Blockchain could only complement existing verification systems, not replace them.

### 2.4 Journey Records and Tracking

Blockchain could provide a verifiable record of selected journey events, such as booking confirmation, journey commencement and journey completion.

For example, UrbanMove could record a confirmation that a journey has started or finished. These records could help passengers and drivers resolve disagreements about the status of a booking.

However, storing detailed GPS coordinates and complete journey histories directly on a public blockchain could expose sensitive passenger information.

A more appropriate approach would be to store detailed location data in a protected off-chain system and use the blockchain only for selected verification records.

### 2.5 Dispute Resolution and Accountability

Blockchain could improve accountability by maintaining records of booking and payment transactions.

If a passenger disputes a payment or a driver questions a booking status, authorised participants could examine the relevant transaction history.

This could make it more difficult for a participant to secretly modify previously confirmed transaction records.

Nevertheless, blockchain cannot automatically determine who is responsible for a disputed journey. Human review and an effective dispute-resolution process would still be necessary.

Overall, blockchain could improve the reliability of selected taxi-service records. However, its benefits depend on appropriate system design, accurate information and integration with existing operational processes.

## 3. Comparison with Traditional Taxi Management Systems

Traditional taxi systems can range from direct passenger-driver arrangements to telephone bookings managed by a dispatcher. More advanced digital ride-hailing platforms use applications, real-time location data and algorithms to match passengers with drivers.

These models should be distinguished because digital taxi applications already provide several capabilities that do not require blockchain technology (OECD, 2018).

### 3.1 Comparison of Management Systems

| Area                | Traditional or Centralised Systems                                                              | Blockchain-Based Systems                                                                                                            |
| ------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Booking management  | Bookings are stored in a central application or database managed by the company.                | Booking transactions can be recorded on a shared ledger and verified by authorised participants.                                    |
| Passenger databases | Passenger information is stored in company-controlled databases.                                | Personal information should remain off-chain, while selected verification records can be stored on the blockchain.                  |
| Payment systems     | Payments are processed through cash, card payment providers or centralised payment platforms.   | Smart contracts can automate digital payment conditions and record transactions.                                                    |
| Driver records      | Driver information and licensing records are maintained by the company or relevant authorities. | Verification records can be referenced or checked through blockchain, but official licensing remains with the relevant authorities. |
| Journey tracking    | GPS and journey information are managed through applications and centralised databases.         | Selected journey confirmations can be recorded on-chain, while detailed location data should remain off-chain.                      |
| Data management     | A central organisation controls access to the database and its records.                         | Multiple network participants can maintain and verify shared transaction records, depending on the blockchain design.               |

### 3.2 Advantages of Traditional Systems

Traditional taxi management systems offer several practical advantages.

First, centralised databases are generally easier for companies to manage and update. They can also support established processes for passenger accounts, driver management and customer support.

Second, conventional payment systems allow passengers to use familiar methods such as cash and bank cards. This reduces the need for passengers to understand cryptocurrency wallets or blockchain transactions.

Third, centralised systems can make it easier to correct inaccurate records or remove personal information when legally required.

However, centralised systems depend heavily on the organisation responsible for maintaining the database. If the system is compromised, unavailable or poorly managed, the company may experience data loss, service disruption or unauthorised changes.

### 3.3 Advantages of Blockchain-Based Systems

Blockchain offers several potential advantages when compared with centralised management systems.

- **Transparency:** Participants can verify selected transaction records without depending entirely on one organisation.
- **Immutability:** Confirmed records are difficult to modify without detection, which can improve transaction integrity.
- **Traceability:** Booking and payment transactions can be followed through their recorded history.
- **Automation:** Smart contracts can execute predefined actions, such as releasing a payment when specified conditions are met.
- **Shared records:** Multiple participants can access a common transaction history, reducing the need to reconcile separate records.

Research into decentralised ride-sharing systems also identifies potential benefits and challenges associated with blockchain-based approaches, including their operational and cost implications (Aschauer, Sonnleitner and Kurz, 2023).

### 3.4 Limitations of Blockchain-Based Systems

Despite these advantages, blockchain also introduces limitations.

- **Transaction costs:** Network fees may increase the cost of processing bookings and payments.
- **Performance:** Transaction confirmation may take longer than updating a conventional database.
- **Privacy:** Public transaction records may expose information through transaction patterns or identifiable data.
- **Data correction:** Incorrect information recorded on-chain can be difficult to correct.
- **Technical complexity:** Users and organisations may need additional knowledge and infrastructure.
- **Smart contract risks:** Programming errors or vulnerabilities can cause financial losses or incorrect transaction execution.
- **Regulatory requirements:** Blockchain adoption does not remove the need to comply with existing data protection and taxi-service regulations.

### 3.5 Recommended Approach for UrbanMove

I consider a hybrid architecture more appropriate for UrbanMove than replacing all existing systems with blockchain.

The company could continue using conventional applications and databases to manage passenger accounts, detailed journey information, driver records and customer support.

Blockchain could support selected booking and payment transactions where a shared and verifiable record provides additional value.

This approach would allow UrbanMove to benefit from blockchain transaction integrity while retaining the flexibility and privacy controls of conventional systems.

## 4. Social, Ethical and Legal Implications

The adoption of blockchain within UrbanMove Taxi Services could improve transparency and accountability. However, it also creates important social, ethical and legal responsibilities. The company must consider how passenger information is collected, stored, shared and protected.

### 4.1 Passenger Trust and Transparency

Blockchain could increase passenger trust by providing verifiable records of bookings and payments. Passengers could have greater confidence that transaction records have not been secretly modified after confirmation.

However, transparency must be balanced with privacy. Making every transaction publicly visible could expose information about passenger activities and travel patterns. UrbanMove should therefore provide transparency about transaction status without exposing unnecessary personal information.

### 4.2 Passenger Privacy and Location Data

Taxi services process personal information such as names, contact details, payment information and journey locations. GPS data is particularly sensitive because it can reveal where a passenger lives, works or regularly travels.

Recording detailed passenger or location information directly on a public blockchain would create privacy risks. Even if blockchain addresses do not contain real names, transaction patterns and additional information could potentially identify individuals. Pseudonymised information should not automatically be considered anonymous.

The European Data Protection Board (2026) explains that personal data stored directly on a blockchain can be difficult to rectify or erase. Its guidelines recommend assessing the privacy implications of blockchain architecture and avoiding the storage of personal data on-chain where this could conflict with data protection requirements.

For UrbanMove, I would recommend keeping passenger details, payment information and detailed GPS records in a protected off-chain system. The blockchain should contain only the minimum information required to verify booking and payment transactions. Any identifiers or cryptographic references stored on-chain should also be assessed to determine whether they could still be considered personal data.

### 4.3 Data Security

Blockchain uses cryptographic techniques and distributed validation to help protect transaction integrity. These characteristics can make unauthorised modification of recorded transactions difficult.

However, blockchain does not guarantee complete security. Smart contract vulnerabilities, stolen private keys, insecure applications and compromised external systems can still expose users to risks. Incorrect information can also be recorded if it is submitted by an authorised participant.

UrbanMove should apply appropriate security measures, including access controls, secure key management, regular smart contract testing and monitoring. The company should also consider how errors or security incidents can be reported and addressed.

### 4.4 GDPR and the Irish Data Protection Act 2018

UrbanMove must comply with the General Data Protection Regulation (GDPR), which applies to the processing of personal data in the European Union. The Irish Data Protection Act 2018 supplements the GDPR and provides the national legislative framework for data protection in Ireland.

Several GDPR principles under Article 5 are particularly relevant to a blockchain-based taxi service:

- **Lawfulness, fairness and transparency:** Passengers must understand how their personal information is collected and used.
- **Purpose limitation:** Personal data must be collected for specified and legitimate purposes.
- **Data minimisation:** UrbanMove should collect and store only the information necessary for its services.
- **Accuracy:** Passenger and booking information must be accurate and kept up to date.
- **Storage limitation:** Personal data should not be retained longer than necessary.
- **Integrity and confidentiality:** Appropriate security measures must protect personal information.

One important challenge is the right to erasure under Article 17 GDPR. Blockchain records are designed to resist modification, which can make deleting personal information technically difficult. However, the right to erasure is not absolute, as Article 17 also establishes specific exceptions.

The European Data Protection Board (2026) highlights the challenges that blockchain can create for data subject rights, including rectification and erasure. It recommends considering data protection requirements during the design stage, rather than attempting to address them only after implementation.

Therefore, UrbanMove should apply data protection by design and by default, as required by Article 25 GDPR. It should also carry out a Data Protection Impact Assessment (DPIA) where the proposed processing is likely to result in a high risk to individuals' rights and freedoms, as required by Article 35 GDPR.

### 4.5 Irish Taxi-Service Regulations

Blockchain technology does not replace existing taxi licensing and regulatory requirements in Ireland.

The National Transport Authority (NTA) regulates Small Public Service Vehicles (SPSVs), including taxis, hackneys and limousines. Vehicles must hold the appropriate SPSV licence to operate legally.

An Garda Síochána is responsible for assessing driver suitability and granting or renewing SPSV driver licences. The NTA administers the SPSV Driver Entry Test, issues driver identity and display cards, and maintains the driver and vehicle licence register (National Transport Authority, n.d.).

Taxi vehicles must also comply with specific operational requirements. For example, taxis must have a calibrated taximeter, a regulation roof sign and approved taxi branding (National Transport Authority, n.d.).

A blockchain-based system could potentially provide additional verification records, but it cannot independently grant a legal taxi licence or replace the responsibilities of the relevant authorities.

### 4.6 Ethical Considerations and Passenger Satisfaction

UrbanMove should consider whether its use of blockchain treats passengers and drivers fairly. For example, automated smart contract decisions could affect whether a driver receives payment or whether a passenger receives a refund.

If a smart contract executes an incorrect decision, passengers and drivers should have a way to raise disputes and request human review. Technology should support fair service delivery rather than remove accountability.

The company should also consider passengers who may have limited access to digital technology or who are unfamiliar with blockchain. A conventional and accessible booking interface should remain available.

Overall, blockchain could improve transaction transparency and accountability, but passenger satisfaction depends on more than technical integrity. Privacy, security, accessibility, fairness and effective dispute resolution are equally important.

For UrbanMove, I consider a hybrid approach more appropriate: blockchain should support selected booking and payment records, while personal information and detailed journey data should remain in systems designed to protect privacy and support data protection rights.

## References

Aschauer, G., Sonnleitner, E. and Kurz, M. (2023) 'Cost Efficiency Evaluation of an On-Chain, Decentralized Ride-Sharing Platform', _Sustainability_, 15(7), 6230. Available at: https://doi.org/10.3390/su15076230 (Accessed: 6 December 2026).

Data Protection Act 2018 (Ireland). Available at: https://www.irishstatutebook.ie/eli/2018/act/7/enacted/en/html (Accessed: 6 December 2026).

European Data Protection Board (2026) _Guidelines 02/2025 on processing of personal data through blockchain technologies_, Version 2.0, adopted on 7 July 2026. Available at: https://www.edpb.europa.eu/documents/guideline/guidelines-022025-on-processing-of-personal-data-through-blockchain_en (Accessed: 6 December 2026).

European Parliament and Council (2016) _Regulation (EU) 2016/679: General Data Protection Regulation_. Available at: https://eur-lex.europa.eu/eli/reg/2016/679/oj (Accessed: 6 December 2026).

National Transport Authority (n.d.) _Driver Licensing_. Available at: https://www.nationaltransport.ie/taxi/driver-licensing/ (Accessed: 6 December 2026).

National Transport Authority (n.d.) _Vehicle Licensing_. Available at: https://www.nationaltransport.ie/taxi/vehicle-licensing/ (Accessed: 6 December 2026).

OECD (2018) _Tax Challenges Arising from Digitalisation – Interim Report 2018: Inclusive Framework on BEPS_. Paris: OECD Publishing. Available at: https://doi.org/10.1787/9789264293083-en (Accessed: 6 December 2026).

Yaga, D., Mell, P., Roby, N. and Scarfone, K. (2018) _Blockchain Technology Overview_. NIST Interagency/Internal Report 8202. National Institute of Standards and Technology. Available at: https://doi.org/10.6028/NIST.IR.8202 (Accessed: 6 December 2026).
