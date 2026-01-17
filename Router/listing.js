const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner,validateListing } = require("../middleware.js");
const listingControllers  = require("../controllers/listings.js");
// index route 
router.get("/", wrapAsync (listingControllers.index ));

// new route 
router.get("/new", isLoggedIn, listingControllers.renderNewForm);

// show route
router.get("/:id",  wrapAsync (listingControllers.showListing));

// create route 
router.post("/",
    isLoggedIn, 
    validateListing , 
    wrapAsync ( listingControllers.createListing ));

// edit and update route
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync ( listingControllers.renderEditForm));

// update route
router.put("/:id", 
    isLoggedIn,
    isOwner,
    validateListing, 
    wrapAsync ( listingControllers.updateListing ));

// delete route  
router.delete("/:id", 
    isLoggedIn, 
    isOwner,
    wrapAsync ( listingControllers.deleteListings));

module.exports = router ;