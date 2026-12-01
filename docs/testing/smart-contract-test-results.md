# Smart Contract Test Results

## 1. Test Environment

I tested the UrbanMoveBooking smart contract using manual and automated testing.

### Manual testing

I used the following environment:

- Remix IDE
- Ganache v7.9.2
- Solidity compiler 0.8.34
- Local blockchain network
- Chain ID: 1337

I deployed the contract to the local Ganache network and used two accounts to represent the passenger and the driver.

### Automated testing

I also created an automated test suite using:

- Node.js v24.18.0
- Mocha v12.0.3
- Chai v6.3.0
- Chai-as-Promised v8.0.2
- Ethers.js v6.17.0
- Ganache v7.9.2
- Solidity compiler 0.8.39

The automated tests compile and deploy a fresh contract on an in-memory Ganache blockchain for each test.

## 2. Manual Test Scenarios

I manually tested the following scenarios using Remix:

| Test                                              | Expected Result             | Observed Result |
| ------------------------------------------------- | --------------------------- | --------------- |
| Create booking with an invalid driver address     | Transaction rejected        | Rejected        |
| Create booking without payment                    | Transaction rejected        | Rejected        |
| Create booking with a valid driver and 0.01 ETH   | Booking created             | Successful      |
| Complete a pending booking as the assigned driver | Status changes to COMPLETED | Successful      |
| Request a refund for a completed booking          | Request rejected            | Rejected        |
| Request a refund after the 24-hour timeout        | Refund processed            | Successful      |

## 3. Automated Test Scenarios

I implemented nine automated tests to verify the contract's main functionality and restrictions.

| Test                                            | Expected Result                           |
| ----------------------------------------------- | ----------------------------------------- |
| Deploy the contract                             | Deployment successful                     |
| Create a booking with payment                   | Booking created and payment held          |
| Create a booking with an invalid driver address | Operation rejected                        |
| Create a booking with zero payment              | Operation rejected                        |
| Complete a booking as the assigned driver       | Booking completed and payment transferred |
| Complete a booking from an unauthorized account | Operation rejected                        |
| Request a refund after the timeout              | Refund processed                          |
| Request a refund before the timeout             | Operation rejected                        |
| Request a refund for a completed booking        | Operation rejected                        |

**Automated test result: 9 passing.**

I used Ganache time manipulation to test the 24-hour refund condition without waiting in real time.

## 4. Booking State Validation

I checked the stored booking information using the contract's public mapping.

During manual testing, I confirmed the following results:

- Booking ID 0 reached the COMPLETED state.
- Booking ID 1 reached the REFUNDED state.
- Both bookings stored the correct passenger, driver and fare information.

The contract uses the following status values:

- 0: PENDING
- 1: COMPLETED
- 2: REFUNDED

## 5. Financial Validation

I tested two payment scenarios using 0.01 ETH for each booking.

- For Booking 0, the driver completed the trip and received the fare.
- For Booking 1, the passenger successfully requested a refund after the timeout.

I checked the contract balance after both operations. The final balance was 0 ETH.

This confirmed that the funds were transferred in both tested scenarios.

## 6. Testing Limitations

The manual tests were performed using Remix and a local Ganache blockchain. The automated tests were executed using Mocha, Chai, Ethers.js and Ganache.

The time-based refund tests used Ganache's time manipulation functionality to simulate the passage of 24 hours.

I did not perform a formal security audit, load testing or testing on a public blockchain. The automated tests verify the expected behaviour of the implemented scenarios, but they do not cover every possible input or security vulnerability.

Therefore, these results demonstrate the tested prototype behaviour but do not establish that the contract is production-ready or free from vulnerabilities.

## 7. Supporting Evidence

I captured screenshots of the compilation, successful transactions, rejected operations and final booking states.

The screenshots are stored in:

`evidence/screenshots/`

The evidence includes:

- `q2-booking-completed-status.png`
- `q2-booking-refunded-status.png`
- `q2-complete-booking-compiled.png`
- `q2-complete-booking-success.png`
- `q2-create-booking-invalid-driver.png`
- `q2-create-booking-pending.png`
- `q2-create-booking-success.png`
- `q2-create-booking-zero-payment.png`
- `q2-refund-booking-pending.png`
- `q2-refund-rejected-completed-booking.png`
- `q2-request-refund-compiled.png`
- `q2-request-refund-success.png`

These screenshots provide visual evidence of the manual compilation, transaction and booking-state testing scenarios.
