# Land Registry Application

This project is a land registry system built with a 3-tier architecture, combining a traditional database with a blockchain layer for security and verifiability.

## Architecture

The application is composed of three main layers:

```
  +--------------------+
  |   React Frontend   |
  +--------------------+
          |
          v
  +--------------------+
  |  Node.js Backend   |
  | (Express, SQLite)  |
  +--------------------+
          |
          v
  +--------------------+
  | Ethereum Blockchain|
  |    (Hardhat)       |
  +--------------------+
```

- **Frontend:** A React application that provides the user interface.
- **Backend:** A Node.js service that acts as a bridge between the frontend and the other layers. It exposes a REST API, stores detailed information in a SQLite database, and interacts with the smart contract on the blockchain.
- **Blockchain:** An Ethereum-based smart contract (developed with Hardhat) that stores cryptographic hashes and ownership records, providing an immutable and verifiable ledger.

## Project Structure

The project is a monorepo with the following packages:

- `packages/contracts`: Contains the Solidity smart contract for the land registry.
- `packages/frontend`: Contains the React frontend application.
- `packages/backend`: Contains the Node.js backend service.

## Getting Started

### Prerequisites

- Node.js and npm

### Running the Application

To run the entire application, you will need to have four separate terminal windows open.

#### Step 1: Start the Blockchain Node

1. Open your first terminal.
2. Navigate to the `contracts` directory:
   ```bash
   cd packages/contracts
   ```
3. Start the Hardhat blockchain node:
   ```bash
   npx hardhat node
   ```
4. Keep this terminal running.

#### Step 2: Deploy the Contract

1. Open a **second** terminal.
2. Navigate to the `contracts` directory:
   ```bash
   cd packages/contracts
   ```
3. Deploy the contract to the node you just started:
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```
4. Keep this terminal open.

#### Step 3: Start the Backend Server

1. Open a **third** terminal.
2. Navigate to the `backend` directory:
   ```bash
   cd packages/backend
   ```
3. Install dependencies and start the backend server:
   ```bash
   npm install
   npm start
   ```
4. Keep this terminal running. You should see "Backend server is running on http://localhost:3001".

#### Step 4: Start the Frontend Application

1. Open a **fourth** terminal.
2. Navigate to the `frontend` directory:
   ```bash
   cd packages/frontend
   ```
3. Install dependencies and start the frontend development server:
   ```bash
   npm install
   npm run dev
   ```
4. Open your web browser and navigate to the URL provided in the terminal (it will likely be `http://localhost:5173`).

## How to Use the Application

1. **Register a Land:**
   - Enter the details for the land you want to register in the "Register Land" section.
   - Click the "Register Land" button. The backend will send a transaction to the blockchain and store the details in the database.

2. **View Land Details:**
   - Enter the ID of the land you want to view in the "Get Land Details" section.
   - Click the "Get Details" button to see the land's information, retrieved from the backend's database.

3. **View All Lands:**
   - The "All Registered Lands" section will display a list of all lands currently stored in the database.