# Ganache Deployment Project

This project demonstrates deploying and interacting with a Solidity smart contract (`PropertyLedger.sol`) on a local Ganache GUI instance using Hardhat and ethers.js.

## Project Structure

```
ganache_deployment/
├── contracts/
│   └── PropertyLedger.sol
├── scripts/
│   ├── deploy.js
│   └── interact.js
├── hardhat.config.js
├── package.json
├── .env
├── .gitignore
└── README.md (this file)
```

## Smart Contract: `PropertyLedger.sol`

The `PropertyLedger.sol` contract is a simple smart contract that allows for recording property transfers. It includes:
*   A `Transfer` struct to store details of a property transfer (property ID, seller ID, buyer ID, transaction hash, timestamp).
*   A public array `transfers` to store all recorded transfers.
*   An `PropertyTransferred` event to emit transfer details.
*   A `recordTransfer` function to add new transfer records.
*   A `getTransfersCount` function to query the total number of transfers.

## Setup and Usage

To set up and run this project:

1.  **Navigate to the project directory:**
    ```bash
    cd ganache_deployment
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure `.env`:**
    *   Open `ganache_deployment/.env`
    *   Ensure `GANACHE_PRIVATE_KEY` is set to a private key from one of your Ganache accounts. In Ganache GUI, click the "key" icon next to an account to reveal its private key. Make sure this account has funds.
        Example: `GANACHE_PRIVATE_KEY="0x56d0939e9df7ae36b67eb17268f42104b67aaf68d1707d6688ba6bde9cba0e46"`

4.  **Start Ganache GUI:**
    *   Ensure your Ganache GUI application is running.
    *   Verify that it's listening on `http://127.0.0.1:7545` and has a `chainId` of `1337`. You can usually configure these in Ganache's settings (often under "Server" or "Settings").

5.  **Compile the contract:**
    ```bash
    npx hardhat compile
    ```

6.  **Deploy the contract:**
    ```bash
    npx hardhat run scripts/deploy.js --network ganache
    ```
    *   *After deployment, copy the deployed contract address from the console output.* (e.g., `PropertyLedger deployed to: 0x9ab6333f57DCa2E3964b73afaE523502C599B188`)

7.  **Interact with the contract:**
    *   Open `ganache_deployment/scripts/interact.js`
    *   Replace `"YOUR_DEPLOYED_CONTRACT_ADDRESS"` with the address you copied in the previous step.
    *   Run the interaction script:
        ```bash
        npx hardhat run scripts/interact.js --network ganache
        ```
    *   The interaction script will record a sample property transfer and display the updated transfer count.

---

## Troubleshooting Notes:

*   **`HH108: Cannot connect to the network ganache.`**
    *   Ensure your Ganache GUI is running and accessible at `http://127.0.0.1:7545`.
    *   Check your internet connection (though not usually an issue for local networks).
    *   Verify the RPC server details in `hardhat.config.js` match your Ganache settings.

*   **`Invalid private key length` or `Provided account does not have enough funds`**
    *   Double-check that the `GANACHE_PRIVATE_KEY` in your `.env` file is correct and belongs to an account in your Ganache instance that has sufficient Ether.

*   **`Contract not found` during interaction**
    *   Make sure you've correctly updated `scripts/interact.js` with the actual address of your deployed `PropertyLedger` contract.

*   **Chain ID Mismatch:**
    *   Ensure the `chainId: 1337` in `hardhat.config.js` matches the Chain ID displayed in your Ganache GUI settings.

*   **`Error: network does not support ENS`**
    *   This issue has been addressed by explicitly setting `ensAddress: null` in the `JsonRpcProvider` configuration within `scripts/interact.js` and `hardhat.config.js`. If it reoccurs, ensure these settings are present and correct.
