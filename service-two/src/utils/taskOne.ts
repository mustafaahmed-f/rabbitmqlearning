//* "node --loader ts-node/esm src/utils/taskOne.ts";

import { generateExhangeName } from "./generateExhangeName.js";
import { generateQueueName } from "./generateQueueName.js";
import { createChannel, getRabbitConnection } from "./rabbit.js";

export async function taskOne() {
  await getRabbitConnection();
  const channel = await createChannel();

  const logsDirectExchange = generateExhangeName("logs.direct");
  const logsInfoQueue = generateQueueName("logs.info");
  const logsErrorQueue = generateQueueName("logs.error");

  const dltExchange = generateExhangeName("dlex");
  const dltQueue = generateQueueName("dlqu");

  await channel.assertExchange(logsDirectExchange, "direct", {
    durable: true,
    autoDelete: false,
  });
  await channel.assertExchange(dltExchange, "fanout", {
    durable: true,
    autoDelete: false,
  });

  await channel.assertQueue(logsInfoQueue, {});
  await channel.assertQueue(logsErrorQueue, {
    deadLetterExchange: dltExchange,
    deadLetterRoutingKey: "dead",
  });
  await channel.assertQueue(dltQueue);

  await channel.bindQueue(logsInfoQueue, logsDirectExchange, "info");
  await channel.bindQueue(logsErrorQueue, logsDirectExchange, "error");
  await channel.bindQueue(dltQueue, dltExchange, "dead");

  console.log("Created exchanges and queues with binds successfully ✅");
}

taskOne();
