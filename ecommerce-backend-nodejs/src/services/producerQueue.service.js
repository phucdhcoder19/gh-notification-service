"use strict";

const { connectToRabbitMQ } = require("../configs/init.rabbit");

class ProducerQueueService {
  async sendCreateProductMessage(payload) {
    try {
      const { channel, connection } = await connectToRabbitMQ();
      const queueName = "create-product-queue";
      await channel.assertQueue(queueName, { durable: true });
      channel.sendToQueue(queueName, Buffer.from(JSON.stringify(payload)), {
        persistent: true,
      });
      console.log(`Product creation message sent: ${JSON.stringify(payload)}`);
      setTimeout(() => {
        connection.close();
      }, 500);
    } catch (error) {
      console.error("Error sending create product message:", error);
      throw error;
    }
  }
}

module.exports = new ProducerQueueService();
