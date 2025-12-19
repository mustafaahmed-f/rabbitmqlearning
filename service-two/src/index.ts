import express from "express";
import dotenv from "dotenv";
import { getRabbitConnection } from "./utils/rabbit.js";

const app = express();
dotenv.config();

await getRabbitConnection();

app.use(express.json());
app.get("/", (req, res) => res.send("Hello world !!"));

app.listen(6000, () => console.log("Publisher is running on port 6000"));
