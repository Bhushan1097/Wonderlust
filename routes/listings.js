const express= require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {isLoggedIn,isOwner}=require("../utils/middleware.js");
const {listingSchema}=require("../schema.js");
const Listing = require("../models/listing.js");
const listingController= require("../controllers/listing.js");



const validateListings = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        // Extract error messages from the validation details
        const errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    }
    next(); // Proceed to the next middleware if validation passes
  };

  // index route show all listings

  router.get("/",wrapAsync(listingController.index));
 
   // New route 
    
  router.get("/new",isLoggedIn,wrapAsync(listingController.newListing));
    
    // show route 
    router.get("/:id",wrapAsync(listingController.showListing));

    // create route
    router.post("/",isLoggedIn,validateListings,wrapAsync(listingController.createListing));
    
    //edit route
    
    router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.editListing));
    
    // update route
    
    router.put("/:id",isLoggedIn,isOwner,validateListings,wrapAsync(listingController.updateListing));
    
    //Delete route
    
    router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.deletelisting));

module.exports=router;