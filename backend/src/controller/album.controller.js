const albumsServices = require("../services/albums.services")
const { SuccessResponese } = require("../core/success.response")
class AlbumsController {
    getAllAlbums = async (req, res) => {
        new SuccessResponese({
            message: 'Success',
            metadata: await albumsServices.getAlbums()
        }).send(res)
    }
    getAlbumsById = async (req, res) => {
        new SuccessResponese({
            message: 'Success',
            metadata: await albumsServices.getAlbumsById(req.params.id)
        }).send(res)
    }
}

module.exports = new AlbumsController