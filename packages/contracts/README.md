# Land Registry Smart Contract

This directory contains the Solidity smart contract for the Land Registry DApp.

## Contract

- `contracts/LandRegistry.sol`: The main smart contract for registering and transferring land.

## Development

This project uses Hardhat as the development environment.

### Compile

To compile the smart contract, run:
```bash
npx hardhat compile
```

### Test

To run the tests for the smart contract, run:
```bash
npx hardhat test
```

## Deployment

The contract can be deployed using the `scripts/deploy.js` script.

To deploy to a local Hardhat network, run:
```bash
npx hardhat run scripts/deploy.js --network localhost
```

This will deploy the `LandRegistry` contract and print the contract address to the console.
