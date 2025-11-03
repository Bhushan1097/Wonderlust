const Listing = require("../models/listing.js");
const Review = require("../models/review.js");


    module.exports.isLoggedIn = (req, res, next) => {
        if (!req.isAuthenticated()) {
            req.flash("error", "You are not logged in!");
            
            // Store the intended URL in session to redirect after login
            req.session.redirectUrl = req.originalUrl || '/';
    
            return res.redirect("/login"); // Stop execution after redirect
        }
        next();
    };
    
    module.exports.saveRedirectUrl = (req, res, next) => {
        if (req.session.redirectUrl) {
            res.locals.redirectUrl = req.session.redirectUrl; // Make URL available in views
            delete req.session.redirectUrl; // Remove it from session after use
        } else {
            res.locals.redirectUrl = "/listings"; // Provide default fallback
        }
        next();
    };
    


module.exports.isOwner = async(req, res, next) => {
    let {id}=req.params;
    let listing= await Listing.findById(id);
    if (!listing.owner._id.equals(res.locals.currUser._id)){
       req.flash("error","You Are Not Owner!");
       return res.redirect(`/listings/${id}`);
    }
    next();
};



module.exports.isReviewAuthor = async(req, res, next) => {
    let {id,reviewId}=req.params;
    let review= await Review.findById(reviewId);
    if (!review.author.equals(res.locals.currUser._id)){
       req.flash("error","You Are Not Author!");
       return res.redirect(`/listings/${id}`);
    }
    next();
};

