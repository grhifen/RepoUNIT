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



export default function Post(post : post){

    return (
        <div id="post">
            <Image src="/null" width="100" height="100" alt="nada" />
        </div>
    );
}