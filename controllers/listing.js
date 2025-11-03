const Listing = require("../models/listing.js");

    module.exports.index=async(req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
    };

    module.exports.newListing=async(req,res)=>{
        res.render("listings/new.ejs");
    };

module.exports.showListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
    .populate("owner")
    .populate({
      path: "reviews",
      populate: { path: "author" },
    });

  if (!listing) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", { listing });
};


    module.exports.createListing=async(req,res)=>{
        let listing = new Listing(req.body.listing);
        console.log(req.user);
        listing.owner=req.user._id;
        console.log(listing.owner);
        await listing.save();
        req.flash("success","New Listing Created!");
        res.redirect("/listings");
      };

    
    module.exports.editListing=async(req,res)=>{
        let {id}=req.params;
        let listing=await Listing.findById(id);
        if (!listing){
          req.flash("error","Listing does not exist!");
          res.redirect("/listings");
        }
        res.render("listings/edit.ejs",{listing});
      };

    module.exports.updateListing=async(req,res)=>{
        let {id}=req.params;
        await Listing.findByIdAndUpdate(id,{...req.body.listing});
        req.flash("success","Listing Updated!");
        res.redirect(`/listings/${id}`);
        };
    
    module.exports.deletelisting=async (req, res) => {
        const { id } = req.params;
        const deletedListing = await Listing.findByIdAndDelete(id);
    
        if (deletedListing) {
          req.flash("success","Listing Deleted!");
          console.log("Deleted Listing:", deletedListing);
        } else {
            console.log("No Listing Found with ID:", id);
        }
    
        res.redirect(`/listings`);
    };

