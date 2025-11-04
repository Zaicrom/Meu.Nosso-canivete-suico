import React from "react";
import { Outlet, Link } from "react-router-dom";

function MenuDefault(){
  return(
    <div>
      <nav>
        <Link className="btn btn-secondary" to="menu-testes">Menu Testes</Link>
        <Link className="btn btn-secondary" to="menu-exercicios">Menu Exercicios</Link>
        <Link className="btn btn-danger" to="menu-pokemon">Pokemon</Link>
      </nav>
    </div>
  );
}

export default MenuDefault;