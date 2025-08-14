import React from "react";
import "./CardDeUsuario.css";

function CardDeUsuario({ nome, email, avatarURL }) {
  return (
    <div className="card-usuario">
      <img src={avatarURL} alt={nome} />
      <h3>{nome}</h3>
      <p>{email}</p>
    </div>
  );
}

export default CardDeUsuario;
