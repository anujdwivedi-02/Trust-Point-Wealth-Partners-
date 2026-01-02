const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../Models/user');

const JWT_SECRET = process.env.JWT_SECRET || 'trust_point_secret_change_me';

const signup = async (req, res) => {
    try {
        // do not log full request body (contains sensitive data)
        const { name: nameInBody, username, email, password } = req.body;
        const name = nameInBody || username || req.body.full_name || req.body.fullName;
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashed = await bcrypt.hash(password, 10);
        const newUser = new userModel({ name, email, password: hashed });
        await newUser.save();

        const token = jwt.sign({ id: newUser._id, email: newUser.email }, JWT_SECRET, { expiresIn: '7d' });

        res.status(201).json({
            message: 'User registered successfully',
            success: true,
            access: token,
            user: { id: newUser._id, name: newUser.name, email: newUser.email }
        });
    } catch (err) {
        console.error('signup error', err);
        res.status(500).json({ message: 'Server error', success: false });
    }
};

const login = async (req, res) => {
    try {
        // Fixed admin credentials
        const ADMIN_EMAIL = "admin@admin.com";
        const ADMIN_PASSWORD = "admin123";
        const { email, password } = req.body;
        if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        // You can set a dummy admin user object
        const adminUser = {
            _id: "admin-fixed-id",
            name: "Admin",
            email: ADMIN_EMAIL
        };
        const token = jwt.sign({ id: adminUser._id, email: adminUser.email }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ access: token, user: { id: adminUser._id, name: adminUser.name, email: adminUser.email } });
    } catch (err) {
        console.error('login error', err);
        res.status(500).json({ message: 'Server error' });
    }
};

const me = async (req, res) => {
    try {
        const auth = req.headers.authorization || req.headers.Authorization;
        if (!auth) return res.status(401).json({ message: 'Unauthorized' });
        const parts = auth.split(' ');
        const token = parts.length === 2 && parts[0] === 'Bearer' ? parts[1] : parts[0];
        const payload = jwt.verify(token, JWT_SECRET);
        const user = await userModel.findById(payload.id).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (err) {
        console.error('me error', err);
        res.status(401).json({ message: 'Invalid token' });
    }
};

module.exports = { signup, login, me };
