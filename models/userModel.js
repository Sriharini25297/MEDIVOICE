const mongoose = require('mongoose');
const userSchema = new Mongoose.Schema({
    name:{ type: String , required: true, trim:true},
    email:{type: String, unique: true, trim : true, required:true, lowercase: true},
    phone: {type:String , trim: true},
    gender: {type: String, required:true, enum: ['male','female','other']},
    age: Number,
    password : {type:String, trim:true, select:false},
    role:{
        type:String,
        enum : ['patient','doctor','pharmacist','admin'],
        default : 'patient'
    },
    isActive: {type:Boolean, default:true},
    mustChangePassword: {type:Boolean, default: false}
},{timestamps: true});
module.exports = mongoose.model('User',userSchema);