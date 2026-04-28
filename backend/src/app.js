const cors = require('cors');
const express = require('express');
const apiRouter = require('./routes/api');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000',
    }),
  );
  app.use(express.json());

  app.get('/', (req, res) => {
    res.json({
      name: 'cine-pulse-backend',
      version: '1.0.0',
      docs: '/api/health',
    });
  });

  app.use('/api', apiRouter);
  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
