"use client"
import Image from "next/image";
import { useState } from "react";

interface post {
  id: number;
  imagens: string[];
  curtidas: number;
  descricao: string;
  authorID: number;
  author: string;
}

export default function Post({ post }: { post: post }) {
  const [curtido, setCurtido] = useState(false);
  const [indice, setIndice] = useState(0);
  const [erro, setErro] = useState(false);

  const total = post.imagens.length;
  const curtidas = post.curtidas + (curtido ? 1 : 0);

  return (
    <article className="post">
      <header className="post-topo">
        <Image className="post-avatar" src="/Perfil/image.png" alt="" width={34} height={34} />
        <span className="post-autor">{post.author}</span>
      </header>

      <div className="post-midia">
        {!erro && (
          <Image
            src={post.imagens[indice]}
            alt={`Post de ${post.author}`}
            fill
            sizes="470px"
            onError={() => setErro(true)}
            onDoubleClick={() => setCurtido(!curtido)}
          />
        )}
        {total > 1 && (
          <>
            {indice > 0 && (
              <button className="post-nav anterior" aria-label="Imagem anterior"
                onClick={() => setIndice(indice - 1)}>‹</button>
            )}
            {indice < total - 1 && (
              <button className="post-nav proximo" aria-label="Próxima imagem"
                onClick={() => setIndice(indice + 1)}>›</button>
            )}
            <div className="post-pontos">
              {post.imagens.map((_, i) => <i key={i} className={i === indice ? "ativo" : ""} />)}
            </div>
          </>
        )}
      </div>

      <div className="post-acoes">
        <button
          className={`acao ${curtido ? "curtido" : ""}`}
          aria-label={curtido ? "Descurtir" : "Curtir"}
          aria-pressed={curtido}
          onClick={() => setCurtido(!curtido)}
        >
          <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.4 4.5c2 0 3.7 1.1 5.6 3.2 1.9-2.1 3.6-3.2 5.6-3.2 3.7 0 5.5 3.9 4 7.3C19.5 16.4 12 21 12 21z" /></svg>
        </button>
        <button className="acao" aria-label="Comentar">
          <svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5z" /></svg>
        </button>
      </div>

      <p className="post-curtidas">{curtidas} {curtidas === 1 ? "curtida" : "curtidas"}</p>
      <p className="post-legenda"><b>{post.author}</b>{post.descricao}</p>
    </article>
  );
}