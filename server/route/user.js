const express = require('express');
const router =  express.Router();
const {body} = require('express-validator');
const userController = require('../controller/userController');
const validator = require('../validation/validator')
router.post('/register',[
body('name').notEmpty() .withMessage('Name is required'),
body('email').notEmpty() .withMessage('Email is required'),
body('password').notEmpty() .withMessage('Password is required'),
body('confirmPassword').notEmpty() .withMessage('Confirm password is required'),
],validator,userController.register);

router.post('/login',[
  body('email').notEmpty() .withMessage('Email is required'),
body('password').notEmpty() .withMessage('Password is required'),
],userController.login);
router.post('/logout',userController.logout)

module.exports = router;
