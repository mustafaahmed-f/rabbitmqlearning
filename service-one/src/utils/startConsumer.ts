import { ConsumeMessage } from "amqplib";
import { generateQueueName } from "./generateQueueName.js";
import { createChannel, getRabbitConnection } from "./rabbit.js";
import { generateExhangeName } from "./generateExhangeName.js";

export async function startConsumer() {
  const channel = await createChannel();

  // ==================================================================
  // ==================================================================

  const ordersExchange = generateExhangeName("Orders");
  const dltExchange = generateExhangeName("dlex");
  const ordersQueue = generateQueueName("Orders");
  const retryQueue = generateQueueName("retry");
  const dltQueue = generateQueueName("dlqu");

  const ordersKey = "ordersKey";
  const deadLetterKey = "deadKey";

  await channel.assertQueue(ordersQueue, {
    deadLetterExchange: dltExchange,
    deadLetterRoutingKey: deadLetterKey,
  });
  await channel.assertQueue(retryQueue, {
    deadLetterExchange: ordersExchange,
    deadLetterRoutingKey: ordersKey,
  });
  await channel.assertQueue(dltQueue);

  // ==================================================================
  // ==================================================================

  console.log(`👀 Waiting for messages ...`);

  channel.consume(
    ordersQueue,
    (msg: ConsumeMessage | null) => {
      if (msg !== null) {
        try {
          console.log("Reading message ... ");

          //* Simulate error
          // throw new Error("failed to parse message");

          const finalMsg = msg.content.toString();
          console.log("Final msg : ", finalMsg);
          channel.ack(msg);
        } catch (error) {
          console.log("Error reading message : ", error);
          const headers = msg.properties.headers as any;
          const attemps = headers["x-retry"] || 0;
          if (attemps >= 5) {
            channel.reject(msg, false);
            console.log("Message was rejected !!");
          } else {
            channel.sendToQueue(retryQueue, msg.content, {
              headers: { "x-retry": attemps + 1 },
              persistent: true,
              expiration: 10000,
            });
            channel.ack(msg);
            console.log("Requeued at attemps no. : ", attemps);
          }
        }
      }
    },
    { noAck: false } //* false = requires ack
  );
}
