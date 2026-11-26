"use client"
import Image from "next/image";
import { useState } from "react";

type Post = {
  id: number;
  author: string;
  role: string;
  title: string;
  content: string;
  group: string;
  likes: number;
  liked: boolean;
};

export default function Post({ post }: { post: Post }) {
  const [isTeacher, setIsTeacher] = useState(true);
  const [curtido, setCurtido] = useState(false);
  const [indice, setIndice] = useState(0);
  const [erro, setErro] = useState(false);

  const total = post.imagens?.length;
  const curtidas = post.curtidas + (curtido ? 1 : 0);

  return (
    <article key={post.id} className="home-post">
      <div className="home-post-top">
        <div
          className={`home-avatar ${post.role.slice(0,10) === "Professora" ? "teacher" : ""}`}
          aria-hidden="true"
        >
          {post.author.slice(0, 2).toUpperCase()}
        </div>

        <div>
          <h3 className="home-author">
            {post.author}
            {isTeacher && (
              <span className="home-teacher-badge">Docente</span>
            )}
          </h3>
          <p className="home-role">{post.role}</p>
        </div>
      </div>
    </article>
  );
}