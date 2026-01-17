const Listing = require("./models/listing.js");
const {listingSchema, reviewSchema } = require("./schema.js");          // schema validator surver side ( Joi )
const ExpressError = require("./utils/ExpressError.js");   // custom express-error handler class
const Review = require("./models/review.js");
module.exports.isLoggedIn = ( req,res,next) =>{

    if( !req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in" );
        res.redirect("/login");
    }
    next();
}

module.exports.saveRedirectUrl = (req, res, next) =>{
    if( req.session.redirectUrl ){
        res.locals.redirectUrl =  req.session.redirectUrl ;
    }
    next();
}


module.exports.isOwner = async(req,res,next ) =>{
    const {id} = req.params;
    let listing = await Listing.findById(id);

    if( ! res.locals.curUser){
        return this.isLoggedIn
    }
    if( !listing.owner._id.equals( res.locals.curUser._id) ){      
        req.flash("error", "you are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next(); 
}

module.exports.isReviewAuthor = async(req,res,next ) =>{
    let { id , reviewId } = req.params;
    let review = await Review.findById(reviewId);
    
    if( ! res.locals.curUser){
        return this.isLoggedIn
    }

    if( !review.author._id.equals( res.locals.curUser._id)){
        req.flash("error", "you don't have permission to delete review");
        return  res.redirect(`/listings/${id}`);
    }
    next(); 
}

module.exports.validateListing = (req,res, next ) =>{
    let {error } = listingSchema.validate(req.body);
    if( error ){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg );
    }else{
        next();
    }
}

module.exports.validateReview = (req,res, next ) =>{
    let {error } = reviewSchema.validate(req.body);
    if( error ){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg );
    }else{
        next();
    }
}
