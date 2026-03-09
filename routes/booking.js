const express = require("express");
const router = express.Router();
const Booking = require("../models/booking");
const Listing = require("../models/listing");
const { isLoggedIn } = require("../middleware");

// Create booking
router.post("/:id/book", isLoggedIn, async (req, res) => {

    const { checkIn, checkOut } = req.body;

    const listing = await Listing.findById(req.params.id);

    const days =
        (new Date(checkOut) - new Date(checkIn)) /
        (1000 * 60 * 60 * 24);

    const totalPrice = days * listing.price;

    const booking = new Booking({
        listing: listing._id,
        user: req.user._id,
        checkIn,
        checkOut,
        totalPrice
    });

    await booking.save();

    req.flash("success", "Booking Confirmed!");
    res.redirect(`/listings/${listing._id}`);
});

module.exports = router;