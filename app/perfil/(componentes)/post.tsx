"use client"
import { useRef, useState } from "react";
import "./post.css"
import Image from "next/image"

export const instant = false

interface post {
  id: number;
  imagem: string[];
  curtidas: number;
  descricao: string;
  authorID: number;
  author: string;

}



export default function Post({ post } : post){

    const dialogREF = useRef<HTMLDialogElement>(null)
    const [imagemAtual, setImagemAtual] = useState<number>(0);

    
    
    return (
        <div id="post" onClick={() => {dialogREF.current?.showModal()}}>
            <img src={post?.imagem[0] && post?.imagem[0]} alt="nada" />
            <dialog id="postExpandido" ref={dialogREF}>
                {post?.imagem[0] && (
                <img src={post?.imagem[0]} alt="post" />
            )}
                <textarea name="descricao" id="descricao"></textarea>
            </dialog>
        </div>
    );
}