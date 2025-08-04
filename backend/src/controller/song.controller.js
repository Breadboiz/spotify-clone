const { SuccessResponese } = require("../core/success.response")
const songsServices = require("../services/songs.services")

class SongController {
    getAllSong = async (req, res) => {
        new SuccessResponese({
            message: 'Success',
            metadata:await songsServices.getAllSongs()
        }).send(res)
    }

    getSongById =async (req, res) => {
        new SuccessResponese({
            message: 'Success',
            metadata:await songsServices.getSongById(req.params.id)
        }).send(res)
    }

    getFeaturedSong =async (req, res) => {
        new SuccessResponese({
            message: 'Success',
            metadata:await songsServices.getFeatureSongs()
        }).send(res)
    }
}

module.exports = new SongController