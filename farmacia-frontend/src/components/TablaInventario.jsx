import React from 'react';

export function TablaInventario({ productos }) {
    //revisar qué recibe la tabla
  console.log("Productos recibidos en la Tabla:", productos);
  return (
    <div style={{ marginTop: '30px' }}>
      <h2>📦 Stock Actual de Productos</h2>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>ID 🔢</th>
            <th>Medicamento 💊</th>
            <th>Cantidad en Stock 📊</th>
            <th>Precio Unitario 💰</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.nombre}</td>
              <td>{prod.cantidad}</td>
              <td>${prod.precio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}