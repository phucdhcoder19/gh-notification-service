"use strict";

const { consumerQueue, connectToRabbitMQ } = require("../dbs/init.rabbit");

const messageService = {
  consumerToQueue: async (queueName) => {
    try {
      const { channel, connection } = await connectToRabbitMQ();
      await consumerQueue(channel, queueName);
    } catch (error) {
      console.error("Error in consumerToQueue service:", error);
      throw error;
    }
  },

  //case processsing
  consumerToQueueNormal: async (queueName) => {
    try {
      const { channel, connection } = await connectToRabbitMQ();
      const notiQueue = "notificationQueueProcess";
      const timeExpiration = 15000; //15s
      channel.consume(notiQueue, (msg) => {
        console.log("Processing:", msg.content.toString());

        const isError = true; // cố tình fail

        if (isError) {
          channel.nack(msg, false, false); // ❗ đẩy DLX
        } else {
          channel.ack(msg);
        }
      });
    } catch (error) {
      console.error("Error in consumerToQueueNormal service:", error);
      throw error;
    }
  },

  //case processsing
  consumerToQueueFailed: async (queueName) => {
    try {
      const { channel, connection } = await connectToRabbitMQ();
      const notificationExchangeDLX = "notificationExDLX"; //notification direct exchange
      const notificationRoutingKeyDLX = "notificationRoutingKeyDLX"; //notification direct exchange
      const notiQueueHandler = "notificationQueueHotFix"; //assert queue for DLX

      await channel.assertExchange(notificationExchangeDLX, "direct", {
        durable: true,
      });

      const queueResult = await channel.assertQueue(notiQueueHandler, {
        exclusive: false,
      });

      await channel.bindQueue(
        queueResult.queue,
        notificationExchangeDLX,
        notificationRoutingKeyDLX
      );

      channel.consume(
        queueResult.queue,
        (msg) => {
          console.log(
            "Received message in DLX handler:",
            msg.content.toString()
          );
        },
        { noAck: true }
      );
    } catch (error) {
      console.error("Error in consumerToQueueFailed service:", error);
      throw error;
    }
  },
};

module.exports = messageService;
