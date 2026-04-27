import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM proyectos');
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const [rows] = await pool.query(
    'SELECT * FROM proyectos WHERE id_proyecto = ?',
    [req.params.id]
  );
  res.json(rows[0]);
});

router.post('/', async (req, res) => {
  const { nombre, descripcion, fecha_inicio, fecha_fin } = req.body;

  const [result] = await pool.query(
    'INSERT INTO proyectos(nombre, descripcion, fecha_inicio, fecha_fin) VALUES (?, ?, ?, ?)',
    [nombre, descripcion, fecha_inicio, fecha_fin]
  );

  res.json({ id: result.insertId });
});

router.put('/:id', async (req, res) => {
  const { nombre, descripcion, fecha_inicio, fecha_fin } = req.body;

  await pool.query(
    'UPDATE proyectos SET nombre = ?, descripcion = ?, fecha_inicio = ?, fecha_fin = ? WHERE id_proyecto = ?',
    [nombre, descripcion, fecha_inicio, fecha_fin, req.params.id]
  );

  res.sendStatus(204);
});


router.delete('/:id', async (req, res) => {
  await pool.query(
    'DELETE FROM proyectos WHERE id_proyecto = ?',
    [req.params.id]
  );

  res.sendStatus(204);
});

export default router;