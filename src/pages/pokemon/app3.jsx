import React from "react";
import { useState, useEffect } from 'react';

function P_App3(){


  class Pokemon{
    constructor(id, nome, tipos, peso, atks, sprites, cry){
      this.id = id;
      this.nome = nome;
      this.tipos = tipos;
      this.peso = peso;
      this.atks = atks;
      this.sprites = sprites;
      this.cry = cry;
    }

    tocarSom(){
      const audio = new Audio(this.cry);
      audio.volume = 0.3;
      audio.play();
    }
  }

  const [idGerada, setIDGerada] = useState(0);


  const [numero, setNumero] = useState(0);


  const [ pokemon, setPokemon ] = useState(
    new Pokemon(0, '' , ['', ''] , '' , ['', '', '', ''] , ['', ''] , '' )
  );


  const gerarPokemon = () => {
    // Gera um numero aleatorio entre 1 a 1025
    let id = Math.floor(Math.random() * 1025) + 1;
    setIDGerada(id);
  }

  useEffect(()=>{
    gerarPokemon()
  },[])

  useEffect( () => {
    // Mudando o numero, vc vai escolher um pokemon diferente!!!
    const api = `https://pokeapi.co/api/v2/pokemon/${idGerada}`;

    // Coverte e puxa os dados do pokemon (Nome) 
    fetch(api)
    .then( (res) => res.json() )
    .then( (data) => {
      const tipos = [
        data.types[0].type.name,
        data.types[1]?.type.name || 'Nenhum'
      ];

      const atks = [
        data.moves[0].move.name,
        data.moves[1].move.name,
        data.moves[2].move.name,
        data.moves[3].move.name
      ];

      const sprs = [
        data.sprites.front_default,
        data.sprites.front_shiny
      ];

      setPokemon(
        new Pokemon(
          data.id,
          data.name,
          tipos,
          data.weight / 10,
          atks,
          sprs,
          data.cries.latest
        )
      );
    })

  },[idGerada]);


  return(
    <div id="organizado">
      <h1>Pokedex (V3)</h1>

      <p>Adicionar ID</p>
      <input
        type="number"
        // (e) variavel criada para pegar e guardar o valor do Number
        onChange={(e) => setNumero(Number(e.target.value))}

        // Caso precione a tecla "Enter", ira acionar o botão!!!
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setIDGerada(numero);
          }
        }}
      />
       
      <button class="btn btn-primary" onClick={() => setIDGerada(numero)} >pesquisar</button>



      <img src={pokemon.sprites[0]} width="150px"/>
      <img src={pokemon.sprites[1]} width="150px"/>

      <button className="btn btn-danger" onClick={() => pokemon.tocarSom()}>Tocar "Grito"</button>

      <ul>
        <li><h2>Pokémon: <span id="pokemon">{pokemon.nome}</span></h2></li>
        <li><h3>Tipos: <span id="tipo0">{pokemon.tipos[0]}</span> <span id="tipo1">{pokemon.tipos[1]}</span> </h3></li>
        <li><h3>Id: {pokemon.id}</h3></li>
        <li><h3>Peso: {pokemon.peso} kg</h3></li>

        <li>
          <h2>Ataques: </h2>
          <ul>
            <li>{pokemon.atks[0]}</li>
            <li>{pokemon.atks[1]}</li>
            <li>{pokemon.atks[2]}</li>
            <li>{pokemon.atks[3]}</li>
          </ul>
        </li>
      </ul>

      <button className="btn btn-primary" onClick={gerarPokemon}>♻️ Gerar Pokemon</button>
    </div>
  )
}

export default P_App3;