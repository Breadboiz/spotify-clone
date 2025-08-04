const { CREATED } = require('../core/success.response')
const AuthService = require('../services/auth.services')

class AuthController {
    auth = async (req, res, next) => {
       new CREATED({
            message: 'Success',
            metadata: await AuthService.auth(req.body)
        }).send(res)
    }
}

module.exports = new AuthController