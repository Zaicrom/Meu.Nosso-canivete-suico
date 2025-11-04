import React from "react";

function Teste4(){
  

  let num1 = 0;
  let num2 = 0;
  let resultado = 0;

  const calcular = () => {

    num1 = parseFloat(document.getElementById('num1').value);
    num2 = parseFloat(document.getElementById('num2').value);

    // pega o valor do radio selecionado
    let operacao = document.querySelector('input[name="radioDefault"]:checked')?.value;

    if (operacao == "somar") {
      resultado = num1 + num2;
      document.getElementById('resultado').textContent = `${num1} + ${num2} = ${resultado}`;
    } 
    else if (operacao == "subtrair") {
      resultado = num1 - num2;
      document.getElementById('resultado').textContent = `${num1} - ${num2} = ${resultado}`;
    }
    else if (operacao == "dividir") {
      resultado =  num1 / num2;
      document.getElementById('resultado').textContent = `${num1} / ${num2} = ${resultado}`;
    }
    else if (operacao == "multiplicar") {
      resultado = num1 * num2;
      document.getElementById('resultado').textContent = `${num1} × ${num2} = ${resultado}`;
    }
    else {
      document.getElementById('resultado').textContent = "Escolha uma operação, para que funcione!";
    }
  }

  return(
    <div>
      
      <h1>Calculadora</h1>


      <input type="number" id="num1" placeholder="Digite o 1º número" />
      <br/>
      <input type="number" id="num2" placeholder="Digite o 2º número" />
      <br/>



      <div>
        <input type="radio" name="radioDefault" value="somar" /> Somar
      </div>
      <div>
        <input type="radio" name="radioDefault" value="subtrair" /> Subtrair
      </div>
      <div>
        <input type="radio" name="radioDefault" value="dividir" /> Dividir
      </div>
      <div>
        <input type="radio" name="radioDefault" value="multiplicar" /> Multiplicar
      </div>

      <button className="btn btn-danger" onClick={calcular}>Calcular</button>

      <p id="resultado"></p>


    </div>
  );
}

export default Teste4;