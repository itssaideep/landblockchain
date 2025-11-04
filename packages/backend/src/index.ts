import express from 'express';
import cors from 'cors';
import { initializeDatabase } from './database';
import { registerLandBlockchain, transferLandBlockchain, getLandDetailsBlockchain, getLandOwnerBlockchain } from './blockchain';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

let db: any;

initializeDatabase().then(database => {
  db = database;
  app.listen(port, () => {
    console.log(`Backend server is running on http://localhost:${port}`);
  });
});

app.get('/', (req, res) => {
  res.send('Land Registry Backend is running!');
});

// API to register a new land
app.post('/registerLand', async (req, res) => {
  const { ownerAddress, details } = req.body;

  if (!ownerAddress || !details) {
    return res.status(400).send('Missing ownerAddress or details');
  }

  try {
    // Register on blockchain
    const landId = await registerLandBlockchain(ownerAddress, details);
    if (landId === -1) {
      return res.status(500).json({ message: 'Failed to retrieve landId from blockchain event.' });
    }

    // Store in traditional database
    const result = await db.run(
      'INSERT INTO lands (ownerAddress, landId, details) VALUES (?, ?, ?)',
      ownerAddress, landId.toString(), details
    );
    
    res.status(201).send({ message: 'Land registered successfully', landId: landId.toString() });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// API to transfer land ownership
app.post('/transferLand', async (req, res) => {
  const { landId, toAddress } = req.body;

  if (!landId || !toAddress) {
    return res.status(400).send('Missing landId or toAddress');
  }

  try {
    // Transfer on blockchain
    await transferLandBlockchain(landId, toAddress);

    // Update in traditional database
    await db.run(
      'UPDATE lands SET ownerAddress = ? WHERE landId = ?',
      toAddress, landId
    );

    res.status(200).send('Land transferred successfully');
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// API to get land details
app.get('/landDetails/:landId', async (req, res) => {
  const { landId } = req.params;

  try {
    // Get details from traditional database
    const land = await db.get('SELECT * FROM lands WHERE landId = ?', landId);

    if (!land) {
      return res.status(404).json({ message: 'Land not found in database' });
    }

    // Optionally, verify with blockchain
    const blockchainDetails = await getLandDetailsBlockchain(parseInt(landId));
    if (blockchainDetails !== land.details) {
        console.warn(`Blockchain details mismatch for landId ${landId}. DB: ${land.details}, BC: ${blockchainDetails}`);
        // Depending on consistency requirements, you might want to return an error or prioritize blockchain data here.
    }

    res.status(200).send(land);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// API to get land owner
app.get('/landOwner/:landId', async (req, res) => {
  const { landId } = req.params;

  try {
    // Get owner from blockchain (authoritative source for ownership)
    const ownerAddress = await getLandOwnerBlockchain(parseInt(landId));

    if (ownerAddress === '0x0000000000000000000000000000000000000000') {
        return res.status(404).json({ message: 'Land not found or no owner assigned on blockchain' });
    }

    // Optionally, check and update traditional database
    const dbLand = await db.get('SELECT ownerAddress FROM lands WHERE landId = ?', landId);
    if (dbLand && dbLand.ownerAddress.toLowerCase() !== ownerAddress.toLowerCase()) {
        console.warn(`Database owner mismatch for landId ${landId}. DB: ${dbLand.ownerAddress}, BC: ${ownerAddress}. Updating DB.`);
        await db.run('UPDATE lands SET ownerAddress = ? WHERE landId = ?', ownerAddress, landId);
    }

    res.status(200).send({ ownerAddress });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// API to get all land details
app.get('/allLandDetails', async (req, res) => {
  try {
    const allLands = await db.all('SELECT * FROM lands');
    res.status(200).json(allLands);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});