// node --loader ts-node/esm src/utils/test-publish.ts

import { generateExhangeName } from "./generateExhangeName.js";
import { generateQueueName } from "./generateQueueName.js";
import { createChannel, getRabbitConnection } from "./rabbit.js";

export async function testPublish() {
  const ordersKey = "ordersKey";

  const channel = await createChannel();

  const ordersExchange = generateExhangeName("Orders");

  channel.publish(
    ordersExchange,
    ordersKey,
    Buffer.from("Hello Orders proceeded !!"),
    {
      persistent: true,
      mandatory: true,
    }
  );

  channel.on("return", (msg) => {
    console.error("❌ Message was NOT routed:", msg.content.toString());
  });

  console.log("Published msg !!");
  // await channel.close();
}

testPublish();
