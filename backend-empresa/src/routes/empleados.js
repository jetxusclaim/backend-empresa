import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await pool.query(`
    SELECT 
      e.*,
      d.nombre AS departamento,
      c.nombre AS cargo
    FROM empleados e
    LEFT JOIN departamentos d 
      ON e.id_departamento = d.id_departamento
    LEFT JOIN cargos c 
      ON e.id_cargo = c.id_cargo
  `);

  res.json(rows);
});




router.post('/', async (req, res) => {
  const { nombre, apellido, documento, email, telefono, id_departamento, id_cargo } = req.body;

  const [result] = await pool.query(
    `INSERT INTO empleados(nombre, apellido, documento, email, telefono, id_departamento, id_cargo)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [nombre, apellido, documento, email, telefono, id_departamento, id_cargo]
  );

  res.json({ id: result.insertId });
});

router.put('/:id', async (req, res) => {
  const { nombre, apellido } = req.body;

  await pool.query(
    'UPDATE empleados SET nombre = ?, apellido = ? WHERE id_empleado = ?',
    [nombre, apellido, req.params.id]
  );

  res.sendStatus(204);
});

router.delete('/:id', async (req, res) => {
  await pool.query('DELETE FROM empleados WHERE id_empleado = ?', [req.params.id]);
  res.sendStatus(204);
});

export default router;