"use strict";
const UploadService = require("../services/upload.service");
const { SuccessResponse } = require("../core/success.response");
const { BadRequestError } = require("../core/error.response");

class UploadController {
  uploadFile = async (req, res, next) => {
    const result = await UploadService.uploadImageFromUrl(req.file);
    new SuccessResponse({
      message: "Upload file success",
      metadata: result,
    }).send(res);
  };

  uploadfileThumb = async (req, res, next) => {
    const { file } = req;
    if (!file) {
      throw new BadRequestError("File not found");
    }
    new SuccessResponse({
      message: "Upload file thumb success",
      metadata: await UploadService.uploadImageFromLocal({
        filePath: file.path,
        folderName: "product/8049",
        newFileName: "thumb",
      }),
    }).send(res);
  };

  uploadFileS3 = async (req, res, next) => {
    const { file } = req;
    if (!file) {
      throw new BadRequestError("File not found");
    }
    new SuccessResponse({
      message: "Upload file to S3 success",
      metadata: await UploadService.uploadImageFromLocalS3({ file }),
    }).send(res);
  };
}
module.exports = new UploadController();
