"use strict";

const redisClient = require("./redis.service");
const {
  reservationInventory,
} = require("../models/repositories/inventory.repo");

const acquiredLock = async (productId, quantity, cartId) => {
  const key = `lock_v2025_${productId}`;
  const retryTimes = 10;
  const expire = 3000; // 3s

  for (let i = 0; i < retryTimes; i++) {
    // SETNX equivalent trong redis v4
    const result = await redisClient.set(key, cartId, {
      NX: true,
      PX: expire,
    });

    console.log("acquiredLock - result:", result);

    if (result === "OK") {
      const isReservation = await reservationInventory({
        productId,
        quantity,
        cartId,
      });

      if (isReservation.modifiedCount) {
        return key;
      }

      // rollback nếu reserve fail
      await redisClient.del(key);
      return null;
    }

    // retry sau 50ms
    await new Promise((resolve) => setTimeout(resolve, 50));
  }

  return null;
};

const releaseLock = async (keyLock) => {
  return await redisClient.del(keyLock);
};

module.exports = {
  acquiredLock,
  releaseLock,
};
