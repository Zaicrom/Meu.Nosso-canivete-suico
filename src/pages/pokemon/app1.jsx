import React from "react";
import { useState, useEffect } from 'react';

function P_App1(){

  const [ nome, setNome ] = useState("");
  const [ id, setId ] = useState(0);
  const [ tipo, setTipo] = useState("");

  // Lista de useState para os ataques (atk) do Pokemon
  const [ atks, setAtks ] = useState(["", "", "", ""]);

  // Imagem pokemon
  const [ imagem, setImagem] = useState(["", ""]);

  const [ cry, setCry] = useState("");

  // Função para pegar e mostrar o som do Pokemon
  const tocarSom = () => {
    const audio = new Audio(cry);
    audio.volume = 0.3;
    audio.play();
  }

  useEffect( () => {
    // Mudando o numero, vc vai escolher um pokemon diferente!!!
    const api = 'https://pokeapi.co/api/v2/pokemon/384';

    // Coverte e puxa os dados do pokemon (Nome) 
    fetch(api)
    .then( (res) => res.json() )
    .then( (data) => {
      setNome(data.name);
      setId(data.id);

      // Para puxar da API, tendo que puxar de listas a informação o TIPO
      setTipo(data.types[0].type.name);

      // Puxa cada ataque em uma lista
      setAtks([
        data.moves[0].move.name,
        data.moves[1].move.name,
        data.moves[2].move.name,
        data.moves[3].move.name
      ]);

      // Puxa a imagem do Pokemon da API
      setImagem([
        data.sprites.front_default,
        data.sprites.front_shiny
      ]);

      // Puxa o "grito"/Cry do Pokemon
      setCry(data.cries.latest);

    })

  },[]);


  return(
    <div id="organizado">
      <h1>Pokedex (V1)</h1>

      <img src={imagem[0]} width="150px"/>
      <img src={imagem[1]} width="150px"/>

      <button className="btn btn-danger" onClick={tocarSom}>Tocar "Grito"</button>

      <ul>
        <li><h2>Pokémon: <span id="pokemon">{nome}</span></h2></li>
        <li><h3>Tipo: {tipo}</h3></li>
        <li><h3>Id: {id}</h3></li>

        <li>
          <h2>Ataques: </h2>
          <ul>
            <li>{atks[0]}</li>
            <li>{atks[1]}</li>
            <li>{atks[2]}</li>
            <li>{atks[3]}</li>
          </ul>
        </li>
      </ul>

    </div>
  )
}

export default P_App1;