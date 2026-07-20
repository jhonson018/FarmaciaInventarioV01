import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rutaProductos = path.join(__dirname, '../../data/productos.json');
const rutaVentas = path.join(__dirname, '../../data/ventas.json'); // Trasladada arriba por orden visual

// --- FUNCIONES BASE DE PRODUCTOS ---
const obtenerProductos = async () => {
    try {
        const contenido = await fs.readFile(rutaProductos, 'utf-8');
        return JSON.parse(contenido);
    } catch (error) {
        console.error("Error al leer el archivo:", error);
    }
};

const guardarProductos = async (productosActualizados) => {
    try {
        const contenidoTexto = JSON.stringify(productosActualizados, null, 2);
        await fs.writeFile(rutaProductos, contenidoTexto, 'utf-8');
    } catch (error) {
        console.error("Error al guardar el archivo:", error);
    }
};

// --- FUNCIONES BASE DE VENTAS ---
const obtenerVentas = async () => {
    try {
        const contenido = await fs.readFile(rutaVentas, 'utf-8');
        return JSON.parse(contenido);
    } catch (error) {
        console.error("Error al leer el historial de ventas:", error);
    }
};

const guardarVentas = async (ventasActualizadas) => {
    try {
        const contenidoTexto = JSON.stringify(ventasActualizadas, null, 2);
        await fs.writeFile(rutaVentas, contenidoTexto, 'utf-8');
    } catch (error) {
        console.error("Error al guardar el archivo:", error);
    }
};

// --- LÓGICA PRINCIPAL DE NEGOCIO ---
// Agregamos 'montoPagado' a los parámetros
const procesarVenta = async (terminoBusqueda, cantidadAVender, montoPagado) => {
    const productos = await obtenerProductos();
    
    // Buscamos por código O por nombre en minúsculas
    const producto = productos.find(p => 
        p.codigo === terminoBusqueda || 
        p.nombre.toLowerCase() === terminoBusqueda.toLowerCase()
    );

    // Si el producto no existe en el inventario
    if (!producto) {
        console.log("El producto no fue encontrado.");
        return;
    }

    // Tu validación de stock
    if (producto.cantidad < cantidadAVender) {
        console.log(`Lo siento, solo quedan ${producto.cantidad} unidades disponibles.`);
        return; 
    } 

    // TODO EL FLUJO SIGUIENTE SE MUDÓ AQUÍ ADENTRO:

    // A. Actualizamos el stock en el inventario
    producto.cantidad -= cantidadAVender;
    await guardarProductos(productos);

    // B. Leemos el historial de ventas existente
    const ventas = await obtenerVentas() || []; // Si está vacío, empezamos con un array limpio

    // C. Calculamos los montos de la transacción
    const total = producto.precio * cantidadAVender;
    const devuelta = montoPagado - total; 

    // D. Creamos el registro de la nueva venta
    const nuevaVenta = {
        id: ventas.length + 1,
        producto: producto.nombre,
        cantidad: cantidadAVender,
        precioUnitario: producto.precio,
        total: total,
        montoPagado: montoPagado,
        devuelta: devuelta,
        fecha: new Date().toISOString()
    };

    // E. Agregamos y guardamos en el historial
    ventas.push(nuevaVenta);
    await guardarVentas(ventas);

    console.log("¡Venta procesada e inventario actualizado! 💾");
};

// --- EXPORTACIÓN ---
export {
    obtenerProductos,
    procesarVenta,
    obtenerVentas
};