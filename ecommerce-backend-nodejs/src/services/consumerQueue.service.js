"use strict";

const { connectToRabbitMQ } = require("../configs/init.rabbit");

class ConsumerCreateProductMessage {
  async consumeCreateProductMessage() {
    try {
      const { channel, connection } = await connectToRabbitMQ();
      const queueName = "create-product-queue";
      await channel.assertQueue(queueName, { durable: true });
      console.log(
        "Waiting for messages in %s. To exit press CTRL+C",
        queueName
      );
      channel.consume(
        queueName,
        (msg) => {
          if (msg !== null) {
            const productData = JSON.parse(msg.content.toString());
            console.log(
              `Received product creation message: ${JSON.stringify(
                productData
              )}`
            );
            channel.ack(msg);
          }
        },
        { noAck: false }
      );
    } catch (error) {
      console.error("Error consuming create product message:", error);
      throw error;
    }
  }
}

module.exports = new ConsumerCreateProductMessage();
