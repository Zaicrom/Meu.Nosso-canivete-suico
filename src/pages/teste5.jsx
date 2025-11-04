import React from 'react';
import { useState } from 'react';

function Teste5(){
  
  const [numero, setNumero] = useState(0);
  const [contador, setContador] = useState(0);
  const [imagem, setImagem] = useState('https://sm.ign.com/t/ign_br/screenshot/default/cartoon-network_jdxp.1200.jpg');

  return(
    <div>
      <h2>Usando o useState</h2>

      <p>Numero: {numero}</p>

      <button onClick={() => setNumero(10)} >Mudar para 10</button>

      <h3 id="contador">Contador</h3>
      <p>Contador: {contador}</p>

      <button onClick={() => setContador(contador + 1)}>+</button>
      <button onClick={() => setContador(contador - 1)}>-</button>
      <button onClick={() => setContador(0)}>C</button>

      <h3>State de Imagem</h3>
      <img src={imagem} alt="" width="25%"/> <br/>

      <button onClick={() => setImagem('https://atlantidasc.com.br/wp-content/uploads/2025/06/YOUTUBE-CAPA-PDM-8-1170x658-1.jpg')}>Trocar imagem</button>
    </div>
  );
}

export default Teste5;