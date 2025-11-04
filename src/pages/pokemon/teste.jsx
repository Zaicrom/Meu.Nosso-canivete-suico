import React from "react";
import { useState, useEffect } from 'react';

function P_Teste(){

  const [ nome, setNome ] = useState(""); 

  useEffect( () => {
    const api = 'https://pokeapi.co/api/v2/pokemon/6';

    // Coverte e puxa os dados do pokemon (Nome) 
    fetch(api)
    .then( (res) => res.json() )
    .then( (data) => setNome(data.name) )

  },[]);

  return(
    <div>

      <h1>Teste de API</h1>
      <h2>Pokémon: <span id="pokemon">{nome}</span> </h2>

    </div>
  )
}

export default P_Teste;