const { asyncHandler } = require('../../helpers/asyncHandler');
const AlbumsController = require('../../controller/album.controller');
const router = require('express').Router();

router.get('/albums/', asyncHandler(AlbumsController.getAllAlbums));
router.get('/albums/:id', asyncHandler(AlbumsController.getAlbumsById));

module.exports = router;