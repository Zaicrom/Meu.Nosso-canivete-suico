import React from 'react';
import { useState } from 'react';

function Teste6(){

  const [contador, setContador] = useState(0);
  const [numero, setNumero] = useState(0);

  return(
    <div>
      
    <h2>Contador Diferenciado</h2>
    <h3>Contador: {contador}</h3>

    <p>Adicionar Numero</p>
    <input type="number" onChange={(e) => setNumero(Number(e.target.value))} />
    <button class="btn btn-primary" onClick={() => setContador(contador + numero)} >Adicionar</button>

    {contador >= 1000 && <p>CHEGOU/PASSOU DE 1000!</p> }
    {contador >= 2000 && <p>CHEGOU/PASSOU DE 2000!</p> }

    </div>
  );
}

export default Teste6;