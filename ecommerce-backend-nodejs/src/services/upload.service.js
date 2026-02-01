"use strict";
const cloudinary = require("../configs/cloudinary.config");
const {
  s3,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} = require("../configs/s3.config");
const crypto = require("crypto");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const randomImageName = () => crypto.randomBytes(16).toString("hex");

//1. Upload from url image
class UploadService {
  //upload file use S3client
  uploadImageFromLocalS3 = async ({ file }) => {
    try {
      const imageName = randomImageName();
      const command = new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: imageName || "unknown",
        Body: file.buffer,
        ContentType: "image/jpeg",
      });
      const result = await s3.send(command);
      console.log("S3 Upload Result:", result);
      const signedUrl = await new GetObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: imageName,
      });
      const url = await getSignedUrl(s3, signedUrl, { expiresIn: 3600 });
      console.log("Upload successful. S3 URL:", url);
      return url;
    } catch (error) {
      console.error("Error uploading image to S3:", error);
      throw error;
    }
  };
  //END S3 Service

  uploadImageFromUrl = async (imageUrl, folderName) => {
    try {
      const urlImage =
        "https://i.ytimg.com/vi/dFIhLYlNXtw/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLACKGF0kbFgwJodQgdUuKriH-81Tg";
      const folderName = "product/shopId";
      const newFileName = "test-demo";
      const result = await cloudinary.uploader.upload(urlImage, {
        folder: folderName,
        public_id: newFileName,
        overwrite: true,
      });
      console.log("Upload successful. Cloudinary URL:", result.secure_url);
      return result;
    } catch (error) {
      console.error("Error uploading image to Cloudinary:", error);
      throw error;
    }
  };
  //2 . Upload from local file
  uploadImageFromLocal = async ({
    filePath,
    folderName = "product/8049",
    newFileName,
  }) => {
    try {
      console.log("filePath", filePath);
      const result = await cloudinary.uploader.upload(filePath, {
        folder: folderName,
        public_id: "thumb",
      });
      console.log("Upload successful. Cloudinary URL:", result.secure_url);
      return {
        image_url: result.secure_url,
        shopId: 8409,
      };
    } catch (error) {
      console.error("Error uploading image to Cloudinary:", error);
      throw error;
    }
  };
}
// uploadImageFromUrl().catch((error) => {
//   console.error("Error in uploadImageFromUrl:", error);
// });

module.exports = new UploadService();
