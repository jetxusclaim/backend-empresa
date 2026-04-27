import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();


router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM cargos');
  res.json(rows);
});


router.get('/:id', async (req, res) => {
  const [rows] = await pool.query(
    'SELECT * FROM cargos WHERE id_cargo = ?',
    [req.params.id]
  );
  res.json(rows[0]);
});


router.post('/', async (req, res) => {
  const { nombre, descripcion } = req.body;

  const [result] = await pool.query(
    'INSERT INTO cargos(nombre, descripcion) VALUES (?, ?)',
    [nombre, descripcion]
  );

  res.json({ id: result.insertId });
});


router.put('/:id', async (req, res) => {
  const { nombre, descripcion } = req.body;

  await pool.query(
    'UPDATE cargos SET nombre = ?, descripcion = ? WHERE id_cargo = ?',
    [nombre, descripcion, req.params.id]
  );

  res.sendStatus(204);
});


router.delete('/:id', async (req, res) => {
  await pool.query(
    'DELETE FROM cargos WHERE id_cargo = ?',
    [req.params.id]
  );

  res.sendStatus(204);
});

export default router;