"use client"
import { useState } from "react";
import "./post.css"

type Post = {
  id: number;
  author: string;
  role: string;
  title: string;
  content: string;
  likes: number;
  liked: boolean;
  pinned?: boolean;
};

export default function Post({ post, setPosts }: { post: Post,setPosts: Function}) {
  const [isTeacher, setIsTeacher] = useState(false);
  const [curtido, setCurtido] = useState(false);
  const [indice, setIndice] = useState(0);
  const [erro, setErro] = useState(false);

  function toggleLike(id: number) {
    setPosts((current: any) =>
      current.map((post: any) =>
        post.id === id
          ? {
            ...post,
            liked: !post.liked,
            likes: post.likes + (post.liked ? -1 : 1),
          }
          : post
      )
    );
  }

  return (
    <article className="turma-post">
      <div className="turma-post-top">
        <div className={`turma-avatar ${post.role.slice(0,10) === "Professora" ? "teacher" : ""}`} aria-hidden="true">
          {post.author.slice(0, 2)}
        </div>
        <div>
          <h3 className="turma-author">
            {post.author}
            {isTeacher && <span className="turma-badge">Docente</span>}
          </h3>
          <p className="turma-role">{post.role}</p>
        </div>
        {post.pinned && <span className="turma-pin">Fixado</span>}
      </div>

      <h4 className="turma-post-title">{post.title}</h4>
      <p className="turma-post-text">{post.content}</p>

      <div className="turma-post-footer">
        <button
          type="button"
          onClick={() => toggleLike(post.id)}
          aria-pressed={post.liked}
          className={`turma-like ${post.liked ? "liked" : ""}`}
        >
          {post.liked ? "♥" : "♡"} {post.likes}{" "}
          {post.likes === 1 ? "curtida" : "curtidas"}
        </button>
      </div>
    </article>
  );
}