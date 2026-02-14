const express = require('express');
const router = express.Router();
const {body} = require("express-validator");
const captainController = require('../controllers/captain.controller');
const { authCaptain } = require('../middlewares/auth.middleware');

router.post('/register',[
    body('email').isEmail().withMessage('Invalid Email'),
    body('fullname.firstname').isLength({min:2}).withMessage('Firstname must be atleast 2 characters long'),
    body('password').isLength({min:6}).withMessage('password must be atleast 6 characters long'),
    body('phone').isLength({min:10}).withMessage('Enter valid Mobile Number'),
    body('vehicle.color').isLength({min:2}).withMessage('enter right color'),
    body('vehicle.model').isLength({min:1}).withMessage('give correct model'),
    body('vehicle.plateNumber').isLength({min:6}).withMessage('PlateNumber must be atleast 6 characters long'),
    body('vehicle.capacity').isInt({min:1}).withMessage('vehicle must have atleast 1 capacity'),
    body('vehicle.vehicleType').isIn(['car', 'bike', 'auto', 'van', 'other']).withMessage('enter right color'),

],
    captainController.registerCaptain
)

router.post('/login',[
    body('email').isEmail().withMessage('Invalid Email'),
    body('password').isLength({min:6}).withMessage('Password must be atleast 6 characters long')

],
    captainController.loginCaptain
)

router.get('/profile',authCaptain,captainController.getCaptainProfile);


router.get('/logout',authCaptain,captainController.logoutCaptain);


module.exports = router;