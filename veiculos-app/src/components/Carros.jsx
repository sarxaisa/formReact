import React from "react";
function Carros(props){
return(
    <li key={props.marca}>Este é o carro {props.marca}</li>
);
}

export default Carros;