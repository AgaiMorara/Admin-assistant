
import express from 'express';
import webhookRouter from './routes/webhook';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.use('/webhook', webhookRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
