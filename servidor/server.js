require('dotenv').config();

const express = require('express');
const configPipeline = require('./config_server_express/config_pipeline');

function createServer() {
    const app = express();
    configPipeline(app);
    return app;
}

if (require.main === module) {
    const server = createServer();
    server.listen(3000, () => {
        console.log('Servidor corriendo en http://localhost:3000');
    });
}

module.exports = createServer;
