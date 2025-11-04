import React from "react";

function Teste3(){
  
  let num1 = 0;
  let num2 = 0;
  let resultado = 0;

  const somar = () => {

    num1 = parseFloat(document.getElementById('num1').value);
    num2 = parseFloat(document.getElementById('num2').value);
    resultado = (num1 + num2);

    document.getElementById('resultado').textContent = `${num1} + ${num2} = ${resultado}`;

  }
  

  return(
    <div>
      
      <h1>Calculadora</h1>


      <input type="number" id="num1" placeholder="Digite o 1 num" />
      <br/>
      <input type="number" id="num2" placeholder="Digite o 2 num" />
      <br/>

      <button className="btn btn-danger" onClick={somar}>Somar</button>

      <p id="resultado"></p>


    </div>
  );
}

export default Teste3;