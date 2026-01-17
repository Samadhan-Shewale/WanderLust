const express = require("express");
const router = express.Router( );     //  { mergeParams : true } ---> merging parameters 
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userControllers = require("../controllers/users.js");

router.get("/signup", userControllers.renderSignupForm);

router.post("/signup", wrapAsync( userControllers.signupUser));

router.get("/login", userControllers.renderLoginForm);

router.post(
    "/login", 
   saveRedirectUrl,
    passport.authenticate("local",{failureRedirect : "/login", failureFlash : true }),
    userControllers.newUser
);

router.get("/logout", userControllers.logoutUser)

module.exports = router;