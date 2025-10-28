
const BaseService = require("../../services/base.service")
const UserModel = require("./user.model")

class UserService extends BaseService {
    getUserPublicProfile (user) {
        return {
            _id: user._id, 
            name: user.name,
            email: user.email,
            role: user.role,
            gender: user.gender,
            status: user.status,
            address: user.address,
            phone: user.phone,
            image: user.image 
        }
    }
    
}

const userSvc = new UserService(UserModel)
module.exports = userSvc 

/*
const UserModel = require("./user.model")
class UserService {
    createUser = async (data) => {
        try {
            const user = new UserModel(data);
            return await user.save()

        }catch(exception){
            throw exeption
        }
    }
}
const userSvc = new UserService()
module.exports = userSvc 
*/
