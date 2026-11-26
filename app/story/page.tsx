"use client";

import Link from "next/link";

import Image from "next/image"; import { useState } from "react";

export default function Stories() {

const [storyAtual, setStoryAtual] = useState(0);

// trocar depois por uma constante de verdade
const usuario = {
    nome: "Gustavo",
    foto: "/Perfil/image.png",
    stories: [
        "/storyimg/img01.jpeg",
        "/storyimg/img08.jpeg",
        "/storyimg/img06.jpeg",
            
    ]
};

// proximo story
function proximoStory() {
    if (storyAtual < usuario.stories.length - 1) {
        setStoryAtual(storyAtual + 1);
    }
}

// voltar story
function storyAnterior() {
    if (storyAtual > 0) {
        setStoryAtual(storyAtual - 1);
    }
}

return (
    <main className="bg-black min-h-screen flex justify-center items-center">

        <div className="relative w-full max-w-md h-screen bg-gray-900">

                <Image
                    src={usuario.stories[storyAtual]}
                    alt="Story"
                    fill
                    className="object-cover"
                />

            {/* barras brancas */}
            <div className="absolute top-3 left-3 right-3 flex gap-1 z-20">
                {usuario.stories.map((story, index) => (
                    <div
                        key={index}
                        className={`h-1 flex-1 rounded-full ${
                            index <= storyAtual ? "bg-white" : "bg-white/40"
                        }`}
                    />
                ))}
            </div>

            {/* fotinha de perfil */}
            <Link href="/perfil" className="absolute top-7 left-3 flex items-center gap-2 z-20">

                <Image
                    src={usuario.foto}
                    alt="Perfil"
                    width={40}
                    height={40}
                    className="rounded-full"
                />

                <span className="text-white font-semibold">
                    {usuario.nome}
                </span>

            </Link>

            <button className="absolute text-white text-3xl right-4 top-7 z-20">
                +
            </button>

            {/* voltar */}
            <div
                onClick={storyAnterior}
                className="absolute left-0 top-0 w-1/2 h-full z-10 cursor-pointer"
            />

            {/* proximo */}
            <div
                onClick={proximoStory}
                className="absolute right-0 top-0 w-1/2 h-full z-10 cursor-pointer"
            />

        </div>
    </main>
);


}