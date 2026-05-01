import { Router } from 'express';
import { nextNumericId, readJson, writeJson } from '../utils/user.js';

const router = Router();

const SALES_PATH = './data/sales.JSON';
const USERS_PATH = './data/users.JSON';
const ITEMS_PATH = './data/items.JSON';

router.get('/', async (req, res) => {
  const sales = await readJson(SALES_PATH);
  return res.status(200).json(sales);
});

router.get('/:id', async (req, res) => {
  const idSale = Number(req.params.id);
  const sales = await readJson(SALES_PATH);
  const sale = sales.find((s) => Number(s.id_sale) === idSale);

  if (!sale) {
    return res.status(404).json({ message: 'Venta no encontrada' });
  }

  return res.status(200).json(sale);
});

router.post('/create', async (req, res) => {
  const { id_item, seller, date } = req.body;

  if (!id_item || !seller || !date) {
    return res.status(400).json({ message: 'Debes enviar id_item, seller y date' });
  }

  const users = await readJson(USERS_PATH);
  const items = await readJson(ITEMS_PATH);
  const sales = await readJson(SALES_PATH);

  const userExists = users.some((u) => Number(u.id) === Number(seller));
  const item = items.find((i) => Number(i.id) === Number(id_item));

  if (!userExists) {
    return res.status(400).json({ message: 'El vendedor no existe' });
  }

  if (!item) {
    return res.status(400).json({ message: 'El item no existe' });
  }

  const newSale = {
    id_sale: nextNumericId(sales, 'id_sale'),
    id_item: Number(id_item),
    total: Number(item.selling_price),
    date,
    seller: Number(seller)
  };

  sales.push(newSale);
  await writeJson(SALES_PATH, sales);

  return res.status(201).json({ message: 'Venta creada', data: newSale });
});

export default router;
