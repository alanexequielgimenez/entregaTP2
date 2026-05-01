import { Router } from 'express';
import { nextNumericId, readJson, writeJson } from '../utils/user.js';

const router = Router();

const USERS_PATH = './data/users.JSON';
const SALES_PATH = './data/sales.JSON';

router.get('/', async (req, res) => {
  const users = await readJson(USERS_PATH);
  return res.status(200).json(users);
});

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const users = await readJson(USERS_PATH);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: 'Usuario no encontrado' });
  }

  return res.status(200).json(user);
});

router.post('/create', async (req, res) => {
  const { name, lastname, username, pass } = req.body;

  if (!name || !lastname || !username || !pass) {
    return res.status(400).json({ message: 'Faltan campos obligatorios' });
  }

  const users = await readJson(USERS_PATH);
  const duplicated = users.some((u) => u.username === username);

  if (duplicated) {
    return res.status(409).json({ message: 'El username ya existe' });
  }

  const newUser = {
    id: nextNumericId(users, 'id'),
    name,
    lastname,
    username,
    pass
  };

  users.push(newUser);
  await writeJson(USERS_PATH, users);

  return res.status(201).json({ message: 'Usuario creado', data: newUser });
});

router.post('/login', async (req, res) => {
  const { username, pass } = req.body;

  if (!username || !pass) {
    return res.status(400).json({ message: 'Debes enviar username y pass' });
  }

  const users = await readJson(USERS_PATH);
  const user = users.find((u) => u.username === username && u.pass === pass);

  if (!user) {
    return res.status(401).json({ message: 'Credenciales invalidas' });
  }

  return res.status(200).json({ message: 'Login correcto', userId: user.id });
});

router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { pass } = req.body;

  if (!pass) {
    return res.status(400).json({ message: 'Debes enviar el nuevo pass' });
  }

  const users = await readJson(USERS_PATH);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Usuario no encontrado' });
  }

  users[index].pass = pass;
  await writeJson(USERS_PATH, users);

  return res.status(200).json({ message: 'Password actualizado', data: users[index] });
});

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const users = await readJson(USERS_PATH);
  const sales = await readJson(SALES_PATH);

  const hasRelatedSales = sales.some((sale) => Number(sale.seller) === id);

  if (hasRelatedSales) {
    return res.status(409).json({
      message: 'No se puede eliminar el usuario porque tiene ventas asociadas'
    });
  }

  const filtered = users.filter((u) => u.id !== id);

  if (filtered.length === users.length) {
    return res.status(404).json({ message: 'Usuario no encontrado' });
  }

  await writeJson(USERS_PATH, filtered);

  return res.status(200).json({ message: 'Usuario eliminado correctamente' });
});

export default router;
