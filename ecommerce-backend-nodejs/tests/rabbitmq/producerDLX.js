const amqp = require("amqplib");

const runProducer = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const notificationExchange = "notificationEx"; //notification direct exchange
    const notiQueue = "notificationQueueProcess"; //assert queue for DLX
    const notificationExchangeDLX = "notificationExDLX"; //notification direct exchange
    const notificationRoutingKeyDLX = "notificationRoutingKeyDLX"; //notification direct exchange

    //1. create exchange and queue
    await channel.assertExchange(notificationExchange, "direct", {
      durable: true,
    });

    //2. create queue
    const queueResult = await channel.assertQueue(notiQueue, {
      exclusive: false,
      messageTtl: 10000, // 10s
      deadLetterExchange: notificationExchangeDLX,
      deadLetterRoutingKey: notificationRoutingKeyDLX,
    });

    //3 .bind queue to exchange
    await channel.bindQueue(
      queueResult.queue,
      notificationExchange,
      notificationRoutingKeyDLX
    );

    //4 .Send message to exchange
    const msg = "a new product has been created";
    await channel.publish(
      notificationExchange,
      notificationRoutingKeyDLX,
      Buffer.from(msg),
      {
        persistent: true, //time to live 10s
      }
    );
    setTimeout(() => {
      connection.close();
      process.exit(0);
    }, 500);
  } catch (error) {
    console.error("Error in producer:", error);
  }
};

runProducer().catch((error) => console.error("Unhandled error:", error));
