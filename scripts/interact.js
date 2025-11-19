const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  const contractAddress = "0x9ab6333f57DCa2E3964b73afaE523502C599B188"; // Replace with your deployed contract address
  // Explicitly disable ENS lookup for the provider
  const provider = new ethers.providers.JsonRpcProvider("http://127.0.0.1:7545", {
    chainId: 1337,
    name: "ganache",
    ensAddress: null // Explicitly disable ENS
  });

  const signer = new ethers.Wallet(process.env.GANACHE_PRIVATE_KEY, provider);

  const PropertyLedger = await ethers.getContractFactory("PropertyLedger", signer);
  const propertyLedger = await PropertyLedger.attach(contractAddress);

  console.log("Current transfer count:", (await propertyLedger.getTransfersCount()).toString());

  const tx = await propertyLedger.recordTransfer(
    1, // propertyId
    "seller123", // sellerId
    "buyer456", // buyerId
    "0xabc123" // txHash
  );
  await tx.wait();
  console.log("Transfer recorded via transaction:", tx.hash);

  console.log("New transfer count:", (await propertyLedger.getTransfersCount()).toString());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
