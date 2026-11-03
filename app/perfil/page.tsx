"use client"
import Image from "next/image";
import "./perfil.css"
import Post from "./(componentes)/post"
import { useRef, useState } from "react";


interface post {
  id: number;
  imagem: string;
  curtidas: number;
  descricao: string;
  authorID: number;
  author: string;

}

const posts_exemplo: post[] = [{ id: 1, imagem: "/null", curtidas: 0, descricao: "vazio", authorID: 1, author: "vitor" },
{ id: 1, imagem: "/null", curtidas: 0, descricao: "vazio", authorID: 1, author: "vitor" },
{ id: 1, imagem: "/null", curtidas: 0, descricao: "vazio", authorID: 1, author: "vitor" }
];

function adicionarPost(post: post, setposts: Function): void {
  setposts(...posts_exemplo, post);
}

export default function Perfil() {
  const adicionarREF = useRef(null);
  const [posts, setposts] = useState(posts_exemplo);

  return (
    <main>
      <section id="superior">
        <div id="perfil">
          <Image src="/perfil de exemplo.png" alt="foto de perfil" width="100" height="100" />
          <p>Aluno: Vitor Leal 1</p>
        </div>
        <button className="butaobase" id="editar">Editar perfil</button>
        <div id="descricao">
          <p>descrição</p>
        </div>
        <button className="butaobase" id="adicionar" onClick={() => { adicionarREF.current.showModal() }}>+</button>
        <dialog id="adicionarPopUp" ref={adicionarREF}>

          <label htmlFor="descricao">descrição: </label>
          <input type="text" id="descricao" name="descricao"/>
          <label htmlFor=""></label>

        </dialog>
      </section>
      <hr id="linhaseparatoria" />
      <section id="inferior">

        <Post></Post>
        <Post></Post>
        <Post></Post>
        <Post></Post>
        <Post></Post>
        <Post></Post>
        <Post></Post>
      </section>
    </main>
  );
}
