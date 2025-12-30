"use strict";

const { consumerToQueue } = require("./src/services/consumerQueue.service");
const queueName = "test_topic";

consumerToQueue(queueName)
  .then(() => {
    console.log(`Consumer service started for queue: ${queueName}`);
  })
  .catch((error) => {
    console.error("Failed to start consumer service:", error);
  });
