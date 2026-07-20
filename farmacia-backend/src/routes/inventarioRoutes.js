import express from 'express';
const router = express.Router();

// 📦 Inventario global compartido (en memoria)
let productos = [
    { id: 1, nombre: 'Paracetamol', cantidad: 45, precio: 10 },
    { id: 2, nombre: 'Ibuprofeno', cantidad: 20, precio: 15 },
    { id: 3, nombre: 'Amoxicilina', cantidad: 12, precio: 30 },
    { id: 4, nombre: 'Omeprazol', cantidad: 60, precio: 8 }
];

// ⚙️ Función para procesar la venta y restar del stock
async function procesarVenta(terminoBusqueda, cantidadAVender, montoPagado) {
    console.log(`Buscando producto: ${terminoBusqueda} para vender ${cantidadAVender} unidades.`);
    
    // Convertimos la cantidad a número por seguridad
    const cantidad = parseInt(cantidadAVender, 10);

    // Buscamos el medicamento en la lista (ignorando mayúsculas/minúsculas)
    const productoEncontrado = productos.find(
        (p) => p.nombre.toLowerCase() === terminoBusqueda.toLowerCase()
    );

    if (!productoEncontrado) {
        throw new Error('Producto no encontrado en el inventario.');
    }

    if (productoEncontrado.cantidad < cantidad) {
        throw new Error('No hay suficiente stock disponible.');
    }

    // 📉 Restamos la cantidad vendida del stock actual
    productoEncontrado.cantidad -= cantidad;
    return true;
}

// 🛒 Ruta para procesar la venta
router.post('/venta', async (req, res) => {
    try {
        const { terminoBusqueda, cantidadAVender, montoPagado } = req.body;
        
        await procesarVenta(terminoBusqueda, cantidadAVender, montoPagado);
        
        res.status(200).json({ mensaje: "¡Venta procesada con éxito!" });
    } catch (error) {
        console.error("Error en la ruta de venta:", error.message);
        res.status(400).json({ error: error.message });
    }
});

// 📋 Ruta para obtener todos los productos del inventario actual
router.get('/productos', async (req, res) => {
    try {
        res.json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el inventario' });
    }
});
// 🚚 Ruta para abastecer o agregar nuevos medicamentos
router.post('/productos/abastecer', async (req, res) => {
    try {
        const { nombre, cantidad, precio } = req.body;
        
        // Convertimos los valores a números por seguridad
        const cantidadNueva = parseInt(cantidad, 10);
        const precioNuevo = parseFloat(precio);

        // 🔍 Buscamos si el medicamento ya existe en la lista (ignorando mayúsculas)
        const productoExistente = productos.find(
            (p) => p.nombre.toLowerCase() === nombre.toLowerCase()
        );

        if (productoExistente) {
            // ➕ Si existe, sumamos la cantidad actual más la nueva cantidad
            productoExistente.cantidad += cantidadNueva;
            
            // Opcional: Actualizamos el precio si cambió
            if (precioNuevo > 0) productoExistente.precio = precioNuevo;

            res.status(200).json({ 
                mensaje: `¡Stock actualizado! Se agregaron ${cantidadNueva} unidades a ${productoExistente.nombre}.` 
            });
        } else {
            // 🆕 Si no existe, creamos un nuevo producto con un ID único
            const nuevoId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
            
            const nuevoProducto = {
                id: nuevoId,
                nombre: nombre,
                cantidad: cantidadNueva,
                precio: precioNuevo || 0
            };

            productos.push(nuevoProducto);
            res.status(201).json({ 
                mensaje: `¡Nuevo producto registrado con éxito: ${nombre}!` 
            });
        }
    } catch (error) {
        console.error("Error al abastecer inventario:", error);
        res.status(500).json({ error: "Hubo un problema al actualizar el inventario." });
    }
});
export default router;