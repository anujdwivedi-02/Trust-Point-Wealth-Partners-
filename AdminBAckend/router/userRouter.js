const express = require('express');
const router = express.Router();
// Controller import kar rahe hain
const { getAllUsers, createUser, updateUser, deleteUser } = require('../Controllers/userController');

// Routes define karein
router.get('/', getAllUsers);        // GET http://localhost:3001/users/
router.post('/', createUser);        // POST http://localhost:3001/users/
router.patch('/:id', updateUser);    // PATCH http://localhost:3001/users/:id
router.delete('/:id', deleteUser);   // DELETE http://localhost:3001/users/:id

module.exports = router;