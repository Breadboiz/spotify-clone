const userController = require('../../controller/user.controller');
const { protectRoute } = require('../../middleware/protectRoute');
const { asyncHandler } = require('../../helpers/asyncHandler');
const router = require('express').Router();

router.get("/users",protectRoute, asyncHandler(userController.getUserlist));

module.exports = router;