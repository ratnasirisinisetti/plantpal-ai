import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

import { analyzePlantImage } from './services/geminiService.js';
import { getHistory, saveScan, deleteScan } from './services/dbService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());
app.use(express.json());

// Ensure uploads directory exists
const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Serve uploaded images statically
app.use('/uploads', express.static(UPLOADS_DIR));

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    // Retain extension name but use unique uuid
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Limit 5MB
  fileFilter: (req, file, cb) => {
    const fileTypes = /jpeg|jpg|png|webp/i;
    const extname = fileTypes.test(path.extname(file.originalname));
    const mimetype = fileTypes.test(file.mimetype);
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only images (JPEG, JPG, PNG, WEBP) are allowed!'));
    }
  }
});

// Endpoint: Analyze plant image
app.post('/api/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded.' });
    }

    const filePath = req.file.path;
    const fileMime = req.file.mimetype;
    
    // Read file into buffer for Gemini API
    const imageBuffer = fs.readFileSync(filePath);

    // Call Gemini API service
    const analysisResult = await analyzePlantImage(imageBuffer, fileMime);

    // Create scan history object
    const scanRecord = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      imageUrl: `/uploads/${req.file.filename}`,
      originalName: req.file.originalname,
      ...analysisResult
    };

    // Save scan to database
    await saveScan(scanRecord);

    res.status(200).json(scanRecord);
  } catch (error) {
    console.error('Error analyzing plant:', error);
    // Delete file if error occurs to keep uploads clean
    if (req.file && fs.existsSync(req.file.path)) {
      try { fs.unlinkSync(req.file.path); } catch (e) { /* ignore unlink error */ }
    }
    res.status(500).json({ error: error.message || 'An error occurred during plant analysis.' });
  }
});

// Endpoint: Get history
app.get('/api/history', async (req, res) => {
  try {
    const history = await getHistory();
    res.status(200).json(history);
  } catch (error) {
    console.error('Error retrieving history:', error);
    res.status(500).json({ error: 'Failed to retrieve scan history.' });
  }
});

// Endpoint: Delete specific scan
app.delete('/api/history/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const history = await getHistory();
    const scan = history.find(item => item.id === id);

    if (scan && scan.imageUrl) {
      // Remove physical file from uploads folder
      const filename = path.basename(scan.imageUrl);
      const filePath = path.join(UPLOADS_DIR, filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await deleteScan(id);
    res.status(200).json({ success: true, message: 'Scan record deleted successfully.' });
  } catch (error) {
    console.error('Error deleting scan:', error);
    res.status(500).json({ error: 'Failed to delete scan record.' });
  }
});

// Start Express server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
