require('dotenv').config();
const app = require('./app');

const PORT = parseInt(process.env.PORT, 10) || 3000;
const HOST = process.env.HOST || '127.0.0.1';

const server = app.listen(PORT, HOST, () => {
  console.log(`TaskApp listening on http://${HOST}:${PORT} (${process.env.NODE_ENV || 'development'})`);
});

process.on('SIGINT', () => {
  server.close(() => process.exit(0));
});