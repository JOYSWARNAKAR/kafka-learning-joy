import { Kafka } from "kafkajs";

export const kafkaClient = new Kafka({
    clientId: "joycode",
    brokers: ["localhost:9092"],

});