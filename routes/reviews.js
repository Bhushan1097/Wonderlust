const express= require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {reviewSchema}=require("../schema.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const User = require("../models/user.js");
const { isLoggedIn,isReviewAuthor } = require("../utils/middleware.js");
const reviewController = require("../controllers/review.js");



// validation for reviews 
const validateReviews = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        // Extract error messages from the validation details
        const errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    }
    next(); 
  };
  
  // creating reviews route 
  router.post("/",validateReviews,isLoggedIn,wrapAsync(reviewController.createReview));
  
  // Deleting Review
  router.delete("/:reviewId",isLoggedIn,isReviewAuthor,reviewController.deleteReview);

  module.exports=router;