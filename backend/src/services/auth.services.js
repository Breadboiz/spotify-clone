
const userModel = require('../models/user.model')
const { BadRequesError } = require('../core/error.response')
class AuthService {
    async auth (payload) {
        console.log(payload)
        const {id, firstName, lastName, imageUrl} = payload
        if(!id || !firstName || !lastName || !imageUrl) {
            throw new BadRequesError('Missing required fields')
        }
        const user = await userModel.findOne({clerkId: id})
        if(!user) {
            await userModel.create({
                clerkId: id,
                fullName: `${firstName} ${lastName}`,
                imageUrl
            })
        }
        return user
    }
}

module.exports = new AuthService