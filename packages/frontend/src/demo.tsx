import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';
import contractInfo from './contractInfo.json';

function Demo() {
  const [contract, setContract] = useState(null);
  const [landDetails, setLandDetails] = useState('');
  const [landId, setLandId] = useState('');

  useEffect(() => {
    const init = async () => {
      try {
        const provider = new ethers.JsonRpcProvider('http://127.0.0.1:8545/');
        const landRegistryContract = new ethers.Contract(contractInfo.address, contractInfo.abi, provider);
        setContract(landRegistryContract);
      } catch (error) {
        console.error('Error initializing contract:', error);
      }
    };
    init();
  }, []);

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
      <h1>Land Registry DApp (Read-Only Demo)</h1>
      <a href="#">Go to Main App</a>
      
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
  );
}

export default Demo;
