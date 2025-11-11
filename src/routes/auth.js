// routes/auth.js
import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const router = express.Router();

const users = [
  {
    "username": "chidex",
    "password":"$2b$10$jfGoaFGNcXfs500yz17Aeez09BHXRSATQY74EZvguT56wqfYF7Jue"
},
]; // Mock database

// REGISTER
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  // Check if user exists
  const existingUser = users.find(u => u.username === username);
  if (existingUser) return res.status(400).json({ message: 'User already exists' });

  // hash password 
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log(hashedPassword);

  // Store user
  users.push({ username, password: hashedPassword });


  res.json({ message: 'User registered successfully' });
});

// LOGIN
router.post('/login', async (req, res) => {
  
  const { username, password } = req.body;

  // Find user
  const user = users.find(u => u.username === username);

  //check if user exists
  if (!user) return res.status(400).json({ message: 'User not found' });

  // Check password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

  // Create JWT
  const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: '1h' });

  res.json({ token });
});

export default router;
