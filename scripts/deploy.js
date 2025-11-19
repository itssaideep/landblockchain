const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await deployer.getBalance()).toString());

  const PropertyLedger = await ethers.getContractFactory("PropertyLedger");
  const propertyLedger = await PropertyLedger.deploy();

  await propertyLedger.deployed();

  console.log("PropertyLedger deployed to:", propertyLedger.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });