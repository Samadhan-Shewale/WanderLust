const express = require("express");
const router = express.Router( );     //  { mergeParams : true } ---> merging parameters 
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

router.get("/signup", (req,res) =>{
    res.render("users/signup.ejs")
});

router.post("/signup", wrapAsync(async(req,res,next) =>{
    try{
        let { username, email, password } = req.body;
        let user = new User( {email, username });
        let registeredUser  = await User.register(user, password );
        req.login(registeredUser, (err) =>{
            if(err){
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
        })
    }catch(err){
        req.flash("error", err.message );
        res.redirect("/signup");
    }

}));

router.get("/login", (req,res) =>{
    res.render("users/login.ejs");
});

router.post(
    "/login", 
   saveRedirectUrl,
    passport.authenticate("local",{failureRedirect : "/login", failureFlash : true }),
    async (req,res) =>{
        req.flash("success","Welcome back to wanderlust !");

        // when without logged in user trying to delete review 
        // redirect() not handle delete request 
        if( res.locals.redirectUrl){
            res.locals.redirectUrl = res.locals.redirectUrl.split("/reviews")[0] ;
        }
        let redirectUrl = res.locals.redirectUrl || "/listings" ;
        res.redirect( redirectUrl);
});

router.get("/logout", ( req, res, next ) =>{
    req.logout( (err) =>{
        if(err){
            return next(err);
        }
        req.flash("success", "you are logged out!");
        res.redirect("/listings");
    })
})

module.exports = router;