import React, { use } from "react";
import {useState} from "react";

function Form(){
    const [nome,setNome] = useState("")
    const [email,setEmail] = useState("")
    const [endereco, setEndereco] = useState("")
    const [num,setNum] = useState("")

    const [user, setUser] = useState({})

    function cadastrarUsuarios(e){
    e.preventDefault();
    setUser({nome: nome, email: email, num: num})
    }
    return(
        <div>
         <h1>Formulário de Cadastro de Clientes</h1>
         <form className="formulario" onSubmit={cadastrarUsuarios}>
            <label htmlFor="nome">Nome Completo</label>
            <input placeholder=""
             type="text" id="nome" 
             value={nome}
             onChange={(e) => setNome(e.target.value)}/>

            <label htmlFor="email">E-mail</label>
            <input placeholder=""
             type="email" id="email" 
             value={email}
             onChange={(e) => setEmail(e.target.value)}/>

            <label htmlFor="num">Número de Telefone</label>
            <input placeholder="(00) 000-0000"
             type="tel" id="num" 
             value={num}
             onChange={(e) => setNum(e.target.value)}/>

            <label htmlFor="enderco">Endereço</label>
            <input placeholder=""
             type="endereco" id="endereco" 
             value={endereco}
             onChange={(e) => setEndereco(e.target.value)}/>

            <input placeholder=""
             type="endereco" id="endereco" 
             value={endereco}
             onChange={(e) => setEndereco(e.target.value)}/>

            <input placeholder=""
             type="endereco" id="endereco" 
             value={endereco}
             onChange={(e) => setEndereco(e.target.value)}/>

            <input placeholder=""
             type="endereco" id="endereco" 
             value={endereco}
             onChange={(e) => setEndereco(e.target.value)}/>

            <input placeholder=""
             type="endereco" id="endereco" 
             value={endereco}
             onChange={(e) => setEndereco(e.target.value)}/>

            <button type="submit">Submit</button>
        </form>
        </div>
    )
}

export default Form;