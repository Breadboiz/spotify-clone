const { asyncHandler } = require('../../helpers/asyncHandler');
const { protectRoute, isAdmin } = require('../../middleware/protectRoute');
const AdminController = require('../../controller/admin.controller');
const router = require('express').Router();

router.use(protectRoute);

router.get("/admin", asyncHandler(isAdmin), (req, res)=> {
    return res.status(200).json({ admin: true })
})

router.post('/admin/song', asyncHandler(AdminController.createSong));
router.post('/admin/album', asyncHandler(AdminController.createAlbum));
router.delete('/admin/songs/:id', asyncHandler(AdminController.deleteSong));
router.delete('/admin/albums/:id', asyncHandler(AdminController.deleteAlbum));

router.get('/admin/stats', asyncHandler(AdminController.getStats));

module.exports = router;