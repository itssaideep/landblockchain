# Land Registry Frontend

This directory contains the React frontend for the Land Registry DApp.

## Tech Stack

- React
- Vite
- ethers.js
- TypeScript

## Getting Started

### Prerequisites

- Node.js and npm

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Development Server

To start the frontend development server, run:
```bash
npm run dev
```

This will start the application, and you can access it at the URL provided in the console (usually `http://localhost:5173`).

## Project Structure

- `src/App.tsx`: The main application component that requires a wallet connection.
- `src/demo.tsx`: A read-only version of the application that does not require a wallet.
- `src/main.tsx`: The entry point of the application, which also handles routing.
- `src/contractInfo.json`: Contains the address and ABI of the deployed smart contract.