"use strict";
const amqp = require("amqplib");

async function consumerOrderedMessage() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();
  const queueName = "ordered-queue-message";
  await channel.assertQueue(queueName, { durable: true });

  //set prefetch toi 1 de dam bao tin nhan duoc xu ly theo thu tu
  channel.prefetch(1);

  channel.consume(queueName, (msg) => {
    const message = msg.content.toString();
    setTimeout(() => {
      console.log(`message received: ${message}`);
      channel.ack(msg);
    }, Math.random() * 1000);
  });
}

consumerOrderedMessage().catch((error) =>
  console.error("Error in ordered message producer:", error)
);
