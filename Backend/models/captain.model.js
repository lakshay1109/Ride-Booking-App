const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require ('jsonwebtoken'); 

const captainSchema = new mongoose.Schema({
    fullname:{
        firstname:{
            type: String,
            required: true,
            minlength: [2,'First name must be atleast 2 character long ']
        },
        lastname:{
            type: String,
            minlength: [2,'Last name must be atleast 2 character long ']
        }
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    phone: {
        type: String,
        trim: true,
        index: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    },

    socketId :{
        type: String,
    },

    status :{
        type: String,
        enum:['active','inactive'],
        default: 'inactive',

    },

    vehicle: {
        color:{
            type: String,
            required: true,
        },
        model: {
            type: String,
            required: true,
            trim: true,
            minlength: [1, 'Model is required'],
        },
        plateNumber: {
            type: String,
            required: true,
            trim: true,
            uppercase: true,
            unique: true,
        },
        capacity:{
            type: Number,
            required:true,
            min:[1,'Capacity must be atleast 1 ']
        },
        vehicleType: {
            type: String,
            required: true,
            enum: ['car', 'bike', 'auto', 'van', 'scooty','other'],
            default: 'car',
        },
    },

    location:{
        lat:{
            type: Number,
        },
        lng:{
            type: Number,
        }
    }
});

captainSchema.methods.generateAuthToken = function(){
    const token = jwt.sign({_id: this},process.env.JWT_SECRET,{expiresIn: '24h'});
    return token;
}

captainSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

captainSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password,10);
}

const captainModel = mongoose.model('captain',captainSchema);

module.exports = captainModel;