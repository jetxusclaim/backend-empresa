import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();


router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM departamentos');
  res.json(rows);
});


router.get('/:id', async (req, res) => {
  const [rows] = await pool.query(
    'SELECT * FROM departamentos WHERE id_departamento = ?',
    [req.params.id]
  );
  res.json(rows[0]);
});


router.post('/', async (req, res) => {
  const { nombre, descripcion } = req.body;

  const [result] = await pool.query(
    'INSERT INTO departamentos(nombre, descripcion) VALUES (?, ?)',
    [nombre, descripcion]
  );

  res.json({ id: result.insertId });
});


router.put('/:id', async (req, res) => {
  const { nombre, descripcion } = req.body;

  await pool.query(
    'UPDATE departamentos SET nombre = ?, descripcion = ? WHERE id_departamento = ?',
    [nombre, descripcion, req.params.id]
  );

  res.sendStatus(204);
});


router.delete('/:id', async (req, res) => {
  await pool.query(
    'DELETE FROM departamentos WHERE id_departamento = ?',
    [req.params.id]
  );

  res.sendStatus(204);
});

export default router;