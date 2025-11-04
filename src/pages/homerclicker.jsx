import React, { useState, useEffect } from "react";

function HomerClicker() {
  const [contador, setContador] = useState(0);

  useEffect(
    () => {

      // Mostra o contador na guia 
      document.title = `Contador de Homers: ${contador}`;

      // Armazenamento do progresso
      localStorage.setItem("Progresso de homers: ", contador);


      // Reinicia o contador ao passar do maximo
      if (contador > 1500) {
        alert(`Você terminou o jogo parabens, reiniciando os homers !!!`);
        setContador(0);
      }

    },[contador]
  );

  return (
    <div className="homer-clicker" style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>HomerClicker</h1>
      <h3>Contador de Homers: {contador}</h3>

      {/* Botão que é uma imagem */}
      <button
        onClick={() => setContador(contador + 1)}
        style={{
          border: "none",
          background: "transparent",
          cursor: "pointer",
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/pt/0/02/Homer_Simpson_2006.png"
          alt="Homer Simpson"
          width={200}
          style={{
            userSelect: "none",
            WebkitUserDrag: "none",
            transition: "transform 0.1s",
          }}
        />
      </button>

      {/* Conquistas liberadas */}
      <div className="conquistas-box" style={{ marginTop: "40px" }}>
        {contador >= 1 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://img.favpng.com/8/1/1/homer-simpson-image-cartoon-character-d-oh-png-favpng-yBKAQYQGEAtasVnXPn4V136a6.jpg"
              alt="Homer D'oh"
              width={300}
            />
            <b>🎉 Primeiro clique! DO'H!</b>
          </div>
        )}

        {contador >= 10 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://i.pinimg.com/736x/1b/c0/d9/1bc0d93e2a486eb1e479dd45b0b457a0.jpg"
              alt="Donut"
              width={300}
            />
            <b>🍩 Você merece um donut!</b>
          </div>
        )}

        {contador >= 50 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://uploads.jovemnerd.com.br/wp-content/uploads/Montgomery_Burns.png"
              alt="Sr. Burns"
              width={300}
            />
            <b>💡 Funcionário do Sr. Burns!</b>
          </div>
        )}

        {contador >= 100 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://f.i.uol.com.br/fotografia/2023/11/06/169930267665494d145d138_1699302676_3x2_xl.jpg"
              alt="Homer estrangulando Bart"
              width={420}
            />
            <b>🏆 Vou te pegar, seu moleque!</b>
          </div>
        )}

        {contador >= 200 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://i.ytimg.com/vi/99bX7Itlipw/maxresdefault.jpg"
              alt="Duff Beer"
              width={420}
            />
            <b>🍺 Duff Master!</b>
          </div>
        )}

        {contador >= 300 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://www.otempo.com.br/content/dam/otempo/editorias/entretenimento/2025/6/25/entretenimento-os_simpsons-marge%20simpsons-temporadas%20de%20os%20simpsons-1750882850.png"
              alt="Marge feliz"
              width={420}
            />
            <b>💙 Marge aprova! </b>
          </div>
        )}

        {contador >= 400 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://stickersmed.com/wp-content/uploads/2023/11/bart-nalgas.jpg"
              alt="Bart de skate"
              width={420}
            />
            <b>🛹 Bart Radical! </b>
          </div>
        )}

        {contador >= 500 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://media.tenor.com/v0EJ1zG_NS4AAAAe/simpsons-bart.png"
              alt="Lisa tocando"
              width={520}
            />
            <b>🎷 Jazz Time com Lisa! </b>
          </div>
        )}

        {contador >= 600 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://i.blogs.es/54c35d/2/650_1200.jpeg"
              alt="Maggie com chupeta"
              width={520}
            />
            <b>🍼 A mais fofa da família Maggie! </b>
          </div>
        )}

        {contador >= 700 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://s3.us-east-2.amazonaws.com/unicorniohater.com.br/wp-content/uploads/2021/04/02081102/The-Simpsons-Moes-Tavern.jpg"
              alt="Bar Moe`s"
              width={520}
            />
            <b>🍺 Beba no Moe’s! </b>
          </div>
        )}

        {contador >= 800 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://tm.ibxk.com.br///2021/11/04/04174424241470.jpg?ims=1200x675"
              alt="Visinho Flanders"
              width={520}
            />
            <b>🤪 O mais novo visinho do Flanders! </b>
          </div>
        )}

        {contador >= 900 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://imagem.natelinha.uol.com.br/original/capa-os-simpsons-previsao-tragica_9079.jpeg"
              alt="Familia Simpsons"
              width={620}
            />
            <b> Familia Reunida no sofa </b>
          </div>
        )}

        {contador >= 1000 && (
          <div style={{ marginBottom: "60px" }}>
            <img
              src="https://telinha.com.br/wp-content/uploads/2025/01/thesimpsons.jpg"
              alt="Homer rei"
              width={850}
            />
            <b>🔥 Lenda dos Simpsons! </b>
          </div>
        )}

        {contador >= 1500 && (
          <div style={{ marginBottom: "40px" }}>
            <img
              src="https://image-cdn.hypb.st/https%3A%2F%2Fhypebeast.com%2Fimage%2F2018%2F03%2Fkrispy-kreme-first-official-the-simpsons-donut-tw.jpg?w=1080&cbr=1&q=90&fit=max"
              alt="Paraiso dos Donuts"
              width={950}
            />
            <b>🍩🍩🍩 Paraiso dos Donuts (voce TERMINOU o jogo)!!!</b>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomerClicker;
