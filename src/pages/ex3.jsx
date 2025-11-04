import React from 'react';
import { useState } from 'react';

function Exe3(){

  const [imagem, setImagem] = useState('');

  return(
    <div>
    
      <h1>Paraiso das magias</h1>
      <p>Aperte um dos botões para ver o que acontece!!!</p>

      <img src={imagem} alt="" width="25%"/> <br/>
      

      <button className="btn btn-danger" onClick={() => setImagem('https://cobasiblog.blob.core.windows.net/production-ofc/2022/09/tipo-de-rosa-vermelha.webp')}>Caixa magica</button>
      <button className="btn btn-danger" onClick={() => setImagem('https://s2.glbimg.com/uYsIYy-rQgaW-2hI52R0mZ1cQMc=/620x455/e.glbimg.com/og/ed/f/original/2022/10/03/girassol-e-flor-entenda-casa-e-jardim.jpg')}>Outra caixa magica</button>
      <button className="btn btn-danger" onClick={() => setImagem('https://verdenaweb.com.br/wp-content/uploads/2020/09/as-flores-mais-bonitas-que-estao-no-brasil.jpg')}>Mais uma caixa magica</button>
      
    </div>
  );
}

export default Exe3;