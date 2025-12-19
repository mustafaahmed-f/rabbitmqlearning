import { generateExhangeName } from "./generateExhangeName.js";
import { generateQueueName } from "./generateQueueName.js";
import { createChannel } from "./rabbit.js";

//* "node --loader ts-node/esm src/utils/taskTwo.ts";

export async function taskTwo() {
  const channel = await createChannel();

  const ordersExchange = generateExhangeName("Orders");
  const dltExchange = generateExhangeName("dlex");

  const ordersQueue = generateQueueName("Orders");
  const retryQueue = generateQueueName("retry");
  const dltQueue = generateQueueName("dlqu");

  const ordersKey = "ordersKey";
  const deadLetterKey = "deadKey";

  const exchangeOptions = {
    durable: true,
    autoDelete: false,
  };

  await channel.assertExchange(ordersExchange, "direct", exchangeOptions);
  await channel.assertExchange(dltExchange, "fanout", exchangeOptions);
  await channel.assertQueue(ordersQueue, {
    deadLetterExchange: dltExchange,
    deadLetterRoutingKey: deadLetterKey,
  });
  await channel.assertQueue(retryQueue, {
    deadLetterExchange: ordersExchange,
    deadLetterRoutingKey: ordersKey,
  });
  await channel.assertQueue(dltQueue);

  await channel.bindQueue(ordersQueue, ordersExchange, ordersKey);
  await channel.bindQueue(dltQueue, dltExchange, deadLetterKey);

  console.log("Created exchanges and queues with binds successfully ✅");
}

taskTwo();
