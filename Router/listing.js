const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner,validateListing } = require("../middleware.js");
const listingControllers  = require("../controllers/listings.js");

router
    .route("/" )
    .get( wrapAsync (listingControllers.index ))
    .post( isLoggedIn, 
    validateListing , 
    wrapAsync ( listingControllers.createListing ))

router.get("/new", isLoggedIn, listingControllers.renderNewForm);

router
    .route("/:id")
    .get( wrapAsync (listingControllers.showListing))
    .put( isLoggedIn, isOwner, validateListing, wrapAsync( listingControllers.updateListing ))
    .delete( isLoggedIn, isOwner, wrapAsync( listingControllers.deleteListings));

// edit and update route
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync ( listingControllers.renderEditForm));


module.exports = router ;