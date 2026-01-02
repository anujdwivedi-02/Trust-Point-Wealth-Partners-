const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
});
// use explicit collection name 'login name' as requested
userSchema.set('collection', 'login name');
const userModel = mongoose.model('Login', userSchema);
module.exports = userModel;