const express = require("express");
const app = express();
const port = 3001;
const path = require("path");
const ejsMate=require("ejs-mate");
const methodOverride = require("method-override");
const ExpressError=require("./utils/ExpressError.js");
const session=require("express-session");
const flash = require('connect-flash');
const listingsRouter=require("./routes/listings.js");
const passport=require("passport");
const LocalStartegy=require("passport-local");
const userRouter=require("./routes/users.js");
const reviewsRouter=require("./routes/reviews.js");



// Connect to MongoDB using Mongoose
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const User = require("./models/user.js");


// Set up middleware and configurations for Express
app.set("view engine", "ejs"); // Setting EJS as the template engine
app.set("views", path.join(__dirname, "views")); // Setting the directory for views
app.use(express.static(path.join(__dirname, "public"))); // Serving static files from the "public" directory
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded form data
app.use(methodOverride("_method")); // Override HTTP methods (for PUT/DELETE requests in forms)
app.engine("ejs",ejsMate);

//connecting mongoose 
main()
  .then(() => {
    console.log("Connection to MongoDB successful");
  })
  .catch((err) => {
    console.log(err); // Log connection errors
  });


// Async function to establish the MongoDB connection
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const sessionOptions={
  secret:"mysecretcode",
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now()+7*1000*60*60*24,
    maxAge:7*1000*60*60*24,
    httpOnly:true,
  },
};

app.use(session(sessionOptions));
app.use(flash());


// passport middleware

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStartegy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.get("/",(req,res)=>{
  res.send("Hi! server working properly");
});

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user; // Make req.user available in templates
  next();
});




app.use("/",userRouter);
app.use("/listings",listingsRouter);
app.use("/listings/:id/reviews",reviewsRouter);


// page non found error middleware
app.all("*",(req,res,next)=>{
  next(new ExpressError(404,"page not found!"));
});

// error handler middleware 
app.use((err,req,res,next)=>{
let {status=500,message="something went wrong!"}=err;
res.status(status).render("listings/error.ejs",{message});
});


// Start the Express server and listen on the specified port
app.listen(port, () => {
  console.log("Server listening on port: ", port);
});

















































// validation for reviews 
//   const validateReviews = (req, res, next) => {
//   const { error } = reviewSchema.validate(req.body);
//   if (error) {
//       // Extract error messages from the validation details
//       const errMsg = error.details.map((el) => el.message).join(", ");
//       throw new ExpressError(400, errMsg);
//   }
//   next(); 
// };

// // creating reviews route 
// app.post("/listings/:id/reviews",validateReviews,wrapAsync(async(req,res,next)=>{

//   let listing= await Listing.findById(req.params.id);
//   let newReview= new Review(req.body.review);

//   listing.reviews.push(newReview);
//   await newReview.save();
//   await listing.save();
//   req.flash("success","New Review Created!");

//   res.redirect(`/listings/${listing._id}`);
// }));

// // Deleting Review
// app.delete("/listings/:id/reviews/:reviewId",async(req,res,next)=>{
// const {id,reviewId}=req.params;
// await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
// await Review.findByIdAndDelete(reviewId);
// req.flash("success","Review Deleted!");
// res.redirect(`/listings/${id}`);

// });
