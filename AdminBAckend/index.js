const express = require('express');
const bodyParser = require('body-parser'); // Spelling fixed (bady -> body)
const cors = require('cors');
const authRouter = require('./router/authRouther');

// 👇 1. Nayi User Route File ko Import karein
const userRoutes = require('./router/userRouter'); 

const env = require('dotenv').config();
require('./Models/db'); // Aapka database connection waisa hi rahega
const app = express();

// Default port set to 3001
const PORT = process.env.PORT || 3001; 

// Middlewares
app.use(express.json());
app.use(bodyParser.json());
app.use(cors({
    origin: 'http://localhost:5174', // Frontend URL
    credentials: true // Zaroori hai agar frontend se cookies aa rahi hain
}));

// Basic Route
app.get('/', (req, res) => {
    res.send('Admin Backend is running');
});

// Auth Routes (Jo pehle se the)
app.use('/auth', authRouter);
// app.use('/', authRouter); // ⚠️ Note: Is line se conflict ho sakta hai agar auth router me bhi '/' path hai. Agar login work kar raha hai to ise rehne dein.

// 👇 2. Naya Route Add Karein (Frontend isse call karega)
app.use('/users', userRoutes); 

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});