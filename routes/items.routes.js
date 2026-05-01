import { Router } from 'express';
import { nextNumericId, readJson, writeJson } from '../utils/user.js';

const router = Router();

const ITEMS_PATH = './data/items.JSON';

router.get('/', async (req, res) => {
  const items = await readJson(ITEMS_PATH);
  return res.status(200).json(items);
});

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const items = await readJson(ITEMS_PATH);
  const item = items.find((i) => i.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Item no encontrado' });
  }

  return res.status(200).json(item);
});

router.post('/create', async (req, res) => {
  const { name, desc, purchase_price, selling_price, category } = req.body;

  if (!name || !desc || !purchase_price || !selling_price || !category) {
    return res.status(400).json({ message: 'Faltan campos obligatorios' });
  }

  const items = await readJson(ITEMS_PATH);
  const newItem = {
    id: nextNumericId(items, 'id'),
    name,
    desc,
    purchase_price: Number(purchase_price),
    selling_price: Number(selling_price),
    category
  };

  items.push(newItem);
  await writeJson(ITEMS_PATH, items);

  return res.status(201).json({ message: 'Item creado', data: newItem });
});

export default router;
