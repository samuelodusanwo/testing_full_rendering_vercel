const express = require('express');
const router = express.Router();
const { getUser, createUser } = require('../controllers/userController');
const validateUser = require('../middleware/validation.js');


router.get('/', getUser);
router.post('/', validateUser, createUser);

module.exports = router;