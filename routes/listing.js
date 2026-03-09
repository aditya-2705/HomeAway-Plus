const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const { listingSchema } = require("../schema.js");
const { isLoggedIn, isOwner } = require("../middleware.js");
const listingController = require("../controllers/listings.js");


// ✅ Validation Middleware
const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);

  if (error) {
    let errMsg = error.details.map(el => el.message).join(",");
    throw new Error(errMsg);
  } else {
    next();
  }
};


// ==============================
// 📌 INDEX + CREATE
// ==============================
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    validateListing,
    wrapAsync(listingController.createListing)
  );


// ==============================
// 📌 NEW FORM
// ==============================
router
  .route("/new")
  .get(isLoggedIn, listingController.renderNewForm);


// ==============================
// 📌 SHOW + UPDATE + DELETE
// ==============================
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
  );


// ==============================
// 📌 EDIT FORM
// ==============================
router
  .route("/:id/edit")
  .get(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm)
  );


module.exports = router;