import express from 'express';

const router = express.Router();

router.get('/example', (req, res) => {
  res.json({ message: 'This is an example route' });
});

export default router;
