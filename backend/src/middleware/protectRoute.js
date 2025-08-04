const { ForbiddenError } = require("../core/error.response")
const {clerkClient} = require('@clerk/express')
const {getAuth} = require("@clerk/express")

const protectRoute = (req, res, next) => {
    const {userId} = getAuth(req)
    if(!userId) {
         return res.status(403).json({ "message": "Unauthorized" })
    }
      next()
}

const isAdmin = async (req, res, next) => {
    const {userId} = getAuth(req)
    if(!userId) {
       return res.status(403).json({ "message": "Unauthorized" })
    }
   const currentUser = await clerkClient.users.getUser(userId)
   const isAdmin = process.env.EMAIL_ADMIN === currentUser.primaryEmailAddress?.emailAddress
   if(!isAdmin) {
        return res.status(403).json({ "message": "Unauthorized" })
   }
   else{
    next()
   }
}
module.exports = {
    protectRoute,
    isAdmin
}