# 0003 – Booking Lifecycle and Payment Rules

## 1. Context

I need to define how a taxi booking moves through its lifecycle and how the smart contract manages the payment.

The prototype must allow a passenger to book a journey, hold the payment, and release or refund the funds according to clear rules.

## 2. Booking States

I decided to use three states:

- `PENDING`: The booking has been created and the payment is held by the smart contract.
- `COMPLETED`: The driver has confirmed that the journey is complete and the payment has been released.
- `REFUNDED`: The passenger has requested a refund after the allowed time has expired.

A booking can only move from `PENDING` to one of the two final states. A completed or refunded booking cannot be processed again.

## 3. Journey Completion

I decided that only the driver associated with a booking can confirm its completion.

The contract will check the caller's address using `msg.sender`. If the caller is not the assigned driver, the transaction will be rejected.

When the driver confirms completion within the allowed period, the smart contract releases the payment to the driver.

## 4. Refund Rules

I decided that the passenger associated with a booking is the only address allowed to request a refund.

The passenger can request a refund after 24 hours have passed since the booking was created, provided that the booking is still pending.

The contract will verify the passenger's address and the booking deadline before processing the refund.

The refund must return the original payment to the passenger.

## 5. Timeout Assumption

I selected 24 hours as the timeout for this prototype.

This value is a development assumption used to demonstrate the refund mechanism. It is not a validated business rule for a real taxi service.

The smart contract will use `block.timestamp` to check whether the timeout has expired.

## 6. Access Control and Payment Safety

I decided to use `msg.sender` to restrict the completion and refund functions to the correct participants.

I will also ensure that:

- A booking cannot be completed more than once.
- A booking cannot be refunded more than once.
- A refunded booking cannot later be completed.
- A completed booking cannot later be refunded.
- The contract updates the booking state before transferring funds.
- The transaction reverts if the payment transfer fails.

These rules help prevent unauthorised actions and duplicate payments.

## 7. Privacy

I will only store the information required by the smart contract to manage the booking and payment.

I will not store passenger names, phone numbers, home addresses, or GPS journey data on the blockchain.

## 8. Scope and Limitations

This prototype does not include an administrator or dispute resolution mechanism.

The contract cannot independently verify whether a physical taxi journey actually happened. It relies on the assigned driver to confirm completion.

The 24-hour timeout and passenger-requested refund provide a basic mechanism for handling bookings that remain pending.

## 9. Decision Summary

I chose a simple booking lifecycle with three states, driver-only journey completion, and passenger-only refunds after a 24-hour timeout.

This approach keeps the prototype focused on booking and payment automation while making the access rules and limitations explicit.
