const { SuccessResponese } = require("../core/success.response");
const userServices = require("../services/user.services");
const {getAuth} = require("@clerk/express")
class UserController{
   getUserlist = async (req, res, next) => {
     const {userId} = getAuth(req)
       new SuccessResponese({
           message: 'Success',
           metadata: await userServices.getAllUser(userId)
       }).send(res)
   }
}

module.exports = new UserController