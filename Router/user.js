const express = require("express");
const router = express.Router( );     //  { mergeParams : true } ---> merging parameters 
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userControllers = require("../controllers/users.js");

router
    .route("/signup")
    .get( userControllers.renderSignupForm)
    .post(wrapAsync( userControllers.signupUser));


router
    .route("/login")
    .get( userControllers.renderLoginForm)
    .post( saveRedirectUrl,
        passport.authenticate("local",{failureRedirect : "/login", failureFlash : true }),
        userControllers.newUser
);

router.get("/logout", userControllers.logoutUser)

module.exports = router;