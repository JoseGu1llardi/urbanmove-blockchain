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
});
