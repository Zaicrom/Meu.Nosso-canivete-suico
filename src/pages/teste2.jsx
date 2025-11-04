import React from "react";

function Teste2(){
  const exibir_msg = () => alert('Função está em funcionamento!');
  const mudar_texto = () => {
    const txt_elemento = document.getElementById('texto');
    let txt_conteudo = 'Texto mudado com sucesso';
    txt_elemento.textContent = txt_conteudo; 
  }
  const mudar_textoV2 = () => {
    const txt_elemento = document.getElementById('texto');
    let txt_conteudo = prompt('Escreva o texto que deseja mudar');
    txt_elemento.textContent = txt_conteudo; 
  }


  return(
    <div>
      <button onClick={() => alert('Botão de teste, Será????')}>Clique aqui</button>
      <button onClick={exibir_msg}>Clique aqui 2</button>
      {/*<button onClick={() => exibir_msg()}>Clique aqui 2</button> - Metodo com paranetro */}

      <button onClick={mudar_texto}>Clique para mudar texto</button>
      <button onClick={mudar_textoV2}>Clique para alterar o texto</button>
      <p id="texto">Esse texto será mudado</p>
    </div>
  );
}

export default Teste2;