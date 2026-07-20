import express from 'express';
// 🔌 Importamos CORS de forma moderna
import cors from 'cors'; 
// Importamos nuestras rutas
import inventarioRutas from './routes/inventarioRoutes.js'; 

const app = express();
const PUERTO = 3000;

// 🔓 1. Activamos CORS primero para dar permisos al frontend
app.use(cors()); 

// 🧠 2. Traducir los JSON automáticos
app.use(express.json());

// 🔗 3. Conectar las rutas con su prefijo
app.use('/api', inventarioRutas);

// 🚀 4. Levantar el servidor
app.listen(PUERTO, () => {
    console.log(`⚡ Servidor corriendo con éxito en http://localhost:${PUERTO}`);
});