require('dotenv').config();

const createApp = require('./app');

const app = createApp();
const port = Number(process.env.PORT || 4000);

app.listen(port, () => {
  console.log(`Cine Pulse backend running at http://localhost:${port}`);
});
