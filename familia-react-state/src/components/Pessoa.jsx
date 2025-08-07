import React, { useState } from "react";

function Info(){
    return(
        <Pessoa nome="Pedro de Alcântra João Carlos Leopoldo
        Salvador Bibiano Francisco
        Xavier de Paula Leocádio
        Miguel Gabriel Rafael Gonzaga" idade={"199"} email="pedro.ajclsbfmgrg@hptmail.com" genero={"masculino"} num={"1190000-0000"}/>
    );

}
function Pessoa(){
    const [nome] = useState("nome")
    return(
        <div>
            <p>Nome: {nome}</p>
            <p>Idade: {idade}</p>
            <p>Email: {email}</p>
            <p>Genero: {genero}</p>
            <p>Numero: {num}</p>
        </div>
    );
}

export default Pessoa;

