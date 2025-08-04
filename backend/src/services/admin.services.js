const { BadRequesError, NotFoundError } = require("../core/error.response")
const cloudinary = require('../db/init.cloudinary')
const songModel = require('../models/song.model')
const albumsModel = require('../models/album.model');
const albumModel = require("../models/album.model");
const userModel = require("../models/user.model");
class AdminServices {
    async uploadToCloudinary (file) {
        try {
		const result = await cloudinary.uploader.upload(file.tempFilePath, {
			resource_type: "auto",
		});
		return result.secure_url;
	} catch (error) {
		console.log("Error in uploadToCloudinary", error);
		throw new Error("Error uploading to cloudinary");
	}
    }
    async createSong (files, payload) {
        if(!files || !files.audioFile || !files.imageFile){
            throw new BadRequesError('please upload audio and image file')
        }
        const { title, artist, albumId, duration } = payload
        if(!title || !artist || !albumId || !duration) {
            throw new BadRequesError('Missing required information')
        }
        const audioFile = files.audioFile;
		const imageFile = files.imageFile;

        const audioUrl = await this.uploadToCloudinary(audioFile);
		const imageUrl = await this.uploadToCloudinary(imageFile);

		const song = new songModel({
			title,
			artist,
			audioUrl,
			imageUrl,
			duration,
			albumId: albumId || null,
		});

        await song.save();
        if (albumId) {
            await albumsModel.findByIdAndUpdate(
                albumId,
                { $push: { songs: song._id } },
                { new: true }
            );
        }
        return song
    }

    async deleteSong(id) {
        if(!id) {
            throw new BadRequesError('no id provided')
        }
        const song = songModel.findById(id)
        if(!song) {
            throw new NotFoundError('Song not found')
        }
        if(song.albumId){
            await albumsModel.findByIdAndUpdate(
                song.albumId,
                { $pull: { songs: song._id } },
                { new: true }
            );
        }
        return await songModel.findByIdAndDelete(id)
    }

    async createAlbum(file, payload) {
       const { title, artist, releaseYear } = payload;
	   const { imageFile } = file;

       const imageUrl = await this.uploadToCloudinary(imageFile);
       const album = await albumsModel.create({
           title,
           artist,
           imageUrl,
           releaseYear,
       });
       return album
    }

    async deleteAlbum (id) {
        if(!id) {
            throw new BadRequesError('no id provided')
        }
        await songModel.deleteMany({albumId: id})
        return await albumsModel.findByIdAndDelete(id)
    }
    async getStats() {
	
		const [totalSongs, totalAlbums, totalUsers, uniqueArtists] = await Promise.all([
			songModel.countDocuments(),
			albumModel.countDocuments(),
			userModel.countDocuments(),

			songModel.aggregate([
				{
					$unionWith: {
						coll: "albums",
						pipeline: [],
					},
				},
				{
					$group: {
						_id: "$artist",
					},
				},
				{
					$count: "count",
				},
			]),
		]);

		return {
			totalAlbums,
			totalSongs,
			totalUsers,
			totalArtists: uniqueArtists[0]?.count || 0,
        }
    }
}

module.exports = new AdminServices