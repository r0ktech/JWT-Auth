// server.js
import express from 'express';
import authRoutes from './routes/auth.js';
import exampleRoutes from './routes/example.js';

const app = express();
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use( '/api',exampleRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
