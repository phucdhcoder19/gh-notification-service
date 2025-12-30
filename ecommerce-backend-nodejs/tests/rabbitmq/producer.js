const amqp = require("amqplib");
const messages = "Hello, RabbitMQ for Hoang Phuc";

const runProducer = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const queueName = "test_topic";
    await channel.assertQueue(queueName, { durable: true });
    //send messages to consumer channel
    channel.sendToQueue(queueName, Buffer.from(messages), { persistent: true });
    console.log("Message sent:", messages);
    await channel.close();
    await connection.close();
  } catch (error) {
    console.error("Error in producer:", error);
  }
};

runProducer().catch((error) => console.error("Unhandled error:", error));
