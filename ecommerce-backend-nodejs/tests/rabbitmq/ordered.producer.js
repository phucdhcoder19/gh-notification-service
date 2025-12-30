"use strict";
const amqp = require("amqplib");

async function consumerOrderedMessage() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();
  const queueName = "ordered-queue-message";
  await channel.assertQueue(queueName, { durable: true });

  for (let i = 0; i < 10; i++) {
    const message = `Ordered Message ${i + 1}`;
    console.log(`message sent: ${message}`);
    channel.sendToQueue(queueName, Buffer.from(message), { persistent: true });
  }

  setTimeout(() => {
    connection.close();
  }, 1000);
}

consumerOrderedMessage().catch((error) =>
  console.error("Error in ordered message producer:", error)
);
