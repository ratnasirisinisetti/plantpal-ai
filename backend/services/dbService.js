import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DB_DIR, 'history.json');

// Ensure database directory and file exist
async function ensureDbExists() {
  try {
    await fs.mkdir(DB_DIR, { recursive: true });
  } catch (err) {
    // Directory already exists or error
  }

  try {
    await fs.access(DB_FILE);
  } catch (err) {
    // File doesn't exist, create it with empty array
    await fs.writeFile(DB_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

export async function getHistory() {
  await ensureDbExists();
  try {
    const data = await fs.readFile(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading history database:', error);
    return [];
  }
}

export async function saveScan(scan) {
  await ensureDbExists();
  try {
    const history = await getHistory();
    // Add new scan to the beginning of the array so it shows newest first
    history.unshift(scan);
    await fs.writeFile(DB_FILE, JSON.stringify(history, null, 2), 'utf-8');
    return scan;
  } catch (error) {
    console.error('Error saving scan to database:', error);
    throw error;
  }
}

export async function deleteScan(id) {
  await ensureDbExists();
  try {
    const history = await getHistory();
    const updatedHistory = history.filter(scan => scan.id !== id);
    await fs.writeFile(DB_FILE, JSON.stringify(updatedHistory, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Error deleting scan from database:', error);
    throw error;
  }
}
