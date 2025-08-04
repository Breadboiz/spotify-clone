const { NotFoundError } = require("../core/error.response")
const songModel = require("../models/song.model")


class SongServices {
    async getAllSongs () {
        const songsList = await songModel.find({}).sort({createdAt: -1})
        return songsList
    }
    async getSongById (id) {
        const song = await songModel.findById(id)
        if(!song) {
            throw new NotFoundError('Song not found')
        }
        return song
    }
    async getFeatureSongs () {
        const songs =await songModel.aggregate([
            
           { $sample: { size: 6 }},
           {
             $project: {
                _id: 1,
                title: 1,
                artist: 1,
                imageUrl: 1,
                audioUrl: 1
            }
           }
        
        ])
        return songs
    }


}

module.exports = new SongServices