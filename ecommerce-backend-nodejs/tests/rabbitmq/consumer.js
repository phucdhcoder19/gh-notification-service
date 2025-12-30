const amqp = require("amqplib");

const runConsumer = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const queueName = "test_topic";
    await channel.assertQueue(queueName, { durable: true });
    //send messages to consumer channel
    channel.consume(
      queueName,
      (message) => {
        console.log("Received message:", message.content.toString());
      },
      {
        noAck: true,
      }
    );
  } catch (error) {
    console.error("Error in consumer:", error);
  }
};

runConsumer().catch((error) => console.error("Unhandled error:", error));
