import { generateExhangeName } from "./generateExhangeName.js";
import { generateQueueName } from "./generateQueueName.js";
import { createChannel, getRabbitConnection } from "./rabbit.js";

// node --loader ts-node/esm src/utils/test-direct.ts

export async function testDirect() {
  await getRabbitConnection();
  const channel = await createChannel();

  const MainExchange = generateExhangeName("first-exchange");
  const MainQueue = generateQueueName("first-queue");
  const DeadLetterExchange = generateExhangeName("dead-letter-exchange");
  const DeadLetterQueue = generateQueueName("dead-letter-queue");
  const RetryQueue = generateQueueName("retry-queue");

  // =======================================================================

  //* Add main exchange
  await channel.assertExchange(MainExchange, "direct", {
    durable: true,
    autoDelete: false,
  });

  // * add dead letter exchange
  await channel.assertExchange(DeadLetterExchange, "fanout", {
    durable: true,
    autoDelete: false,
  });

  // * add main Queue
  await channel.assertQueue(MainQueue, {
    deadLetterExchange: DeadLetterExchange,
    deadLetterRoutingKey: "dead-key",
  });

  // * Bind main exchange with main queue
  await channel.bindQueue(MainQueue, MainExchange, "info");

  // =======================================================================

  // * add dead letter queue
  await channel.assertQueue(DeadLetterQueue);

  // * bind retry exchange with dead letter queue
  await channel.bindQueue(DeadLetterQueue, DeadLetterExchange, "dead-key");

  // =======================================================================

  // * add retry queue
  await channel.assertQueue(RetryQueue, {
    messageTtl: 5000, //* 5 seconds
    deadLetterExchange: MainExchange,
    deadLetterRoutingKey: "info",
  });

  //*  bind retry qeueu with main exchange
  await channel.bindQueue(RetryQueue, MainExchange, "retry-key");

  // await channel.close();

  console.log("Created exchanges and queues successfully !!");
}

testDirect();
