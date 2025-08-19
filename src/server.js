// require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const routes = require('./routes');

const app = express();

app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());

// Healthcheck
app.get('/health', (_req, res) => {
  res.json({ statusCode: 200, message: 'OK', data: { uptime: process.uptime() } });
});

app.use('/api', routes);

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

module.exports = app;
