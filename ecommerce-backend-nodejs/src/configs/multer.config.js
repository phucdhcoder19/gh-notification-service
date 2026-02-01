"use strict";
const multer = require("multer");

const uploadMemory = multer({
  storage: multer.memoryStorage(),
});

const uploadDisk = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./src/uploads"); // Specify the destination directory
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + "-" + file.originalname); // Specify the file name
    },
  }),
});

module.exports = {
  uploadMemory,
  uploadDisk,
};
