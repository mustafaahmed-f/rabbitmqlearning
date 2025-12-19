export function generateQueueName(name: string) {
  return `rabbitmq-node-queue-${name}`;
}
