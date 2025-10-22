import express from 'express';

const host = 'localhost';
const port = 3000;

const app = express();

app.get('/', (_req, res) => {
  res.send({ message: 'Hello API' });
});

app.listen(port, host, () => {
  console.log(`[ ready ] http://${host}:${port}`);
});
