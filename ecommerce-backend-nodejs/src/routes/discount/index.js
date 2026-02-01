"use strict";

const express = require("express");
const router = express.Router();
const DiscountController = require("../../controllers/discount.controller");
const { authenticationV2 } = require("../../auth/authUtils");
router.get(
  "/list_product_code",
  DiscountController.getAllDiscountCodesWithProducts
);
router.post("/amount", (req, res) => res.json({ amount: 1000 }));

router.use(authenticationV2);
router.post("/", DiscountController.createDiscountCode);
router.get("/", DiscountController.getAllDiscountCodesByShop);

module.exports = router;
