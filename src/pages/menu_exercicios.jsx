import React from "react";
import { Outlet, Link } from "react-router-dom";

function MenuExe(){
  return(
    <div>
      <nav>
        <Link className="btn btn-secondary" to="ex1">Exercicio 1</Link>
        <Link className="btn btn-secondary" to="ex2">Exercicio 2</Link>
        <Link className="btn btn-secondary" to="ex3">Exercicio 3</Link>
        <Link className="btn btn-warning" to="homerclicker">Homerclicker</Link>
      </nav>

      <hr/>
      <Outlet/>
    </div>
    
  );
}

export default MenuExe;