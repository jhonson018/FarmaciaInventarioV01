import React, { useState } from 'react';

// 🔄 1. Recibimos 'alVenderExitoso' como propiedad (prop)
export const FormularioVenta = ({ alVenderExitoso }) => {
    // 🎣 Tus cajas fuertes (Estados)
    const [terminoBusqueda, setTerminoBusqueda] = useState('');
    const [cantidad, setCantidad] = useState(1);
    const [montoPagado, setMontoPagado] = useState(0);
    const [resultado, setResultado] = useState(null);

    // ⚙️ 2. Tu función de envío
    const manejarEnvio = async (e) => {
        e.preventDefault();

        // 📡 Enviamos la petición al servidor
        const respuesta = await fetch('http://localhost:3000/api/venta', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                terminoBusqueda: terminoBusqueda,
                cantidadAVender: cantidad,
                montoPagado: montoPagado
            })
        });

        // 📄 Extraemos la respuesta del servidor
        const datos = await respuesta.json();
        
        // 📥 Guardamos la respuesta en el estado para mostrar el ticket
        setResultado(datos);
        console.log(datos);

        // 🔄 3. SI LA VENTA FUE EXITOSA, LE AVISAMOS A APP.JSX PARA REFRESCAR LA TABLA
        if (respuesta.ok && alVenderExitoso) {
            alVenderExitoso();
        }
    };

    // 🎨 4. El diseño visual
    return (
        <form onSubmit={manejarEnvio}>
            <h2>🛒 Registrar Venta</h2>
            
            {/* 🔍 Campo de búsqueda del producto */}
            <div>
                <label>Medicamento o Producto:</label>
                <input 
                    type="text" 
                    value={terminoBusqueda} 
                    onChange={(e) => setTerminoBusqueda(e.target.value)} 
                    placeholder="Ej. Manzana o Paracetamol"
                    required 
                />
            </div>
            
            {/* 🔢 Campo para la cantidad de productos */}
            <div>
                <label>Cantidad:</label>
                <input 
                    type="number" 
                    value={cantidad} 
                    onChange={(e) => setCantidad(Number(e.target.value))} 
                    min="1"
                    required 
                />
            </div>

            {/* 💵 Campo para el monto pagado por el cliente */}
            <div>
                <label>Monto Pagado:</label>
                <input 
                    type="number" 
                    value={montoPagado} 
                    onChange={(e) => setMontoPagado(Number(e.target.value))} 
                    min="0"
                    required 
                />
            </div>
            
            {/* 🚀 El botón al final de todos los campos */}
            <button type="submit">Procesar Venta 🚀</button>
            
            {/* 🧾 Mostrar el ticket de venta solo si el servidor ya respondió */}
            {resultado && (
                <div style={{ marginTop: '20px', padding: '10px', border: '1px solid #ccc' }}>
                    <h3>📄 Ticket de Venta</h3>
                    <p>{resultado.mensaje || resultado.error}</p>
                    
                    {resultado.vuelto !== undefined && (
                        <p><strong>💰 Vuelto para el cliente:</strong> ${resultado.vuelto}</p>
                    )}
                </div>
            )}
        </form>
    ); 
};