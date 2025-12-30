"use strict";

const {
  consumerToQueue,
  consumerToQueueNormal,
  consumerToQueueFailed,
} = require("./src/services/consumerQueue.service");
const queueName = "test_topic";

// consumerToQueue(queueName)
//   .then(() => {
//     console.log(`Consumer service started for queue: ${queueName}`);
//   })
//   .catch((error) => {
//     console.error("Failed to start consumer service:", error);
//   });

//case processing normal
consumerToQueueNormal(queueName)
  .then(() => {
    console.log(`Consumer normal service started`);
  })
  .catch((error) => {
    console.error("Failed to start consumer normal service:", error);
  });
//case processing failed
consumerToQueueFailed(queueName)
  .then(() => {
    console.log(`Consumer failed service started`);
  })
  .catch((error) => {
    console.error("Failed to start consumer failed service:", error);
  });
