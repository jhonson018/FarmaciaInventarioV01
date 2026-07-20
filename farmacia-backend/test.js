import { procesarVenta } from './src/controllers/inventario.js';

const probarSistema = async () => {
    console.log("🚀 Iniciando prueba de venta...");
    
    // Llamamos a la función con: término de búsqueda, cantidad y monto pagado
    await procesarVenta("Manzana", 2, 100);
    
    console.log("🏁 Prueba finalizada.");
};

probarSistema();