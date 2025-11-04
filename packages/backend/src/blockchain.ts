import { ethers } from 'ethers';
import contractInfo from '../../contracts/artifacts/contracts/LandRegistry.sol/LandRegistry.json';

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Replace with your deployed contract address
const contractABI = contractInfo.abi;

// Configure the Ethereum provider (e.g., Hardhat Network, Infura, Alchemy)
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545/"); // Hardhat Network default

// This is a placeholder for the wallet. In a real application, you would load this securely.
// For demonstration purposes, we're using a test private key from Hardhat.
// DO NOT USE THIS PRIVATE KEY IN PRODUCTION
const privateKey = "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d";
const wallet = new ethers.Wallet(privateKey, provider);

const landRegistryContract = new ethers.Contract(contractAddress, contractABI, wallet);

export async function registerLandBlockchain(ownerAddress: string, details: string): Promise<number> {
  try {
    const transaction = await landRegistryContract.registerLand(details);
    const receipt = await transaction.wait();

    let landId = -1;
    for (const log of receipt.logs) {
        try {
            const parsedLog = landRegistryContract.interface.parseLog(log);
            if (parsedLog && parsedLog.name === "LandRegistered") {
                landId = parsedLog.args[0];
                break; // Exit loop once we find the event
            }
        } catch (error) {
            // This log didn't match the contract interface, so we can ignore it
        }
    }

    if (landId !== -1) {
        return landId;
    }

    return -1; // Indicate failure to retrieve landId
  } catch (error) {
    console.error("Error registering land on blockchain:", error);
    throw error;
  }
}

export async function transferLandBlockchain(landId: number, toAddress: string): Promise<void> {
  try {
    const transaction = await landRegistryContract.transferLand(landId, toAddress);
    await transaction.wait();
  } catch (error) {
    console.error("Error transferring land on blockchain:", error);
    throw error;
  }
}

export async function getLandDetailsBlockchain(landId: number): Promise<string> {
  try {
    const details = await landRegistryContract.getLandDetails(landId);
    return details;
  } catch (error) {
    console.error("Error getting land details from blockchain:", error);
    throw error;
  }
}

export async function getLandOwnerBlockchain(landId: number): Promise<string> {
  try {
    const owner = await landRegistryContract.getLandOwner(landId);
    return owner;
  } catch (error) {
    console.error("Error getting land owner from blockchain:", error);
    throw error;
  }
}
