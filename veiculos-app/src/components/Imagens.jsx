import React from "react";
import mustang from "../assets/mustang.webp";
import cadllac from "../assets/cadllac.webp";
import fiat500 from "../assets/fiat500.webp";


function Imagens(){
    return(
        <div>
            <img src={mustang} alt="mustang" />
            <img src={cadllac} alt="cadllac" />
            <img src={fiat500} alt="fiat" />
        </div>
    );
}

export default Imagens;