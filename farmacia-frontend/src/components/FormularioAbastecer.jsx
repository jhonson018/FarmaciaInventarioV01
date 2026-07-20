import React, { useState } from 'react';

export const FormularioAbastecer = ({ alAbastecerExitoso }) => {
    const [nombre, setNombre] = useState('');
    const [cantidad, setCantidad] = useState(1);
    const [precio, setPrecio] = useState(0);
    const [resultado, setResultado] = useState(null);

    const manejarEnvio = async (e) => {
        e.preventDefault();

        // 📡 Enviamos los datos de abastecimiento al servidor
        const respuesta = await fetch('http://localhost:3000/api/productos/abastecer', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nombre, cantidad, precio })
        });

        const datos = await respuesta.json();
        setResultado(datos);

        // 🔄 Si el servidor responde bien, refrescamos la tabla principal
        if (respuesta.ok && alAbastecerExitoso) {
            alAbastecerExitoso();
            // Limpiamos el formulario para el siguiente ingreso
            setNombre('');
            setCantidad(1);
            setPrecio(0);
        }
    };

    return (
        <form onSubmit={manejarEnvio} style={{ marginTop: '20px' }}>
            <h2>🚚 Abastecer / Registrar Medicamento</h2>
            <div>
                <label>Nombre del Medicamento:</label>
                <input 
                    type="text" 
                    value={nombre} 
                    onChange={(e) => setNombre(e.target.value)} 
                    placeholder="Ej. Aspirina o Paracetamol"
                    required 
                />
            </div>
            <div>
                <label>Cantidad que ingresa:</label>
                <input 
                    type="number" 
                    value={cantidad} 
                    onChange={(e) => setCantidad(Number(e.target.value))} 
                    min="1"
                    required 
                />
            </div>
            <div>
                <label>Precio Unitario (opcional si ya existe):</label>
                <input 
                    type="number" 
                    value={precio} 
                    onChange={(e) => setPrecio(Number(e.target.value))} 
                    min="0"
                />
            </div>
            <button type="submit">Actualizar Inventario 📈</button>

            {resultado && (
                <div style={{ marginTop: '15px', padding: '10px', border: '1px solid #aaa' }}>
                    <p>{resultado.mensaje || resultado.error}</p>
                </div>
            )}
        </form>
    );
};