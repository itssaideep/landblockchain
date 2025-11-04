import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [landDetails, setLandDetails] = useState('');
  const [landId, setLandId] = useState('');
  const [newLandDetails, setNewLandDetails] = useState('');
  const [allLands, setAllLands] = useState([]);

  useEffect(() => {
    const fetchAllLands = async () => {
      try {
        const response = await fetch('http://localhost:3001/allLandDetails');
        const data = await response.json();
        if (response.ok) {
          setAllLands(data);
        } else {
          console.error('Failed to fetch all land details:', data.message);
        }
      } catch (error) {
        console.error('Error fetching all land details:', error);
      }
    };
    fetchAllLands();
  }, []);

  const registerLand = async () => {
    if (newLandDetails) {
      try {
        // Using a placeholder ownerAddress for now. In a real app, this would come from user input or authentication.
        const ownerAddress = "0x70997970C51812dc3A01088e6d530d2a2927E284"; 
        const response = await fetch('http://localhost:3001/registerLand', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ownerAddress, details: newLandDetails }),
        });
        const data = await response.json();
        if (response.ok) {
          alert(`Land registered successfully with ID: ${data.landId}`);
          setNewLandDetails('');
        } else {
          throw new Error(data.message || 'Failed to register land');
        }
      } catch (error) {
        console.error('Error registering land:', error);
        alert(`Error registering land: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  };

  const getLandDetails = async () => {
    if (landId) {
      try {
        const response = await fetch(`http://localhost:3001/landDetails/${landId}`);
        const data = await response.json();
        if (response.ok) {
          setLandDetails(data.details);
        } else {
          throw new Error(data.message || 'Failed to get land details');
        }
      } catch (error) {
        console.error('Error getting land details:', error);
        setLandDetails(`Error getting land details: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  };

  return (
    <div className="App">
      <h1>Land Registry DApp</h1>
      <a href="#_demo">Go to Read-Only Demo</a>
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
        
                <div>
                  <h2>All Registered Lands</h2>
                  {allLands.length === 0 ? (
                    <p>No lands registered yet.</p>
                  ) : (
                    <ul>
                      {allLands.map((land: any) => (
                        <li key={land.landId}>
                          <strong>Land ID:</strong> {land.landId}, 
                          <strong>Owner:</strong> {land.ownerAddress}, 
                          <strong>Details:</strong> {land.details}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          }
        
        export default App;
