# Smart Contract Test Results

## 1. Test Environment

I tested the UrbanMoveBooking smart contract locally using:

- Remix IDE
- Ganache v7.9.2
- Solidity compiler 0.8.34
- Local blockchain network
- Chain ID: 1337

I deployed the contract to the local Ganache network and used two accounts to represent the passenger and the driver.

## 2. Test Scenarios

I manually tested the following scenarios:

| Test                                              | Expected Result             | Observed Result |
| ------------------------------------------------- | --------------------------- | --------------- |
| Create booking with an invalid driver address     | Transaction rejected        | Rejected        |
| Create booking without payment                    | Transaction rejected        | Rejected        |
| Create booking with a valid driver and 0.01 ETH   | Booking created             | Successful      |
| Complete a pending booking as the assigned driver | Status changes to COMPLETED | Successful      |
| Request a refund for a completed booking          | Request rejected            | Rejected        |
| Request a refund after the 24-hour timeout        | Refund processed            | Successful      |

## 3. Booking State Validation

I checked the stored booking information using the contract's public mapping.

I confirmed the following results:

- Booking ID 0 reached the COMPLETED state.
- Booking ID 1 reached the REFUNDED state.
- Both bookings stored the correct passenger, driver and fare information.

The contract uses the following status values:

- 0: PENDING
- 1: COMPLETED
- 2: REFUNDED

## 4. Financial Validation

I tested two payment scenarios using 0.01 ETH for each booking.

- For Booking 0, the driver completed the trip and received the fare.
- For Booking 1, the passenger successfully requested a refund after the timeout.

I checked the contract balance after both operations. The final balance was 0 ETH.

This confirmed that the funds were transferred in both tested scenarios.

## 5. Testing Limitations

These tests were performed manually using Remix and a local Ganache blockchain.

The time-based refund test used Ganache's time manipulation functionality to simulate the passage of 24 hours.

I did not perform a formal security audit, automated unit testing, load testing or testing on a public blockchain.

Therefore, these results demonstrate the tested prototype behaviour but do not establish that the contract is production-ready or free from vulnerabilities.

## 6. Supporting Evidence

I captured screenshots of the compilation, successful transactions, rejected operations and final booking states.

The screenshots are stored in:

`evidence/screenshots/`

The evidence includes:

- `q2-create-booking-invalid-driver.png`
- `q2-create-booking-zero-payment.png`
- `q2-create-booking-success.png`
- `q2-booking-completed-status.png`
- `q2-refund-rejected-completed-booking.png`
- `q2-request-refund-success.png`
- `q2-booking-refunded-status.png`

These screenshots provide visual evidence of the scenarios described in this document.
