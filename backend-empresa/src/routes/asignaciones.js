import { Router } from "express";
import { pool } from "../db.js";

const router = Router();


router.get("/", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT 
      a.id_asignacion,
      CONCAT(e.nombre, ' ', e.apellido) AS empleado,
      p.nombre AS proyecto,
      a.rol,
      a.fecha_asignacion
    FROM asignaciones a
    LEFT JOIN empleados e ON a.id_empleado = e.id_empleado
    LEFT JOIN proyectos p ON a.id_proyecto = p.id_proyecto
  `);

  res.json(rows);
});


router.post("/", async (req, res) => {
  const { id_empleado, id_proyecto, rol } = req.body;

  if (!id_empleado || !id_proyecto) {
    return res.status(400).json({ error: "Datos incompletos" });
  }

  const [result] = await pool.query(
    "INSERT INTO asignaciones (id_empleado, id_proyecto, rol) VALUES (?, ?, ?)",
    [id_empleado, id_proyecto, rol || "Dev"]
  );

  res.json({ id: result.insertId });
});


router.delete("/:id", async (req, res) => {
  await pool.query(
    "DELETE FROM asignaciones WHERE id_asignacion = ?",
    [req.params.id]
  );

  res.sendStatus(204);
});

export default router;