import express from 'express';
import cors from 'cors';
import config from './configs.js';
import deviceRoute from './c_routes/deviceRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

//routes
app.use('/', deviceRoute);

// Start the server
app.listen(config.port, () => {
    console.log(`Server listening at ${config.hostUrl}`);
});