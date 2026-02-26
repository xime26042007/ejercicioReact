import React, { useState, useEffect } from 'react';

function ContadorAutomatico() {
  const [contador, setContador] = useState(0);
  const [mostrar, setMostrar] = useState(true);

  if (!mostrar) return null;

  return (
    <div>
      <ContadorUI />
      <button onClick={() => setMostrar(false)}>
        Ocultar componente
      </button>
    </div>
  );
}

function ContadorUI() {
  const [numero, setNumero] = useState(0);

  useEffect(() => {
    console.log('Configurando intervalo');
    
    const intervalo = setInterval(() => {
      setNumero(prev => prev + 1);
      console.log('⏲️ Tick:', numero + 1);
    }, 1000);

    return () => {
      clearInterval(intervalo);
      console.log(' Intervalo limpiado');
    };
  }, []);

  return <h2>Contador automático: {numero}</h2>;
}

export default ContadorAutomatico;