const { CREATED, SuccessResponese } = require("../core/success.response")
const adminServices = require("../services/admin.services")


class AdminController {
    createSong = async (req, res, next) => {
        new CREATED({
            message: 'Success',
            metadata: await adminServices.createSong(req.files, req.body)
        }).send(res)
    }

    deleteSong = async (req, res, next) => {
        new SuccessResponese({
            message: 'Success',
            metadata: await adminServices.deleteSong(req.params.id)
        }).send(res)
    }

    createAlbum = async (req, res, next) => {
        new CREATED({
            message: 'Success',
            metadata: await adminServices.createAlbum(req.files, req.body)
        }).send(res)
    }

    deleteAlbum = async (req, res, next) => {
        new SuccessResponese({
            message: 'Success',
            metadata: await adminServices.deleteAlbum(req.params.id)
        }).send(res)
    }

    getStats = async (req, res, next) => {
        new SuccessResponese({
            message: 'Success',
            metadata: await adminServices.getStats()
        }).send(res)
    }
}


module.exports = new AdminController