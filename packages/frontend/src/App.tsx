import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';
import contractInfo from './contractInfo.json';

function App() {
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [landDetails, setLandDetails] = useState('');
  const [landId, setLandId] = useState('');
  const [newLandDetails, setNewLandDetails] = useState('');

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const landRegistryContract = new ethers.Contract(contractInfo.address, contractInfo.abi, signer);
        setContract(landRegistryContract);
      } catch (error) {
        console.error('Error connecting wallet:', error);
      }
    }
  };

  const registerLand = async () => {
    if (contract && newLandDetails) {
      try {
        const tx = await contract.registerLand(newLandDetails);
        await tx.wait();
        alert('Land registered successfully!');
        setNewLandDetails('');
      } catch (error) {
        console.error('Error registering land:', error);
      }
    }
  };

  const getLandDetails = async () => {
    if (contract && landId) {
      try {
        const details = await contract.getLandDetails(landId);
        setLandDetails(details);
      } catch (error) {
        console.error('Error getting land details:', error);
        setLandDetails('Error getting land details.');
      }
    }
  };

  return (
    <div className="App">
      <h1>Land Registry DApp</h1>
      <a href="#_demo">Go to Read-Only Demo</a>
      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <div>
          <p>Connected Account: {account}</p>
          
          <div>
            <h2>Register Land</h2>
            <input 
              type="text" 
              placeholder="Enter land details" 
              value={newLandDetails}
              onChange={(e) => setNewLandDetails(e.target.value)}
            />
            <button onClick={registerLand}>Register Land</button>
          </div>

          <div>
            <h2>Get Land Details</h2>
            <input 
              type="text" 
              placeholder="Enter land ID" 
              value={landId}
              onChange={(e) => setLandId(e.target.value)}
            />
            <button onClick={getLandDetails}>Get Details</button>
            {landDetails && <p>Land Details: {landDetails}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
