"use client"
import Image from "next/image";
import "./perfil.css"
import Post from "./(componentes)/post"
import AdicionarPost from "./(componentes)/adicionarpost"

import { useRef, useState} from "react";


interface post {
  id: number;
  imagem: string[];
  curtidas: number;
  descricao: string;
  authorID: number;
  author: string;

}

const posts_exemplo: post[] = [{ id: 1, imagem: ["/Perfil/gostar Preenchido.png"], curtidas: 0, descricao: "vazio", authorID: 1, author: "vitor" },
{ id: 2, imagem: ["/Perfil/Babon.png"], curtidas: 0, descricao: "vazio", authorID: 1, author: "vitor" },
{ id: 3, imagem: ["/null"], curtidas: 0, descricao: "vazio", authorID: 1, author: "vitor" }
];






export default function Perfil() {
  const adicionarREF = useRef<HTMLTextAreaElement>(null);
  const [posts, setposts] = useState<post[]>(posts_exemplo);

  const adicionarPost = (post: post): void => {
  setposts(...posts, post);
}

  return (
    <main>
      <section id="superior">
        <div id="perfil">
          <Image src="/Perfil/image.png" alt="foto de perfil" width="100" height="100" />
          <p>Aluno: Vitor Leal 1</p>
        </div>
        <button className="butaobase" id="editar">Editar perfil</button>
        <div id="descricao">
          <p>descrição</p>
        </div>
        <button className="butaobase" id="adicionar" onClick={ () => {adicionarREF.current?.showModal()}}>+</button>
        <AdicionarPost posts_exemplo={posts_exemplo} ref={adicionarREF}></AdicionarPost>
      </section>
      <hr id="linhaseparatoria" />
      <section id="inferior">
        {posts.map((elemento) => {return <Post key={elemento.id} post={elemento}/>})}
      </section>
      
    </main>
  );
}



