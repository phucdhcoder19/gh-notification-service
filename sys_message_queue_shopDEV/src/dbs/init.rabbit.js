"use strict";
const amqp = require("amqplib");

const connectToRabbitMQ = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    if (!connection) {
      throw new Error("Connection to RabbitMQ failed.");
    }
    const channel = await connection.createChannel();
    console.log("Connected to RabbitMQ successfully.");
    return { connection, channel };
  } catch (error) {
    console.error("Failed to connect to RabbitMQ:", error);
    throw error;
  }
};

const connectToRabbitMQForTest = async () => {
  try {
    const { connection, channel } = await connectToRabbitMQ();
    //Publish message to a queue
    const queue = "test_queue";
    const message = "Hello, shopDEV! by Hoang Phuc";
    await channel.assertQueue(queue, { durable: false });
    channel.sendToQueue(queue, Buffer.from(message));
    //close connection
    await connection.close();
  } catch (error) {
    console.error("Failed to connect to RabbitMQ for test:", error);
    throw error;
  }
};

const consumerQueue = async (channel, queueName) => {
  try {
    await channel.assertQueue(queueName, { durable: true });
    console.log(`Waiting for messages in ${queueName}`);
    channel.consume(
      queueName,
      (msg) => {
        console.log("Received message:", msg.content.toString());
        //1. Find user following
        //2. send message to user
        //3. yes, ok => success
        //4. error, setup DLX...
      },
      { noAck: true }
    );
  } catch (error) {
    console.error("Failed to consume messages:", error);
    throw error;
  }
};

module.exports = { connectToRabbitMQ, connectToRabbitMQForTest, consumerQueue };
