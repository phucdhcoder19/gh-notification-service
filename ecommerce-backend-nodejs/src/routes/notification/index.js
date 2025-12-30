"use strict";
const express = require("express");
const NotificationController = require("../../controllers/notification.controller");
const router = express.Router();
const asyncHandler = require("../../helpers/asyncHandler");
const { authenticationV2 } = require("../../auth/authUtils");

router.use(authenticationV2);
router.post(
  "/push-noti",
  asyncHandler(NotificationController.pushNotiToSystem)
);

router.get("/list-noti", asyncHandler(NotificationController.listNotiByUser));
module.exports = router;
