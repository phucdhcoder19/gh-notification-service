"use strict";
const Notification = require("../models/notification.model");
const pushNotiToSystem = async ({
  type = "SHOP-001",
  senderId = 1,
  receivedId = 1,
  content,
  options = {},
}) => {
  let noti_content;

  if (type === "SHOP-001") {
    noti_content = `A shop you follow has a new product: ${content}`;
  } else if (type === "PROMOTION-001") {
    // other type notification
    noti_content = "A shop you follow add new voucher";
  }

  const newNoti = await Notification.create({
    noti_type: type,
    noti_senderId: senderId,
    noti_receivedId: receivedId,
    noti_content,
    noti_options: options,
  });

  return newNoti;
};

const listNotiByUser = async ({ userId = 1, type = "All", isRead = 0 }) => {
  const match = { noti_receivedId: userId };
  if (type !== "All") {
    match["noti_type"] = type;
  }

  return await Notification.aggregate([
    {
      $match: match,
    },
    {
      $project: {
        noti_type: 1,
        noti_senderId: 1,
        noti_receivedId: 1,
        noti_content: 1,
        noti_options: 1,
        createdAt: 1,
      },
    },
  ]);
};

module.exports = {
  pushNotiToSystem,
  listNotiByUser,
};
