const mongoose = require('mongoose');
const mongo_conn=process.env.MONGO_CONN;
mongoose.connect(mongo_conn)
.then(()=>{
    console.log('MongoDB Connected Successfully');
})
.catch((err)=>
{
    console.error('MongoDB connection error:', err);
})