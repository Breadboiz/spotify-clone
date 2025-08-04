const userModels = require('../models/user.model')

class UserServices {
    getAllUser = async (id) => {
        const result = await userModels.find({clerkId: {$ne: id}})
        console.log("result")
        return result
    }
    
}

module.exports = new UserServices