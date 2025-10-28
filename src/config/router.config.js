const router = require("express").Router()
const homeCtrl = require("../modules/home/home.controller")
const authCtrl = require("../modules/auth/auth.controller")
const auth = require("../middleware/auth.middleware")
const authRouter = require("../modules/auth/auth.router")
const homeRouter = require("../modules/home/home.router")



router.use(homeRouter)
router.use('/auth', authRouter)


module.exports = router; 
