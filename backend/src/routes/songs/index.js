const songController = require('../../controller/song.controller');
const { asyncHandler } = require('../../helpers/asyncHandler');
const { protectRoute, isAdmin } = require('../../middleware/protectRoute');

const router = require('express').Router();

router.get('/songs', protectRoute, isAdmin ,asyncHandler(songController.getAllSong));
router.get('/songs/featured', asyncHandler(songController.getFeaturedSong));
router.get('/songs/trending', asyncHandler(songController.getFeaturedSong));
router.get('/songs/made-for-you', asyncHandler(songController.getFeaturedSong));
router.get('/songs/:id', asyncHandler(songController.getSongById));


module.exports = router;