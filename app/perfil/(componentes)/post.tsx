"use client"
import "./post.css"
import Image from "next/image"

interface post{
  id: number;
  imagem: string;
  curtidas: number;
  descricao: string;
  authorID: number;
  author: string; 

}



export default function Post(post : post, setposts: Function){

    return (
        <div id="post">
            <Image src="/null" width="100" height="100" alt="nada" />
            <p>0</p>
            <Image src="/../public/contorno-em-forma-de-coracao.png" width="10" height="10" alt="nada"/>
            <p></p>
            <Image src="/null" width="10" height="10" alt="nada"/>

        </div>
    );
}