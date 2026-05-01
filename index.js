import express from 'express';
import dotenv from 'dotenv';

import userRouter from './routes/user.routes.js';
import itemsRouter from './routes/items.routes.js';
import saleRouter from './routes/sales.routes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API de enrutamiento activa',
    endpoints: ['/user', '/item', '/sale']
  });
});

app.use('/user', userRouter);
app.use('/item', itemsRouter);
app.use('/sale', saleRouter);

app.listen(port, () => {
  console.log(`Servidor levantado en puerto ${port}`);
});
