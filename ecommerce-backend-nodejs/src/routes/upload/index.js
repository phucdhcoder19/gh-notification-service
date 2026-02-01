"use strict";
const express = require("express");
const UploadController = require("../../controllers/upload.controller");
const router = express.Router();
const asyncHandler = require("../../helpers/asyncHandler");
const { uploadDisk, uploadMemory } = require("../../configs/multer.config");
// const { authentication } = require("../../auth/authUtils");

router.post("/upload", asyncHandler(UploadController.uploadFile));

router.post(
  "/product/thumb",
  uploadDisk.single("file"),
  asyncHandler(UploadController.uploadfileThumb)
);

router.post(
  "/product/bucket",
  uploadMemory.single("file"),
  asyncHandler(UploadController.uploadFileS3)
);

module.exports = router;
