const express = require('express');
const Auth = require('../middleware/Authmiddleware')
const newsController = require('../controller/newsController');
const router  = express.Router();
const {body} = require('express-validator');
const Validator = require('../validation/validator')
router.get('',Auth,newsController.index);
router.post('',[
     body('title').notEmpty() .withMessage('Title is required'),
     body('description').notEmpty() .withMessage('Description is required'),
     body('author').notEmpty() .withMessage('Name is required'),
     body('type').notEmpty() .withMessage('Type is required'),
],Validator,Auth,newsController.posting);

router.get('/details/:id',Auth,newsController.show)

router.patch('/update/:id',[
     body('title').notEmpty() .withMessage('Title is required'),
     body('description').notEmpty() .withMessage('Description is required'),
     body('author').notEmpty() .withMessage('Name is required'),
     body('type').notEmpty() .withMessage('Type is required'),
],Validator ,Auth,newsController.updateNews);

router.delete('/delete/:id',Auth,newsController.deleteNews);



module.exports = router;