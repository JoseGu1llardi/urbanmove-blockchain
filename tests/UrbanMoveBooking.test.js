const { describe, it } = require("mocha");
const chai = require("chai");
const chaiAsPromised = require("chai-as-promised").default;
const { ethers } = require("ethers");
const { deployContract } = require("./helpers/contract");

// Enables asynchronous rejection assertions in Chai.
chai.use(chaiAsPromised);

const { expect } = chai;

describe("UrbanMoveBooking", function () {
  it("should deploy the contract successfully", async function () {
    const { contract, ganacheProvider } = await deployContract();

    try {
      const contractAddress = await contract.getAddress();

      expect(contractAddress).to.be.a("string");
      expect(contractAddress).to.not.equal(ethers.ZeroAddress);

      console.log("Contract deployed at:", contractAddress);
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should create a booking and hold the passenger's payment", async function () {
    const { contract, provider, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      const fare = ethers.parseEther("0.01");

      // Creates a booking and sends 0.01 ETH to the contract.
      const transaction = await contract
        .connect(passenger)
        .createBooking(await driver.getAddress(), { value: fare });

      await transaction.wait();

      // Reads the first booking, whose ID starts at zero.
      const booking = await contract.bookings(0);

      expect(booking.passenger).to.equal(await passenger.getAddress());
      expect(booking.driver).to.equal(await driver.getAddress());
      expect(booking.fare).to.equal(fare);
      expect(booking.status).to.equal(0n);

      // Checks that the contract holds the passenger's payment.
      const contractBalance = await provider.getBalance(
        await contract.getAddress(),
      );

      expect(contractBalance).to.equal(fare);
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should reject a booking with an invalid driver address", async function () {
    const { contract, passenger, ganacheProvider } = await deployContract();

    try {
      // Attempts to create a booking using the zero address.
      await expect(
        contract
          .connect(passenger)
          .createBooking.staticCall(ethers.ZeroAddress, {
            value: ethers.parseEther("0.01"),
          }),
      ).to.be.rejected;
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should reject a booking with zero payment", async function () {
    const { contract, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      // Attempts to create a booking without sending ETH.
      await expect(
        contract
          .connect(passenger)
          .createBooking.staticCall(await driver.getAddress(), { value: 0 }),
      ).to.be.rejected;
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should complete a booking and transfer payment to the driver", async function () {
    const { contract, provider, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      const fare = ethers.parseEther("0.01");
      const driverAddress = await driver.getAddress();

      // Records the driver's balance before the booking is completed.
      const balanceBefore = await provider.getBalance(driverAddress);

      // Creates a booking and deposits the passenger's payment.
      const createTransaction = await contract
        .connect(passenger)
        .createBooking(driverAddress, { value: fare });

      await createTransaction.wait();

      // Allows the assigned driver to complete the booking.
      const completeTransaction = await contract
        .connect(driver)
        .completeBooking(0);

      await completeTransaction.wait();

      // Checks that the booking status is COMPLETED.
      const booking = await contract.bookings(0);
      expect(booking.status).to.equal(1n);

      // Gets the receipt of the completed booking transaction.
      const receipt = await completeTransaction.wait();

      // Calculates the gas cost paid by the driver.
      const gasCost = receipt.gasUsed * receipt.gasPrice;

      // Reads the driver's balance at the transaction block.
      const balanceAfter = await provider.getBalance(
        driverAddress,
        receipt.blockNumber,
      );

      // Checks the payment received, accounting for gas.
      expect(balanceAfter).to.equal(balanceBefore + fare - gasCost);

      // Checks that the contract no longer holds the booking payment.
      const contractBalance = await provider.getBalance(
        await contract.getAddress(),
      );

      expect(contractBalance).to.equal(0n);
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should reject booking completion by an unauthorized account", async function () {
    const { contract, provider, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      const fare = ethers.parseEther("0.01");

      // Gets a third account that is not the assigned driver.
      const unauthorizedAccount = await provider.getSigner(2);

      // Creates a booking assigned to the legitimate driver.
      const createTransaction = await contract
        .connect(passenger)
        .createBooking(await driver.getAddress(), { value: fare });

      await createTransaction.wait();

      // Attempts to complete the booking using an unauthorized account.
      await expect(
        contract.connect(unauthorizedAccount).completeBooking.staticCall(0),
      ).to.be.rejected;

      // Checks that the booking remains pending after the rejected attempt.
      const booking = await contract.bookings(0);
      expect(booking.status).to.equal(0n);
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should reject booking completion after the timeout expires", async function () {
    const { contract, provider, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      const fare = ethers.parseEther("0.01");

      // Creates a booking and deposits the passenger's payment.
      const createTransaction = await contract
        .connect(passenger)
        .createBooking(await driver.getAddress(), { value: fare });

      await createTransaction.wait();

      // Advances the local blockchain time by 24 hours and one second.
      await ganacheProvider.request({
        method: "evm_increaseTime",
        params: [86401],
      });

      // Mines a block to apply the updated blockchain time.
      await ganacheProvider.request({
        method: "evm_mine",
        params: [],
      });

      // Attempts to complete the booking after the deadline.
      await expect(contract.connect(driver).completeBooking.staticCall(0)).to.be
        .rejected;

      // Checks that the booking remains pending.
      const booking = await contract.bookings(0);
      expect(booking.status).to.equal(0n);

      // Checks that the contract still holds the passenger's payment.
      const contractBalance = await provider.getBalance(
        await contract.getAddress(),
      );

      expect(contractBalance).to.equal(fare);
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should refund the passenger after the timeout expires", async function () {
    const { contract, provider, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      const fare = ethers.parseEther("0.01");

      // Creates a booking and deposits the passenger's payment.
      const createTransaction = await contract
        .connect(passenger)
        .createBooking(await driver.getAddress(), { value: fare });

      await createTransaction.wait();

      // Advances the local blockchain time by 24 hours and one second.
      await ganacheProvider.request({
        method: "evm_increaseTime",
        params: [86401],
      });

      // Mines a block to apply the updated blockchain time.
      await ganacheProvider.request({
        method: "evm_mine",
        params: [],
      });

      // Records the passenger's balance before receiving the refund.
      const passengerAddress = await passenger.getAddress();
      const balanceBefore = await provider.getBalance(passengerAddress);

      // Allows the passenger to request the refund.
      const refundTransaction = await contract
        .connect(passenger)
        .requestRefund(0);

      // Gets the transaction receipt and calculates the gas cost.
      const receipt = await refundTransaction.wait();
      const gasCost = receipt.gasUsed * receipt.gasPrice;

      // Reads the passenger's balance after the refund transaction.
      const balanceAfter = await provider.getBalance(
        passengerAddress,
        receipt.blockNumber,
      );

      // Checks the refund received, accounting for the gas cost.
      expect(balanceAfter).to.equal(balanceBefore + fare - gasCost);

      // Checks that the booking status is REFUNDED.
      const booking = await contract.bookings(0);
      expect(booking.status).to.equal(2n);

      // Checks that the contract no longer holds the booking payment.
      const contractBalance = await provider.getBalance(
        await contract.getAddress(),
      );

      expect(contractBalance).to.equal(0n);
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should reject a refund request from an unauthorized account", async function () {
    const { contract, provider, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      const fare = ethers.parseEther("0.01");

      // Gets a third account that is not the original passenger.
      const unauthorizedAccount = await provider.getSigner(2);

      // Creates a booking assigned to the legitimate driver.
      const createTransaction = await contract
        .connect(passenger)
        .createBooking(await driver.getAddress(), { value: fare });

      await createTransaction.wait();

      // Advances the local blockchain time beyond the refund timeout.
      await ganacheProvider.request({
        method: "evm_increaseTime",
        params: [86401],
      });

      // Mines a block to apply the updated blockchain time.
      await ganacheProvider.request({
        method: "evm_mine",
        params: [],
      });

      // Attempts to request a refund using an unauthorized account.
      await expect(
        contract.connect(unauthorizedAccount).requestRefund.staticCall(0),
      ).to.be.rejected;

      // Checks that the booking remains pending.
      const booking = await contract.bookings(0);
      expect(booking.status).to.equal(0n);

      // Checks that the contract still holds the passenger's payment.
      const contractBalance = await provider.getBalance(
        await contract.getAddress(),
      );

      expect(contractBalance).to.equal(fare);
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should reject a second refund request for an already refunded booking", async function () {
    const { contract, provider, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      const fare = ethers.parseEther("0.01");

      // Creates a booking and deposits the passenger's payment.
      const createTransaction = await contract
        .connect(passenger)
        .createBooking(await driver.getAddress(), { value: fare });

      await createTransaction.wait();

      // Advances the local blockchain time beyond the refund timeout.
      await ganacheProvider.request({
        method: "evm_increaseTime",
        params: [86401],
      });

      // Mines a block to apply the updated blockchain time.
      await ganacheProvider.request({
        method: "evm_mine",
        params: [],
      });

      // Processes the first refund successfully.
      const refundTransaction = await contract
        .connect(passenger)
        .requestRefund(0);

      await refundTransaction.wait();

      // Attempts to refund the same booking a second time.
      await expect(contract.connect(passenger).requestRefund.staticCall(0)).to
        .be.rejected;

      // Confirms that the booking remains refunded.
      const booking = await contract.bookings(0);
      expect(booking.status).to.equal(2n);

      // Confirms that the contract balance remains zero.
      const contractBalance = await provider.getBalance(
        await contract.getAddress(),
      );

      expect(contractBalance).to.equal(0n);
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should reject a refund request before the timeout expires", async function () {
    const { contract, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      const fare = ethers.parseEther("0.01");

      // Creates a booking and deposits the passenger's payment.
      const createTransaction = await contract
        .connect(passenger)
        .createBooking(await driver.getAddress(), { value: fare });

      await createTransaction.wait();

      // Attempts to request a refund before the 24-hour timeout.
      await expect(contract.connect(passenger).requestRefund.staticCall(0)).to
        .be.rejected;

      // Checks that the booking remains pending.
      const booking = await contract.bookings(0);
      expect(booking.status).to.equal(0n);
    } finally {
      await ganacheProvider.disconnect();
    }
  });

  it("should reject a refund request for a completed booking", async function () {
    const { contract, passenger, driver, ganacheProvider } =
      await deployContract();

    try {
      const fare = ethers.parseEther("0.01");

      // Creates a booking and deposits the passenger's payment.
      const createTransaction = await contract
        .connect(passenger)
        .createBooking(await driver.getAddress(), { value: fare });

      await createTransaction.wait();

      // Allows the assigned driver to complete the booking.
      const completeTransaction = await contract
        .connect(driver)
        .completeBooking(0);

      await completeTransaction.wait();

      // Attempts to refund a booking that is already completed.
      await expect(contract.connect(passenger).requestRefund.staticCall(0)).to
        .be.rejected;

      // Checks that the booking remains completed.
      const booking = await contract.bookings(0);
      expect(booking.status).to.equal(1n);
    } finally {
      await ganacheProvider.disconnect();
    }
  });
});
