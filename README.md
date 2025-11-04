# Land Registry DApp

This project is a decentralized application (DApp) for a land registry system, built on the Ethereum blockchain.

## Project Structure

The project is divided into two main parts:

- `contracts`: Contains the Solidity smart contract for the land registry.
- `frontend`: Contains the React frontend for interacting with the smart contract.

## Getting Started

### Prerequisites

- Node.js and npm
- A web browser with the MetaMask extension installed.

### Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```

2. **Install dependencies for the contracts:**
   ```bash
   cd contracts
   npm install
   ```

3. **Install dependencies for the frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the local Hardhat blockchain:**
   Open a new terminal and run:
   ```bash
   cd contracts
   npx hardhat node
   ```
   This will start a local Ethereum node.

2. **Deploy the smart contract:**
   In another terminal, run:
   ```bash
   cd contracts
   npx hardhat run scripts/deploy.js --network localhost
   ```
   This will deploy the `LandRegistry` contract to the local Hardhat network. Copy the deployed contract address that is printed to the console.

3. **Update the contract address in the frontend:**
   Open `frontend/src/contractInfo.json` and replace the existing address with the new contract address you copied in the previous step.

4. **Start the frontend development server:**
   In a new terminal, run:
   ```bash
   cd frontend
   npm run dev
   ```
   This will start the frontend application. You can access it at the URL provided in the console (usually `http://localhost:5173`).

## How to Use the Application

### Main Application (with Wallet)

1. **Connect your Wallet:** Click the "Connect Wallet" button to connect your MetaMask wallet. Make sure your wallet is connected to the `localhost:8545` network.

2. **Register a Land:**
   - Enter the details for the land you want to register in the "Register Land" section.
   - Click the "Register Land" button and confirm the transaction in your wallet.

3. **View Land Details:**
   - Enter the ID of the land you want to view in the "Get Land Details" section.
   - Click the "Get Details" button to see the land's information.

### Read-Only Demo (no Wallet required)

This application also includes a read-only demo mode that does not require a wallet connection.

1. **Navigate to the Demo:** Click the "Go to Read-Only Demo" link at the top of the main page.

2. **View Land Details:**
   - Enter the ID of a registered land.
   - Click "Get Details" to view the information.

   You can switch back to the main application by clicking the "Go to Main App" link.
