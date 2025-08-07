import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Blogs from "../blogs/Blogs";
import Contato from "../contato/Contato";
import Layout from "../layout/Layout";
import Produtos from "../produtos/Produtos";
import Error from "../error/Error";


 function Home(){
  return (
    <div>
      <h1>Bem-vindo a meu sistema</h1>
      <h2>Menu</h2>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="blogs" element={<Blogs />} />
          <Route path="contato" element={<Contato />} />
          <Route path="produtos" element={<Produtos />} />
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default Home;

