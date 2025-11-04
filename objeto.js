// Definindo informações por variaveis 

let nome = "João";
let idade = 16;
let profissao = "Estudante";

function falarNome(){
  alert(`Meu nome é ${nome}`);
}

// Criando um objeto simples e puro (definido)

let pessoaJoao = {
  // Atributos
  nome: "João Vitor",
  idade: 16,
  profissao: "Estudante",

  // Métodos 
  falar: function(){
    console.log(`Olá, meu nome é ${this.nome}`);
  }

}

alert("Nome da pessoa é: ", pessoaJoao.nome); // Referenciando um atributo do objeto
pessoaJoao.falar(); // Executando uma função/método do objeto

// Criando uma classe chamada pessoa

class Pessoa{
  constructor(nome, idade, profissao){
    this.nome = nome;
    this.idade = idade;
    this.profissao = profissao;
  }

  // Atributos
  falar(){
    console.log(`Hello World, my name is ${this.nome}`);
  }
}

// Istanciar objetos com o padrão da classe 
let zaicrom = new Pessoa("Zaicrom", 24, "Garoto de Programa");
let sorMurilo = new Pessoa("Murilo", 31, "Professor");

murilo.idade;
zaicrom.falar();
