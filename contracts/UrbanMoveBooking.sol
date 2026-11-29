// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract UrbanMoveBooking {
    // Defines the possible states of a booking.
    enum BookingStatus {
        PENDING,
        COMPLETED,
        REFUNDED
    }

    // Stores the essential information for each booking.
    struct Booking {
        address passenger;
        address driver;
        uint256 fare;
        uint256 createdAt;
        BookingStatus status;
    }

    // Connects each booking ID to its booking data.
    mapping(uint256 => Booking) public bookings;

    // Stores the ID that will be assigned to the next booking.
    uint256 private nextBookingId;

    // Sets the waiting period before a passenger can request a refund.
    uint256 public constant REFUND_TIMEOUT = 24 hours;

    // Creates a booking and holds the passenger's payment in the contract.
    function createBooking(address _driver) external payable {
        require(_driver != address(0), "Invalid driver address");
        require(_driver != msg.sender, "Passenger cannot be driver");
        require(msg.value > 0, "Payment must be greater than zero");

        uint256 bookingId = nextBookingId;

        bookings[bookingId] = Booking({
            passenger: msg.sender,
            driver: _driver,
            fare: msg.value,
            createdAt: block.timestamp,
            status: BookingStatus.PENDING
        });

        nextBookingId++;
    }

    // Allows the assigned driver to complete a booking and receive the payment.
    function completeBooking(uint256 _bookingId) external {
        // Loads the booking using its ID.
        Booking storage booking = bookings[_bookingId];

        // Checks that the booking exists.
        require(booking.passenger != address(0), "Booking does not exist");

        // Only the assigned driver can complete the booking.
        require(msg.sender == booking.driver, "Only the assigned driver");

        // Checks that the booking is still pending.
        require(
            booking.status == BookingStatus.PENDING,
            "Booking is not pending"
        );

        // Checks that the completion deadline has not expired.
        require(
            block.timestamp <= booking.createdAt + REFUND_TIMEOUT,
            "Completion deadline expired"
        );

        // Marks the booking as completed before transferring the payment.
        booking.status = BookingStatus.COMPLETED;

        // Transfers the booking payment to the driver.
        (bool success, ) = payable(booking.driver).call{value: booking.fare}(
            ""
        );

        // Reverts the transaction if the payment transfer fails.
        require(success, "Payment transfer failed");
    }

    // Allows the passenger to request a refund after the timeout.
    function requestRefund(uint256 _bookingId) external {
        // Loads the booking using its ID.
        Booking storage booking = bookings[_bookingId];

        // Checks that the booking exists.
        require(booking.passenger != address(0), "Booking does not exist");

        // Only the passenger who created the booking can request a refund.
        require(msg.sender == booking.passenger, "Only the passenger");

        // Checks that the booking is still pending.
        require(
            booking.status == BookingStatus.PENDING,
            "Booking is not pending"
        );

        // Checks that the refund timeout has expired.
        require(
            block.timestamp > booking.createdAt + REFUND_TIMEOUT,
            "Refund timeout has not expired"
        );

        // Marks the booking as refunded before transferring the payment.
        booking.status = BookingStatus.REFUNDED;

        // Returns the payment to the passenger.
        (bool success, ) = payable(booking.passenger).call{value: booking.fare}(
            ""
        );

        // Reverts the transaction if the refund transfer fails.
        require(success, "Refund transfer failed");
    }
}
