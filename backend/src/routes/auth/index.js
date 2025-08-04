const router = require('express').Router();
const authController = require('../../controller/auth.controller');
const {asyncHandler} = require('../../helpers/asyncHandler');

router.post('/auth', asyncHandler(authController.auth));

module.exports = router;