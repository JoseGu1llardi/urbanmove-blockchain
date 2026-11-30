# Smart Contract Security and Scope

## 1. Purpose

I reviewed the existing UrbanMoveBooking smart contract to evaluate its security and identify possible improvements.

My main goal was to keep the contract simple while maintaining the security requirements of the CA2 assignment.

I focused on access control, payment transfers, booking states and the refund mechanism.

I decided to avoid adding unnecessary features that would increase the complexity of the prototype without providing clear benefits to its main purpose.

## 2. Access Control

I use access control checks to ensure that only authorised users can perform specific booking operations.

The contract follows these rules:

- Any passenger can create a booking.
- A passenger cannot assign themselves as the driver.
- Only the assigned driver can complete a booking.
- Only the original passenger can request a refund.

I use `msg.sender` to identify the account calling each function.

These checks help prevent unauthorised users from completing bookings or requesting refunds.

I decided to keep this access control model because it provides the permissions required for the passenger-driver interaction in my prototype.

## 3. Payment Security

I use the Checks-Effects-Interactions pattern when transferring ETH to the passenger or driver.

The pattern follows three steps:

1. Checks: I validate the booking, its status and the caller's permissions.
2. Effects: I update the booking status before making an external call.
3. Interactions: I transfer the payment to the intended recipient.

I update the booking status before transferring ETH. This prevents the same booking from being processed again while the external transfer is taking place.

I also check whether the transfer succeeds. If the transfer fails, the transaction reverts, including the previous state update.

This approach reduces reentrancy risks in the current payment functions. However, I have not performed a formal security audit or a dedicated reentrancy attack test.

I decided to retain this implementation because it provides a simple payment-handling approach suitable for my prototype.

## 4. Booking Lifecycle

I use three booking states to represent the booking lifecycle:

| State     | Description                                                             |
| --------- | ----------------------------------------------------------------------- |
| PENDING   | The booking has been created and the payment is held by the contract.   |
| COMPLETED | The assigned driver has completed the booking and received the payment. |
| REFUNDED  | The passenger has received the booking payment back.                    |

I also implemented a 24-hour timeout.

The assigned driver can complete a pending booking within this period. After the timeout, the passenger can request a refund.

The refund is not automatic. The passenger must call the `requestRefund` function.

I chose this approach to keep the booking lifecycle simple and demonstrate how a smart contract can control payment release according to predefined conditions.

The 24-hour period is a design assumption for this prototype. It is not presented as an official taxi-industry standard.

## 5. Project Scope

I considered several additional features but decided not to implement them because they would increase the complexity of the current prototype.

| Feature             | Reason for exclusion                                                             |
| ------------------- | -------------------------------------------------------------------------------- |
| Dispute resolution  | Requires additional roles and rules for handling disagreements.                  |
| External oracles    | Not required for the current booking and payment demonstration.                  |
| GPS data on-chain   | Creates unnecessary privacy concerns and is not required for payment processing. |
| Administrative role | Not necessary for the basic passenger-driver interaction.                        |

I decided to focus on the core requirements of booking creation, payment retention, payment release and refunds.

## 6. Known Limitations

I identified the following limitations in my prototype:

- The contract cannot independently verify whether a real taxi journey has taken place.
- The assigned driver controls the booking completion confirmation.
- The passenger controls the refund request after the 24-hour timeout.
- The contract does not process refunds automatically.
- There is no dispute-resolution mechanism.
- The contract has not undergone a formal security audit.

These limitations show that the prototype demonstrates automated booking and payment rules but does not represent a complete production taxi-management system.

## 7. Decision

After reviewing the contract, I decided to maintain its existing structure and focus on the security mechanisms already implemented.

I chose to retain the three booking states, the access control checks, the Checks-Effects-Interactions pattern and the 24-hour refund timeout.

I also decided not to introduce external services, additional administrative roles or dispute-resolution mechanisms because they are outside the current project scope.

My priority is to maintain a functional and understandable smart contract that demonstrates the required booking and payment processes while clearly identifying its security considerations and limitations.
