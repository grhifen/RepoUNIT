"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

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

const initialPosts: Post[] = [
  {
    id: 1,
    author: "Helena Vasconcelos",
    role: "Professora · Redação",
    title: "Como estruturar uma redação nota 1000?",
    content:
      "Nesta semana vamos revisar a estrutura de tese, repertório sociocultural legitimado e os 5 elementos obrigatórios da proposta de intervenção.",
    group: "Preparatório ENEM",
    likes: 12,
    liked: false,
  },
  {
    id: 2,
    author: "Lucas Mendes",
    role: "Aluno · 3º Ano A",
    title: "Dúvida sobre matemática",
    content:
      "Alguém pode explicar de um jeito prático como encontrar as coordenadas do vértice de uma parábola?",
    group: "Turma 3A",
    likes: 8,
    liked: false,
  },
];

const GROUPS = [
  "Todos",
  "Comunidade CEPI",
  "Turma 3A",
  "Preparatório ENEM",
  "Clube de Robótica",
];

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [group, setGroup] = useState("Comunidade CEPI");
  const [activeFilter, setActiveFilter] = useState("Todos");

  function handlePublish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) return;

    const newPost: Post = {
      id: Date.now(),
      author: "Lucas Mendes",
      role: "Aluno · 3º Ano A",
      title: title.trim(),
      content: content.trim(),
      group,
      likes: 0,
      liked: false,
    };

    setPosts((current) => [newPost, ...current]);
    setTitle("");
    setContent("");
  }

  function toggleLike(id: number) {
    setPosts((current) =>
      current.map((post) =>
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

  const filteredPosts =
    activeFilter === "Todos"
      ? posts
      : posts.filter((post) => post.group === activeFilter);

  return (
    <main className="min-h-screen bg-slate-50 pb-16 text-slate-900">
      {/* Cabeçalho Institucional CEPI */}
      <header className="sticky top-0 z-30 border-b-4 border-[#ffb800] bg-[#0a2540] text-white shadow-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ffb800] text-[#0a2540] shadow-sm">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <div>
              <strong className="block text-base font-extrabold tracking-tight text-white">
                CEPI Expansão · Connect
              </strong>
              <span className="block text-xs text-slate-300">
                Comunidade Escolar
              </span>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            ← Voltar ao início
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 pt-8">
        {/* Título da página */}
        <div className="mb-6">
          <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#123e6b]">
            Mural Acadêmico
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0a2540] sm:text-3xl">
            Publicações da comunidade
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Compartilhe conhecimento, resumos e tire dúvidas com outros estudantes.
          </p>
        </div>

        {/* Formulário de Nova Publicação */}
        <form
          onSubmit={handlePublish}
          className="rounded-2xl border border-slate-200 border-t-4 border-t-[#123e6b] bg-white p-5 shadow-sm sm:p-6"
        >
          <h2 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-[#123e6b]">
            Criar publicação
          </h2>

          <div className="space-y-3">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#123e6b] focus:bg-white focus:ring-2 focus:ring-[#123e6b]/15"
              placeholder="Título da publicação"
            />

            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={4}
              className="w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#123e6b] focus:bg-white focus:ring-2 focus:ring-[#123e6b]/15"
              placeholder="O que você gostaria de compartilhar?"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <select
              value={group}
              onChange={(event) => setGroup(event.target.value)}
              className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 outline-none transition focus:border-[#123e6b] focus:bg-white"
            >
              <option>Comunidade CEPI</option>
              <option>Turma 3A</option>
              <option>Preparatório ENEM</option>
              <option>Clube de Robótica</option>
            </select>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#e31b23] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#be1219] active:scale-95"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Publicar
            </button>
          </div>
        </form>

        {/* Filtro por Turma/Grupo */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {GROUPS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setActiveFilter(item)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition ${
                activeFilter === item
                  ? "bg-[#0a2540] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Feed de Publicações */}
        <section className="mt-4 space-y-4">
          {filteredPosts.map((post) => {
            const isTeacher = post.role.toLowerCase().includes("professor");

            return (
              <article
                key={post.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#ffb800] text-xs font-extrabold text-white ${
                        isTeacher ? "bg-amber-600" : "bg-[#123e6b]"
                      }`}
                    >
                      {post.author.slice(0, 2).toUpperCase()}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-[#0a2540]">
                          {post.author}
                        </h3>
                        {isTeacher && (
                          <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold uppercase text-amber-800">
                            Docente
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{post.role}</p>
                    </div>
                  </div>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#123e6b]">
                    {post.group}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-extrabold text-[#0a2540]">
                  {post.title}
                </h2>

                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {post.content}
                </p>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      post.liked
                        ? "border border-red-200 bg-red-50 text-[#e31b23]"
                        : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill={post.liked ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                    </svg>
                    {post.likes} {post.likes === 1 ? "curtida" : "curtidas"}
                  </button>
                </div>
              </article>
            );
          })}

          {filteredPosts.length === 0 && (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              Nenhuma publicação encontrada neste grupo.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}