"use strict";
const cloudinary = require("cloudinary").v2;
console.log(process.env.CLOUDINARY_API_KEY);

cloudinary.config({
  // cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  // api_key: process.env.CLOUDINARY_API_KEY,
  // api_secret: process.env.CLOUDINARY_API_SECRET,
  cloud_name: "djr25cjss",
  api_key: "929459621341579",
  api_secret: "XZlW-ox3jsxECYJ38FavBGWL4P4",
});

module.exports = cloudinary;
