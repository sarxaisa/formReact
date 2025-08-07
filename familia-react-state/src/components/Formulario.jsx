import React, { useState } from "react";

function Formulario() {
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");

  const carregaDados = (e) =>{
    e.preventDefault();
    alert(`Seu nome é ${nome} e sua senha é ${senha}`);
    console.log(`Seu nome é ${nome} e sua senha é ${senha}`);
  };

  return (
    <div>
      <h1>Formulário</h1>
        <form onSubmit={carregaDados} method="post">
        <label htmlFor="nome">Entre com seu nome:</label>
        <input
          type="text"
          id="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <br/>
        <label htmlFor="senha">Entre com a sua senha:</label>
        <input
          type="password"
          id="senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <br />
        <input type="submit"/>
      </form>
    </div>
  );
}

export default Formulario;
