const router = require('express').Router();
const { signupValidation, loginValidation } = require('../MiddleWares/authValidation');
const { signup, login, me } = require('../Controllers/authController');

router.post('/signup', signupValidation, signup);
router.post('/register', signupValidation, signup);
router.post('/login', loginValidation, login);
router.get('/me', me);

module.exports = router;