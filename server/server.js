import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Load greetings data
const greetingsData = JSON.parse(
  readFileSync(join(__dirname, 'data', 'greetings.json'), 'utf-8')
);

// API Routes

// Get random greeting
app.get('/api/greetings/random', (req, res) => {
  const { region } = req.query;
  
  let greetings = greetingsData.greetings;
  
  if (region && region !== 'all') {
    greetings = greetings.filter(g => g.region === region);
  }
  
  const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
  res.json(randomGreeting);
});

// Get all greetings
app.get('/api/greetings', (req, res) => {
  res.json(greetingsData.greetings);
});

// Get greetings by region
app.get('/api/greetings/region/:region', (req, res) => {
  const { region } = req.params;
  const filtered = greetingsData.greetings.filter(g => g.region === region);
  res.json(filtered);
});

// Get daily greeting (based on day of year)
app.get('/api/greetings/daily', (req, res) => {
  const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  const index = dayOfYear % greetingsData.greetings.length;
  res.json(greetingsData.greetings[index]);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Chúc mừng năm mới! 🎊' });
});

app.listen(PORT, () => {
  console.log(`🌸 Tet Blessings Server running on port ${PORT}`);
});
