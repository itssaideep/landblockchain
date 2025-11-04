import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export async function initializeDatabase() {
  const db = await open({
    filename: './landregistry.db',
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS lands (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ownerAddress TEXT NOT NULL,
      landId TEXT NOT NULL UNIQUE,
      details TEXT
    );
  `);

  console.log('Database initialized and table created.');
  return db;
}
