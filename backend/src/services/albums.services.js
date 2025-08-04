const albumsModel = require('../models/album.model')

class AlbumServices {
    async getAlbumsById (id) {
        const album = await albumsModel.findById(id).populate('songs')
        if(!album) {
            throw new Error('Album not found')
        }
        return album
    }

    async getAlbums () {
        const albums = await albumsModel.find({})
        return albums
    }
}

module.exports = new AlbumServices