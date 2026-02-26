import React, { useState, useEffect } from 'react';

function BuscadorEnTiempoReal() {
  const [texto, setTexto] = useState('');

  useEffect(() => {
    console.log(' Buscando:', texto);

  }, [texto]); 

  return (
    <div>
      <h2>Buscador en tiempo real</h2>
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe algo..."
      />
      <p>Estás escribiendo: {texto}</p>
    </div>
  );
}

export default BuscadorEnTiempoReal;