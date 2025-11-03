const express= require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const passport = require("passport");
const {saveRedirectUrl}=require("../utils/middleware.js");
const userController = require("../controllers/user.js");


//render signup
router.get("/signup",userController.renderSignup);

//post signup
router.post("/signup",wrapAsync(userController.signupUser));

//login route 
router.get("/login",userController.renderLogin);

//post login 
router.post("/login",saveRedirectUrl,passport.authenticate("local",{
    failureRedirect:"/login",
    failureFlash:true,
    }),
    wrapAsync(userController.loginUser));

// logout route
router.get("/logout", userController.logoutUser);

module.exports=router;

