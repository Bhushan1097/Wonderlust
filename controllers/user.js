const User = require("../models/user.js");

module.exports.renderSignup=(req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.signupUser=async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ username, email });

        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) {
                return next(err); // Pass the error to the error-handling middleware
            }
            req.flash("success", "Welcome to Wanderlust!");
            return res.redirect("/listings"); // Ensure only one response is sent
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

module.exports.renderLogin=(req,res)=>{
    res.render("users/login.ejs");
};

module.exports.loginUser=async(req,res)=>{
    req.flash("success", "Logged In!");
    console.log("Url",res.locals.redirectUrl);
    res.redirect(res.locals.redirectUrl);
};


module.exports.logoutUser=(req, res, next) => {
    req.logOut((err) => {
        if (err) {
            req.flash("error", "Error logging out: " + err.message);
            return next(err); // Pass the error to the error handler
        }
        req.flash("success", "You are logged out!");
        res.redirect("/listings"); // Redirect to login or home page
    });
}