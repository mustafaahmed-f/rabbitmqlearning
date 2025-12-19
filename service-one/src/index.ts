import express from "express";
import dotenv from "dotenv";
import { getRabbitConnection } from "./utils/rabbit.js";
import { startConsumer } from "./utils/startConsumer.js";

const app = express();
dotenv.config();

await getRabbitConnection();

app.use(express.json());
// app.get("/", (req, res) => res.send("Hello world !!"));

startConsumer();

app.listen(5000, () => console.log("Consumer is running on port 5000"));
