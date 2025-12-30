"use strict";

const {
  pushNotiToSystem,
  listNotiByUser,
} = require("../services/notification.service");
const { OK, Created, SuccessResponse } = require("../core/success.response");

class NotificationController {
  static pushNotiToSystem = async (req, res, next) => {
    new Created({
      message: "Push notification successfully",
      metadata: await pushNotiToSystem(req.body),
    }).send(res);
  };
  static listNotiByUser = async (req, res, next) => {
    new OK({
      message: "List notification successfully",
      metadata: await listNotiByUser(req.query),
    }).send(res);
  };
}

module.exports = NotificationController;
