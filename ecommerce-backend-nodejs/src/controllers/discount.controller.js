"use strict";

const { SuccessResponse } = require("../core/success.response");
const DiscountService = require("../services/discount.service");

class DiscountController {
  // 1. create discount code
  createDiscountCode = async (req, res, next) => {
    console.log("Create discount code controller:", req.body);
    new SuccessResponse({
      message: "Create new discount code success",
      metadata: await DiscountService.createDiscountCode({
        ...req.body,
        shopId: req.user.userId,
      }),
    }).send(res);
  };

  getAllDiscountCodesWithProducts = async (req, res, next) => {
    new SuccessResponse({
      message: "Get all discount codes with products success",
      metadata: await DiscountService.getAllDiscountCodesWithProduct({
        ...req.query,
      }),
    }).send(res);
  };

  getAllDiscountCodesByShop = async (req, res, next) => {
    new SuccessResponse({
      message: "Get all discount codes by shop success",
      metadata: await DiscountService.getAllDiscountCodesByShop({
        shopId: req.user.userId,
        ...req.query,
      }),
    }).send(res);
  };

  getDiscountAmount = async (req, res, next) => {
    console.log("Discount route loaded");
    new SuccessResponse({
      message: "Get discount amount success",
      metadata: await DiscountService.getDiscountAmount({
        ...req.body,
      }),
    }).send(res);
  };
}

module.exports = new DiscountController();
