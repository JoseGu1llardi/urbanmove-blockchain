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

I deployed the contract to the local Ganache network. I used three accounts to represent the passenger, the assigned driver and an unauthorised account.

### Automated testing

I also created an automated test suite using:

- Node.js v24.18.0
- Mocha v12.0.3
- Chai v6.3.0
- Chai-as-Promised v8.0.2
- Ethers.js v6.17.0
- Ganache v7.9.2
- Solidity compiler v0.8.39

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
| Complete a booking using an unauthorised account  | Transaction rejected        | Rejected        |
| Complete a booking after the 24-hour timeout      | Transaction rejected        | Rejected        |
| Request a refund before the 24-hour timeout       | Transaction rejected        | Rejected        |

The three additional negative scenarios were tested on 9 December 2026 using a new contract deployment on Ganache.

For these scenarios, I confirmed that the rejected transactions were mined with failed execution status. I also checked the booking state after the unauthorised completion attempt and the early refund attempt. Both bookings remained in the PENDING state.

## 3. Automated Test Scenarios

The automated test suite contains twelve scenarios:

| Test                                                    | Expected Result                                                                          | Observed Result |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------- | --------------- |
| Deploy the contract                                     | Contract deployed successfully                                                           | Passed          |
| Create booking with payment                             | Booking created and payment held in the contract                                         | Passed          |
| Create booking with invalid driver address              | Transaction rejected                                                                     | Passed          |
| Create booking with zero payment                        | Transaction rejected                                                                     | Passed          |
| Complete booking as the assigned driver                 | Booking completed and payment transferred                                                | Passed          |
| Complete booking using an unauthorised account          | Transaction rejected                                                                     | Passed          |
| Complete booking after the 24-hour timeout              | Transaction rejected and booking remains pending                                         | Passed          |
| Request refund after the 24-hour timeout                | Booking refunded, passenger receives the fare minus gas, and contract balance is cleared | Passed          |
| Request refund using an unauthorised account            | Transaction rejected and booking remains pending                                         | Passed          |
| Request a second refund for an already refunded booking | Transaction rejected and booking remains refunded                                        | Passed          |
| Request refund before the timeout                       | Transaction rejected                                                                     | Passed          |
| Request refund for a completed booking                  | Transaction rejected                                                                     | Passed          |

**Automated test result: 12 passing (1s).**

The automated tests use Ganache time manipulation to simulate the 24-hour timeout without waiting in real time.

## 4. Booking State Validation

I checked the stored booking information using the contract's public mapping.

During the earlier manual testing session, I confirmed the following results:

- Booking ID 0 reached the COMPLETED state.
- Booking ID 1 reached the REFUNDED state.
- Both bookings stored the correct passenger, driver and fare information.

During the additional manual tests on 9 December 2026, I deployed a fresh contract after restarting Ganache. The booking IDs started again from zero.

I confirmed the following results in this additional session:

- Booking ID 0 remained in the PENDING state after an unauthorised completion attempt.
- Booking ID 1 remained in the PENDING state after an early refund attempt.

The contract uses the following status values:

- 0: PENDING
- 1: COMPLETED
- 2: REFUNDED

## 5. Financial Validation

I tested two payment scenarios using 0.01 ETH for each booking.

- For Booking 0, the driver completed the trip and received the fare.
- For Booking 1, the passenger successfully requested a refund after the timeout.

I checked the contract balance after both operations. The final balance was 0 ETH.

The automated tests also compare the driver's balance before and after the completion transaction. The calculation accounts for the gas cost paid by the driver.

For the refund scenario, the automated test compares the passenger's balance before and after the refund transaction. It accounts for the gas cost paid by the passenger and verifies that the net balance increase equals the fare minus the gas cost. The test also confirms that the booking status is REFUNDED and that the contract balance is zero.

## 6. Testing Limitations

The manual tests were performed using Remix and a local Ganache blockchain. The automated tests were executed using Mocha, Chai, Ethers.js and Ganache.

The time-based tests used Ganache's time manipulation functionality to simulate 24 hours and one second without waiting in real time.

I did not perform a formal security audit, load testing or testing on a public blockchain. The automated tests verify the expected behaviour of the implemented scenarios, but they do not cover every possible input or security vulnerability.

Therefore, these results demonstrate the tested prototype behaviour but do not establish that the contract is production-ready or free from vulnerabilities.

## 7. Supporting Evidence

I captured screenshots showing the contract compilation, successful transactions, rejected operations and booking states during manual testing.

The screenshots are stored in:

`evidence/screenshots/`

The evidence includes:

- `q2-booking-completed-status.png`
- `q2-booking-pending-after-early-refund.png`
- `q2-booking-pending-after-unauthorized.png`
- `q2-booking-refunded-status.png`
- `q2-complete-booking-compiled.png`
- `q2-complete-booking-success.png`
- `q2-complete-booking-timeout-expired.png`
- `q2-complete-booking-unauthorized.png`
- `q2-create-booking-invalid-driver.png`
- `q2-create-booking-pending.png`
- `q2-create-booking-success.png`
- `q2-create-booking-zero-payment.png`
- `q2-refund-before-timeout-rejected.png`
- `q2-refund-booking-pending.png`
- `q2-refund-rejected-completed-booking.png`
- `q2-request-refund-compiled.png`
- `q2-request-refund-success.png`

These screenshots provide visual evidence of manual compilation, successful transactions, rejected operations and booking-state validation.
