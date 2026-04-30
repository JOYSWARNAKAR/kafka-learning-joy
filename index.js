// always import first built in packages
import http from 'node:http';
import path from 'node:path';
// then import 3rd party packages
import express from 'express'
import {Server} from 'socket.io'

import {kafkaClient} from "./kafka-client.js"

async function main(){

    const PORT = process.env.PORT ?? 8000;

    const app = express()
    const server = http.createServer(app)
    const io = new Server();

    const kafkaProducer = kafkaClient.producer();
    await kafkaProducer.connect()

    io.attach(server);

    app.use(express.static(path.resolve('./public')))

    app.get('/health', (req, res) => {
        return res.json({healthy: 'true'});
    });

    server.listen(PORT, () => 
    console.log(`Server running on http://localhost:${PORT}`)
    )
}
main();