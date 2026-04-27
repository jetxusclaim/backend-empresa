import express from 'express';
import cors from 'cors';

import empleadosRoutes from './routes/empleados.js';
import departamentosRoutes from './routes/departamentos.js';
import cargosRoutes from './routes/cargos.js';
import proyectosRoutes from './routes/proyectos.js';
import asignacionesRoutes from './routes/asignaciones.js';

console.log('INICIANDO APP...');

const app = express();

app.use(cors());
app.use(express.json());

console.log('Middlewares cargados');

app.get('/', (req, res) => {
  res.send('API funcionando');
});

app.use('/empleados', empleadosRoutes);
app.use('/departamentos', departamentosRoutes);
app.use('/cargos', cargosRoutes);
app.use('/proyectos', proyectosRoutes);
app.use('/asignaciones', asignacionesRoutes);

console.log('Rutas cargadas');

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});