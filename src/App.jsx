import React from "react";
import CardDeUsuario from "./components/cardDeUsuario";
import "./App.css";

function App() {
  return (
    <div className="container-cards">
      <CardDeUsuario
        nome="Ana Silva"
        email="ana@email.com"
        avatarURL="https://via.placeholder.com/80"
      />
      <CardDeUsuario
        nome="Carlos Souza"
        email="carlos@email.com"
        avatarURL="https://via.placeholder.com/80"
      />
    </div>
  );
}

export default App;
