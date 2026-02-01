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
module.exports = { connectToRabbitMQ };
