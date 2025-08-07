import React from "react";
import Carros from "./Carros";
import Imagens from "./Imagens";
import mustang from "../assets/mustang.webp";
import cadllac from "../assets/cadllac.webp";
import fiat500 from "../assets/fiat500.webp";

function Garagem(){
        const carros = 
        [{nome:'Mustang', Imagens: mustang, ano:1960},
        {nome:'Cadillac', Imagens:cadllac, ano:1900},
        {nome:'Fiat 500', Imagens:fiat500, ano:2009}
        ]
        
        return(
        <div>
        <h1>Os carros que estão na minha garagem</h1>
        <ul>{carros.map((carro) =><Carros marca={carro.nome} Imagens={carro.Imagens} ano={carro.ano}/>)}</ul>
        <Imagens/>
        </div>
    );
}

export default Garagem;