import amqp, { Channel } from "amqplib";

let connection: any = null;
let isConnected = false;

export async function getRabbitConnection() {
  if (isConnected && connection) return connection;

  try {
    connection = await amqp.connect(
      process.env.RABBITMQ_URL || "amqp://localhost"
    );
    isConnected = true;

    console.log("🐇 Connected to RabbitMQ");

    // Graceful shutdown handling inside the client
    connection.on("close", () => {
      console.log("🐇 RabbitMQ connection closed");
      isConnected = false;
    });

    connection.on("error", (err: any) => {
      console.error("❌ RabbitMQ error:", err.message);
    });

    // process.on("SIGINT", async () => {
    //   console.log("\n⚠️ Caught SIGINT — closing RabbitMQ...");

    //   if (connection) await connection.close();
    //   process.exit(0);
    // });

    // process.on("SIGTERM", async () => {
    //   console.log("\n⚠️ Caught SIGTERM — closing RabbitMQ...");

    //   if (connection) await connection.close();
    //   process.exit(0);
    // });

    return connection;
  } catch (err: any) {
    console.error("❌ Failed to connect to RabbitMQ:", err.message);
    throw err;
  }
}

export async function createChannel(): Promise<Channel> {
  const conn = await getRabbitConnection();
  return conn.createChannel();
}
