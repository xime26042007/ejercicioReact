import React, { useState, useEffect } from 'react';

function CargarDatos() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log(' Iniciando carga...');
    
    const temporizador = setTimeout(() => {
      setLoading(false);
      console.log('Datos cargados');
    }, 3000);

    return () => {
      clearTimeout(temporizador);
      console.log('🧹 Limpiando temporizador');
    };
  }, []); 

  return (
    <div>
      <h2>{loading ? 'Cargando...' : 'Datos cargados'}</h2>
    </div>
  );
}

export default CargarDatos;