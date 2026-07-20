import React, { useState, useEffect } from 'react';
import { FormularioVenta } from './components/FormularioVenta';
import { FormularioAbastecer } from './components/FormularioAbastecer'; // 👈 1. Importamos el nuevo componente
import { TablaInventario } from './components/TablaInventario';

function App() {
  const [productos, setProductos] = useState([]);

  const cargarInventario = async () => {
    try {
      const respuesta = await fetch('http://localhost:3000/api/productos');
      const datos = await respuesta.json();
      setProductos(datos);
    } catch (error) {
      console.error('Error al conectar con el backend:', error);
    }
  };

  useEffect(() => {
    cargarInventario();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🏥 Sistema de Gestión de Farmacia</h1>
      <hr />
      
      {/* 🛒 Formulario de Ventas */}
      <FormularioVenta alVenderExitoso={cargarInventario} />
      <hr />
      
      {/* 🚚 2. Añadimos el Formulario de Abastecimiento en la interfaz */}
      <FormularioAbastecer alAbastecerExitoso={cargarInventario} />
      <hr />
      
      {/* 📦 Tabla con el Inventario */}
      <TablaInventario productos={productos} />
    </div>
  );
}

export default App;