const User = require("../models/user.js");

module.exports.renderSignupForm =  (req,res) =>{
    res.render("users/signup.ejs")
};

module.exports.signupUser = async(req,res,next) =>{
    try{
        let { username, email, password } = req.body;
        let user = new User( {email, username });
        let registeredUser  = await User.register(user, password );
        req.login(registeredUser, (err) =>{
            if(err){
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!");
            return res.redirect("/listings");
        })
    }catch(err){
        req.flash("error", err.message );
        return res.redirect("/signup");
    }
}

module.exports.renderLoginForm =  (req,res) =>{
    return res.render("users/login.ejs");
}

module.exports.newUser = async (req,res) =>{
        req.flash("success","Welcome back to wanderlust !");
        // when without logged in user trying to delete review 
        // redirect() not handle delete request 
        if( res.locals.redirectUrl){
            res.locals.redirectUrl = res.locals.redirectUrl.split("/reviews")[0] ;
        }
        let redirectUrl = res.locals.redirectUrl || "/listings" ;
        res.redirect( redirectUrl);
}

module.exports.logoutUser  = ( req, res, next ) =>{
    req.logout( (err) =>{
        if(err){
            return next(err);
        }
        req.flash("success", "you are logged out!");
        res.redirect("/listings");
    })
}