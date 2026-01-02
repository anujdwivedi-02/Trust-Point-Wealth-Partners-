const router = require('express').Router();
const userModel = require('../Models/user');

// GET /users/  - list all users
router.get('/', async (req, res) => {
  try {
    const users = await userModel.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error('userRoutes GET / error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /users/ - create user (simple)
router.post('/', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const exists = await userModel.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User exists' });
    const u = new userModel({ name, email, password });
    await u.save();
    res.status(201).json({ id: u._id, name: u.name, email: u.email });
  } catch (err) {
    console.error('userRoutes POST / error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
