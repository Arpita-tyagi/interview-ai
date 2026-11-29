const express = require("express")
const authRouter = express.Router()
const  authController  = require("../controllers/auth.controller")
const authMiddleware = require("../middlewares/auth.middleware")

/**
 * @routes POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register", authController.registerUserController);

/**
 * @routes POST /api/auth/login
 * @description Login a user with email and password
 * @abstract Public 
 */
authRouter.post("/login", authController.loginUserController);

/**
 * @routes GET/api/auth/logout
 * @description clear the token from user cookie and add token to blacklist
 * @access Public 
 */

authRouter.get("/logout", authController.logoutUserController )

/**
 * @routes GET /api/auth/get-me
 * @description get the current logged in user details 
 * @access Private 
 */

authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController) 
module.exports = authRouter