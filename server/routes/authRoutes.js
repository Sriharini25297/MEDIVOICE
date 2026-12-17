const express = require('express');
const { register, login, getMe,changePassword } = require('../controllers/authController.js');
const auth = require('../middleware/authMiddleware.js');
const router = express.Router();

router.post('/register',register);
router.post('/login',login);
router.get('/getMe',auth(),getMe);
router.post('/change-password',auth(),changePassword);
module.exports = router;