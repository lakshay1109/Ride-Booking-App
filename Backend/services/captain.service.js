const captainModel = require('../models/captain.model');

module.exports.createCaptain = async({
    firstname,lastname,email,phone,password,
    color,plateNumber,model,capacity,vehicleType
}) => {
    if(!firstname || !email || !password || !phone || !color || !plateNumber || !model || !capacity || !vehicleType ){
        throw new Error('all fields are required');
    }
    const captain = captainModel.create({
        fullname: {
            firstname,
            lastname,
        },
        email,
        password,
        phone,
        vehicle: {
            color,
            model,
            plateNumber,
            capacity,
            vehicleType
        }
    })
    return captain;
}