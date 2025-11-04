import React from "react";

function Exe2(){
  const mudar_texto = () => {
    const txt_elemento = document.getElementById('texto_novo');
    const input_elemento = document.getElementById('campoTexto');

    let novo_texto = input_elemento.value;
    txt_elemento.textContent = novo_texto;
  }

  return (
    <div>

      <input type="text" id="campoTexto" placeholder="Digite aqui o novo texto" />
      <br/>

      <button className="btn btn-danger" onClick={mudar_texto}>Clique aqui para mudar o texto</button>

      <p id="texto_novo">( Texto original aqui )</p>
      
    </div>
  );
}

export default Exe2;